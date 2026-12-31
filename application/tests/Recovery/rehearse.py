"""Non-deploying recovery drill; all inputs, accounts, files and runtime copies are synthetic."""

import base64
import contextlib
import hashlib
import http.cookiejar
import json
import os
from pathlib import Path
import secrets
import shutil
import signal
import socket
import sqlite3
import struct
import subprocess
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
import zlib
from html.parser import HTMLParser

APP = Path(__file__).resolve().parents[2]
# Explicit engineering thresholds for this tiny disposable fixture, not agreed production RPO/RTO.
REHEARSAL_MAX_BACKUP_AGE_S = 300
REHEARSAL_MAX_RESTORE_AND_VERIFY_S = 120


def check(ok, label):
    if not ok:
        raise RuntimeError(label)


def digest(data):
    return hashlib.sha256(data).hexdigest()


def png(rgb):
    def chunk(name, data):
        return struct.pack('!I', len(data)) + name + data + struct.pack('!I', zlib.crc32(name + data))
    pixels = (b'\0' + bytes(rgb) * 32) * 32
    return (b'\x89PNG\r\n\x1a\n'
            + chunk(b'IHDR', struct.pack('!2I5B', 32, 32, 8, 2, 0, 0, 0))
            + chunk(b'IDAT', zlib.compress(pixels)) + chunk(b'IEND', b''))


def pdf(marker):
    stream = f'BT /F1 14 Tf 50 700 Td ({marker}) Tj ET'.encode()
    objects = [
        b'<< /Type /Catalog /Pages 2 0 R >>',
        b'<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
        b'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
        b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
        b'<< /Length ' + str(len(stream)).encode() + b' >>\nstream\n' + stream + b'\nendstream',
    ]
    content = b'%PDF-1.4\n'
    offsets = []
    for i, body in enumerate(objects, 1):
        offsets.append(len(content))
        content += f'{i} 0 obj\n'.encode() + body + b'\nendobj\n'
    xref = len(content)
    return (content + b'xref\n0 6\n0000000000 65535 f \n'
            + b''.join(f'{offset:010d} 00000 n \n'.encode() for offset in offsets)
            + f'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF\n'.encode())


ACCOUNT_PHOTO = png((10, 100, 160))
RESUME_PHOTO = png((100, 160, 10))
UPLOADED_PDF = pdf('Synthetic Uploaded Resume')
CERTIFICATE_PDF = pdf('Synthetic Certificate')


def run(cwd, args, stdin=None):
    # A fresh allowlist prevents inherited production database or service configuration.
    env = {k: os.environ[k] for k in ('PATH', 'HOME', 'LANG', 'LC_ALL', 'TMPDIR') if k in os.environ}
    env['MRM_RECOVERY_REHEARSAL'] = '1'
    result = subprocess.run(args, cwd=cwd, env=env, input=stdin, capture_output=True, timeout=60)
    # Do not log stdout/stderr contents: they may contain the protected synthetic probe.
    check(result.returncode == 0, f'Command {args[0]} {args[1]} exited {result.returncode}')
    return result.stdout


def copy_runtime(destination):
    check(not destination.exists(), 'Runtime target already exists')
    shutil.copytree(APP, destination, symlinks=True, ignore=shutil.ignore_patterns(
        '.env', '.env.*', 'node_modules', 'database.sqlite', 'recovery.sqlite', 'hot'))
    check(not (destination / 'public/storage').exists(), 'Unexpected existing storage link')
    for disk in ('private', 'public'):
        check(not [p for p in (destination / 'storage/app' / disk).iterdir() if p.name != '.gitignore'],
              'Unexpected data in clean runtime')


def port():
    with socket.socket() as sock:
        sock.bind(('127.0.0.1', 0))
        return sock.getsockname()[1]


def database_path(app):
    return app / 'database/recovery.sqlite'


def protect_write(path, data):
    with path.open('xb') as f:
        f.write(data)
    path.chmod(0o600)


def config(key, app, server_port):
    return f'''APP_NAME="MultiResume Recovery Rehearsal"
APP_ENV=testing
APP_DEBUG=false
APP_KEY={key}
APP_URL=http://127.0.0.1:{server_port}
LOG_CHANNEL=single
LOG_LEVEL=error
BCRYPT_ROUNDS=4
DB_CONNECTION=sqlite
DB_DATABASE="{database_path(app)}"
DB_URL=
SESSION_DRIVER=database
SESSION_SECURE_COOKIE=false
FILESYSTEM_DISK=local
CACHE_STORE=array
QUEUE_CONNECTION=sync
MAIL_MAILER=array
BROADCAST_CONNECTION=null
TURNSTILE_ENABLED=false
'''


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


class TokenParser(HTMLParser):
    token = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'input' and attrs.get('name') == '_token':
            self.token = attrs.get('value')


class Client:
    def __init__(self, base):
        self.base = base
        self.opener = urllib.request.build_opener(
            urllib.request.ProxyHandler({}), urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()), NoRedirect())

    def request(self, path, status=200, data=None, headers=None, location=None):
        check(path.startswith('/') and not path.startswith('//'), 'Only loopback relative request paths allowed')
        req = urllib.request.Request(self.base + path, data=data, headers=headers or {})
        try:
            response = self.opener.open(req, timeout=30)
        except urllib.error.HTTPError as error:
            response = error
        with response:
            # Paths and bodies are deliberately not printed, even when an assertion fails.
            check(response.code == status, f'HTTP expectation: {path.split("/")[1]} expected {status}, got {response.code}')
            if location is not None:
                check(urllib.parse.urlparse(response.headers.get('Location', '')).path == location, 'Unexpected redirect')
            return response.read(), response.headers

    def submit(self, form_path, fields, post_path=None, files=None, location=None):
        page, _ = self.request(form_path)
        parser = TokenParser()
        parser.feed(page.decode())
        check(bool(parser.token), 'CSRF form token was not found')
        fields = {'_token': parser.token, **fields}
        if files:
            boundary = 'MRM' + secrets.token_hex(16)
            chunks = []
            for name, value in fields.items():
                chunks.append(f'--{boundary}\r\nContent-Disposition: form-data; name="{name}"\r\n\r\n{value}\r\n'.encode())
            for name, (filename, kind, body) in files.items():
                chunks.extend([f'--{boundary}\r\nContent-Disposition: form-data; name="{name}"; filename="{filename}"\r\nContent-Type: {kind}\r\n\r\n'.encode(), body, b'\r\n'])
            data = b''.join(chunks) + f'--{boundary}--\r\n'.encode()
            content_type = f'multipart/form-data; boundary={boundary}'
        else:
            data = urllib.parse.urlencode(fields).encode()
            content_type = 'application/x-www-form-urlencoded'
        self.request(post_path or form_path, 302, data, {'Content-Type': content_type, 'Referer': self.base + form_path}, location)


@contextlib.contextmanager
def serve(app, server_port):
    router = app / 'vendor/laravel/framework/src/Illuminate/Foundation/resources/server.php'
    check(router.is_file(), 'Laravel development router missing')
    env = {k: os.environ[k] for k in ('PATH', 'HOME', 'LANG', 'LC_ALL', 'TMPDIR') if k in os.environ}
    # All HTTP routes bind to loopback only; no external traffic or background workers.
    child = subprocess.Popen(['php', '-S', f'127.0.0.1:{server_port}', str(router)],
                             cwd=app / 'public', env=env, stdout=subprocess.DEVNULL,
                             stderr=subprocess.DEVNULL, start_new_session=True)
    base = f'http://127.0.0.1:{server_port}'
    try:
        until = time.monotonic() + 15
        while time.monotonic() < until:
            check(child.poll() is None, 'Isolated app terminated unexpectedly')
            try:
                Client(base).request('/up')
                break
            except (urllib.error.URLError, ConnectionError):
                time.sleep(0.1)
        else:
            raise RuntimeError('Isolated app did not start')
        yield base
    finally:
        if child.poll() is None:
            os.killpg(child.pid, signal.SIGTERM)
            try:
                child.wait(timeout=5)
            except subprocess.TimeoutExpired:
                os.killpg(child.pid, signal.SIGKILL)
                child.wait(timeout=5)


def db(app):
    return sqlite3.connect(database_path(app))


def read_records(app):
    with contextlib.closing(db(app)) as conn:
        conn.row_factory = sqlite3.Row
        return [dict(row) for row in conn.execute('SELECT * FROM resumes ORDER BY id')]


def login(base, email, password, dashboard):
    client = Client(base)
    client.submit('/login', {'email': email, 'password': password}, location='/dashboard')
    client.request(dashboard)
    return client


def resume_fields(title, protected=False):
    return {
        'title': title,
        'full_name': 'Synthetic Recovery Candidate',
        'email': 'resume@example.test',
        'job_position': 'Recovery Test Developer',
        'professional_summary': 'Synthetic recovery marker',
        'status': 'active',
        'download_resume_type': 'both' if protected else 'generated',
        'skill_display_style': 'compact',
        'theme': 'professional_blue',
        'skills[0][skill_name]': 'Recovery verification',
    }


def create_source(app, base, password, share_password):
    owner = login(base, 'owner@example.test', password, '/user/dashboard')
    owner.request('/admin/dashboard', 403)
    owner.submit('/profile', {'_method': 'PATCH', 'name': 'Recovery Owner', 'email': 'owner@example.test'},
                 files={'profile_photo': ('account.png', 'image/png', ACCOUNT_PHOTO)}, location='/profile')
    fields = resume_fields('Protected recovery resume', True) | {
        'resume_password': share_password,
        'certificates[0][certificate_title]': 'Synthetic recovery certificate',
    }
    owner.submit('/user/resumes/create', fields, '/user/resumes', {
        'profile_photo': ('resume.png', 'image/png', RESUME_PHOTO),
        'uploaded_resume_file': ('resume.pdf', 'application/pdf', UPLOADED_PDF),
        'certificates[0][certificate_file]': ('certificate.pdf', 'application/pdf', CERTIFICATE_PDF),
    }, location='/user/resumes')
    owner.submit('/user/resumes/create', resume_fields('Public recovery resume'), '/user/resumes', location='/user/resumes')
    records = read_records(app)
    check(len(records) == 2, 'Source creation did not persist both resumes')
    protected, public = records
    check(protected['resume_password_hash'] and not public['resume_password_hash'],
          'Unexpected source sharing modes')
    visitor = Client(base)
    path = '/resume/' + protected['public_link']
    visitor.submit(path, {'resume_password': share_password}, location=path + '/view')
    visitor.request(path + '/view')
    return owner, visitor, protected, public


def records_snapshot(path):
    with contextlib.closing(sqlite3.connect(path.resolve().as_uri() + '?mode=ro', uri=True)) as conn:
        check(conn.execute('PRAGMA integrity_check').fetchone() == ('ok',), 'SQLite integrity check failed')
        check(not conn.execute('PRAGMA foreign_key_check').fetchall(), 'Foreign-key validation failed')
        snapshot = {}
        for (table,) in conn.execute("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name"):
            escaped = '"' + table.replace('"', '""') + '"'
            rows = conn.execute('SELECT * FROM ' + escaped).fetchall()
            encoded = sorted(json.dumps(row, ensure_ascii=False, default=lambda b: {'blob': b.hex()}) for row in rows)
            snapshot[table] = (len(rows), digest(json.dumps(encoded).encode()))
        return snapshot


def file_snapshot(root):
    results = {}
    for disk in ('private', 'public'):
        for file in sorted((root / disk).rglob('*')):
            check(not file.is_symlink(), 'Unexpected symlink in backup uploads')
            if file.is_file() and file.name != '.gitignore':
                results[str(file.relative_to(root))] = digest(file.read_bytes())
    return results


def referenced_files(app, record):
    with contextlib.closing(db(app)) as conn:
        profile = conn.execute('SELECT profile_photo FROM profiles').fetchone()[0]
        certificate_id, certificate = conn.execute('SELECT id, certificate_file FROM resume_certificates').fetchone()
    expected = {
        'public/' + profile: digest(ACCOUNT_PHOTO),
        'private/' + record['profile_photo']: digest(RESUME_PHOTO),
        'private/' + record['uploaded_resume_file']: digest(UPLOADED_PDF),
        'private/' + certificate: digest(CERTIFICATE_PDF),
    }
    check(file_snapshot(app / 'storage/app') == expected, 'Missing/orphaned/different referenced upload')
    return profile, certificate_id


def validate_recovered(base, restored, password, share_password, protected, public, old_owner, old_visitor):
    protected_path = '/resume/' + protected['public_link']
    public_path = '/resume/' + public['public_link']
    rid = protected['id']
    photo_path, cert_id = referenced_files(restored, protected)
    old_owner.base = old_visitor.base = base
    old_owner.request('/user/dashboard', 302, location='/login')
    old_visitor.request(protected_path + '/view', 302, location=protected_path)
    owner = login(base, 'owner@example.test', password, '/user/dashboard')
    outsider = login(base, 'outsider@example.test', password, '/user/dashboard')
    admin = login(base, 'admin@example.test', password, '/admin/dashboard')
    inactive = Client(base)
    inactive.submit('/login', {'email': 'inactive@example.test', 'password': password}, location='/login')
    inactive.request('/user/dashboard', 302, location='/login')
    owner.request('/admin/dashboard', 403)
    admin.request('/user/dashboard', 403)
    owner.request(f'/user/resumes/{rid}/edit')
    outsider.request(f'/user/resumes/{rid}/edit', 403)
    visitor = Client(base)
    visitor.request(public_path + '/view')
    visitor.request(protected_path + '/view', 302, location=protected_path)
    visitor.request(protected_path + '/download-generated-pdf', 302, location=protected_path)
    visitor.request(protected_path + '/download-uploaded-pdf', 302, location=protected_path)
    visitor.request(f'/resume-files/{rid}/uploaded', 403)
    visitor.request(f'/resume-files/{rid}/photo', 403)
    visitor.request(f'/resume-files/{rid}/certificate/{cert_id}', 403)
    # Laravel's signed local-disk route returns 403 for an unsigned private path;
    # ensure it cannot expose the bytes through the public-storage URL.
    denied, _ = visitor.request('/storage/' + protected['uploaded_resume_file'], 403)
    check(not denied.startswith(b'%PDF-') and digest(denied) != digest(UPLOADED_PDF), 'Unsigned storage path disclosed private PDF')
    check(digest(visitor.request('/storage/' + photo_path)[0]) == digest(ACCOUNT_PHOTO), 'Public profile bytes differ')
    visitor.submit(protected_path, {'resume_password': 'incorrect-synthetic-password'}, location=protected_path)
    visitor.request(protected_path + '/view', 302, location=protected_path)
    visitor.submit(protected_path, {'resume_password': share_password}, location=protected_path + '/view')
    body, _ = visitor.request(protected_path + '/view')
    check(b'Synthetic Recovery Candidate' in body and b'Synthetic recovery marker' in body, 'Restored public content mismatch')
    for route, data in [
        (f'/resume-files/{rid}/photo', RESUME_PHOTO),
        (f'/resume-files/{rid}/certificate/{cert_id}', CERTIFICATE_PDF),
        (f'/resume-files/{rid}/uploaded', UPLOADED_PDF),
    ]:
        check(digest(visitor.request(route)[0]) == digest(data), 'Authorized recovered file content mismatch')
    pdf_bytes, headers = visitor.request(protected_path + '/download-uploaded-pdf')
    check(digest(pdf_bytes) == digest(UPLOADED_PDF), 'Downloaded PDF bytes differ')
    check('synthetic-recovery-candidate-uploaded-resume.pdf' in headers['Content-Disposition'], 'Uploaded PDF filename differs')
    pdf_bytes, headers = visitor.request(protected_path + '/download-generated-pdf')
    check(pdf_bytes.startswith(b'%PDF-') and 'application/pdf' in headers['Content-Type'], 'Generated response is not a PDF')
    check('synthetic-recovery-candidate-generated-resume.pdf' in headers['Content-Disposition'], 'Generated PDF filename differs')
    text = run(restored, ['pdftotext', '-', '-'], pdf_bytes)
    check(b'Synthetic Recovery Candidate' in text and b'Synthetic recovery marker' in text, 'Generated PDF lost restored text')
    print('PASS: restored authentication, role/owner isolation, session invalidation, public/protected routes, public/private file integrity and generated/uploaded PDF endpoints', flush=True)
    fields = resume_fields('Restored edited resume', True) | {
        '_method': 'PUT', 'professional_summary': 'Edited after restore',
        'skills[0][skill_name]': 'Recovered skill edit', 'certificates[0][id]': str(cert_id),
        'certificates[0][certificate_title]': 'Synthetic recovery certificate',
    }
    owner.submit(f'/user/resumes/{rid}/edit', fields, f'/user/resumes/{rid}', location='/user/resumes')
    edited = read_records(restored)[0]
    check(edited['title'] == 'Restored edited resume' and edited['professional_summary'] == 'Edited after restore', 'Edit not persisted')
    with contextlib.closing(db(restored)) as conn:
        check(conn.execute('SELECT skill_name FROM resume_skills WHERE resume_id=?', (rid,)).fetchone() == ('Recovered skill edit',), 'Section edit not persisted')
    referenced_files(restored, edited)
    print('PASS: restored edit persisted personal/section changes and preserved original upload hashes', flush=True)


def main():
    os.umask(0o077)
    with tempfile.TemporaryDirectory(prefix='mrm-recovery-') as name:
        work = Path(name)
        source, restored, backup = work / 'source', work / 'restored', work / 'backup'
        backup.mkdir()
        source_port, restore_port = port(), port()
        while restore_port == source_port:
            restore_port = port()
        key = 'base64:' + base64.b64encode(secrets.token_bytes(32)).decode()
        password, share_password = secrets.token_urlsafe(24), secrets.token_urlsafe(24)
        copy_runtime(source)
        protect_write(source / '.env', config(key, source, source_port).encode())
        database_path(source).touch()
        run(source, ['php', 'artisan', 'migrate', '--force'])
        run(source, ['php', 'artisan', 'storage:link'])
        probe = run(source, ['php', 'tests/Recovery/rehearsal-fixtures.php', 'seed'], password.encode())
        with serve(source, source_port) as base:
            old_owner, old_visitor, protected, public = create_source(source, base, password, share_password)
        referenced_files(source, protected)
        # No writer runs while the coordinated backup is taken.
        backup_at = time.time()
        before_records = records_snapshot(database_path(source))
        before_uploads = file_snapshot(source / 'storage/app')
        with contextlib.closing(db(source)) as src, contextlib.closing(sqlite3.connect(backup / 'database.sqlite')) as dest:
            src.backup(dest)
        shutil.copytree(source / 'storage/app/public', backup / 'public')
        shutil.copytree(source / 'storage/app/private', backup / 'private')
        protect_write(backup / 'protected.env', (source / '.env').read_bytes())
        protect_write(backup / 'encrypted-probe', probe)
        check(records_snapshot(backup / 'database.sqlite') == before_records and file_snapshot(backup) == before_uploads, 'Backup capture mismatch')
        backup_digest = digest((backup / 'database.sqlite').read_bytes())
        print(f'PASS: captured coherent SQLite backup ({(backup / "database.sqlite").stat().st_size} bytes), {len(before_records)} tables and {len(before_uploads)} referenced uploads', flush=True)

        # A newer source write proves that restored state is the backup point, not the live source.
        with serve(source, source_port):
            fields = resume_fields('Post-backup source-only change') | {'_method': 'PUT'}
            old_owner.submit(f'/user/resumes/{public["id"]}/edit', fields, f'/user/resumes/{public["id"]}', location='/user/resumes')
        check(read_records(source)[1]['title'] == 'Post-backup source-only change', 'Source-only mutation did not persist')

        restore_started = time.monotonic()
        observed_age = time.time() - backup_at
        copy_runtime(restored)
        original = (backup / 'protected.env').read_text()
        # Restore the original key and configuration; change only new runtime-specific paths/URL.
        restored_env = original.replace(str(database_path(source)), str(database_path(restored))).replace(
            f'APP_URL=http://127.0.0.1:{source_port}', f'APP_URL=http://127.0.0.1:{restore_port}')
        check(original == restored_env.replace(str(database_path(restored)), str(database_path(source))).replace(
            f'APP_URL=http://127.0.0.1:{restore_port}', f'APP_URL=http://127.0.0.1:{source_port}'), 'Unexpected configuration changes')
        protect_write(restored / '.env', restored_env.encode())
        check(not database_path(restored).exists(), 'Restore destination DB must not exist')
        check(digest((backup / 'database.sqlite').read_bytes()) == backup_digest and file_snapshot(backup) == before_uploads, 'Backup integrity changed')
        shutil.copy2(backup / 'database.sqlite', database_path(restored))
        for disk in ('private', 'public'):
            shutil.copytree(backup / disk, restored / 'storage/app' / disk, dirs_exist_ok=True)
        check(records_snapshot(database_path(restored)) == before_records and file_snapshot(restored / 'storage/app') == before_uploads,
              'Restored record/file hashes differ from captured point')
        check(read_records(restored)[1]['title'] == 'Public recovery resume', 'Restored state contains source-only later change')
        check(run(restored, ['php', 'tests/Recovery/rehearsal-fixtures.php', 'verify-key'], (backup / 'encrypted-probe').read_bytes()) == b'PASS',
              'Original application-key continuity probe failed')
        print(f'PASS: restored {len(before_records)} table snapshots, all upload hashes and original key; post-backup source-only change excluded', flush=True)
        # Explicit rehearsal policy: invalidate captured sessions/reset tokens only AFTER exact comparison.
        with contextlib.closing(db(restored)) as conn:
            conn.execute('DELETE FROM sessions')
            conn.execute('DELETE FROM password_reset_tokens')
            conn.commit()
        run(restored, ['php', 'artisan', 'storage:link'])
        with serve(restored, restore_port) as base:
            validate_recovered(base, restored, password, share_password, protected, public, old_owner, old_visitor)
        elapsed = time.monotonic() - restore_started
        print(f'Backup age at restore start: {observed_age:.3f}s (rehearsal threshold {REHEARSAL_MAX_BACKUP_AGE_S}s)', flush=True)
        print(f'Restore through application validation: {elapsed:.3f}s (rehearsal threshold {REHEARSAL_MAX_RESTORE_AND_VERIFY_S}s)', flush=True)
        check(observed_age <= REHEARSAL_MAX_BACKUP_AGE_S and elapsed <= REHEARSAL_MAX_RESTORE_AND_VERIFY_S, 'Synthetic rehearsal target missed')
    check(not work.exists(), 'Temporary restore data was retained')
    print('PASS: isolated backup and recovery rehearsal succeeded; temporary runtime, backup, configuration, uploads and restored DB removed', flush=True)


if __name__ == '__main__':
    main()
