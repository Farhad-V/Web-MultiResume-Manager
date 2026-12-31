"""Offline demo E2E and WebP captures. pip install playwright pillow; playwright install chromium."""
from pathlib import Path
from io import BytesIO
from PIL import Image
import os
from playwright.sync_api import sync_playwright, expect
ROOT = Path(__file__).parent

def capture(page, name):
    page.evaluate('window.scrollTo(0,0)')
    image = Image.open(BytesIO(page.screenshot(full_page=True))).convert('RGB')
    image.thumbnail((1400, 2400))
    image.save(ROOT / (name + '.webp'), quality=80, method=6)

def action(page, action, id=None, index=0):
    selector = f'[data-action="{action}"]' + (f'[data-id="{id}"]' if id is not None else '')
    page.locator(selector).filter(visible=True).nth(index).click()

def page_title(page, expected):
    assert page.locator('#view h1').first.inner_text() == expected, page.locator('#view h1').all_inner_texts()

def form(page, kind): return page.locator(f'[data-form="{kind}"]')
def field(page, kind, name): return form(page, kind).locator(f'[name="{name}"]')
def submit(page, kind): form(page, kind).locator('button[type="submit"]').click()
def click_confirm(page): page.locator('dialog button[value="confirm"]').click()
def login(page, id):
    action(page,'choose-account',id); submit(page,'login')

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'), args=['--no-sandbox','--disable-dev-shm-usage'])
    page=browser.new_page(viewport={'width':1400,'height':1000},device_scale_factor=1, reduced_motion='reduce')
    errors=[]; requests=[]; failures=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.on('request',lambda r: requests.append(r.url))
    page.on('requestfailed',lambda r: failures.append((r.url,r.failure)))
    page.goto((ROOT/'index.html').as_uri());page.evaluate('document.fonts.ready')
    page_title(page,'Sign in to your workspace');capture(page,'login')
    field(page,'login','email').fill('farhad@example.test');field(page,'login','password').fill('wrong');submit(page,'login');assert form(page,'login').locator('.error').is_visible()
    login(page,3);assert 'inactive' in form(page,'login').locator('.error').inner_text()
    action(page,'navigate','forgot');page_title(page,'Forgot your password?')
    field(page,'forgot','email').fill('farhad@example.test');submit(page,'forgot');page_title(page,'Reset password')
    field(page,'reset-password','password').fill('newsample');field(page,'reset-password','confirmation').fill('different');submit(page,'reset-password');assert form(page,'reset-password').locator('.error').is_visible()
    field(page,'reset-password','confirmation').fill('newsample');submit(page,'reset-password');page_title(page,'Sign in to your workspace')
    login(page,1);page_title(page,'Dashboard');capture(page,'owner-dashboard')
    action(page,'navigate','library');page_title(page,'My Resumes');assert page.locator('.resume-card').count()==3
    capture(page,'resume-library')
    page.locator('#search').fill('backend');assert page.locator('.resume-card').count()==1
    page.locator('#status').select_option('inactive');assert page.get_by_text('No matching resumes',exact=True).is_visible()
    action(page,'clear-filter');assert page.locator('.resume-card').count()==3
    page.locator('.resume-card').first.locator('details summary').click();action(page,'select-link',101)
    assert page.get_by_label('Sample public link').first.input_value().endswith('#resume-101')
    action(page,'edit',101);page_title(page,'Edit Resume')
    action(page,'jump','display');action(page,'jump','personal');action(page,'jump','skills')
    capture(page,'resume-editor')
    field(page,'resume','title').fill('Updated example resume')
    field(page,'resume','summary').fill('Illustrative edited summary.')
    action(page,'add-entry','skills');field(page,'resume','skills-6-name').fill('Testing')
    field(page,'resume','skills-6-level').select_option('Advanced')
    action(page,'jump','projects');action(page,'add-entry','projects');field(page,'resume','projects-2-name').fill('New sample project')
    for section,key,value,index in [('education','degree','New sample degree',1),('experience','role','New sample job',2),('certificates','name','New sample certificate',1),('languages','language','French',2),('interests','name','Music and reading',2)]:
        action(page,'jump',section);action(page,'add-entry',section);field(page,'resume',f'{section}-{index}-{key}').fill(value)
    submit(page,'resume');assert page.get_by_role('heading',name='Updated example resume').is_visible()
    action(page,'sharing',101);page_title(page,'Resume password & sharing');field(page,'sharing','password').fill('visitor');submit(page,'sharing')
    action(page,'public',101);page_title(page,'Password-protected resume');field(page,'public-unlock','password').fill('wrong');submit(page,'public-unlock');assert form(page,'public-unlock').locator('.error').is_visible()
    field(page,'public-unlock','password').fill('visitor');submit(page,'public-unlock');page_title(page,'Farhad Valizadegan')
    assert page.get_by_text('Illustrative edited summary.').is_visible()
    assert page.get_by_text('Testing · Advanced',exact=True).is_visible()
    assert page.get_by_text('New sample project',exact=True).is_visible()
    for example in ['New sample degree','New sample job','New sample certificate','French · Beginner','Music and reading']:
        assert page.get_by_text(example,exact=True).is_visible(),example
    capture(page,'public-resume')
    action(page,'pdf-demo','Generated PDF');assert page.get_by_text('Print / save sample PDF',exact=True).is_visible()
    action(page,'public-back');action(page,'navigate','library');action(page,'public',103);assert page.get_by_text('Resume unavailable',exact=True).is_visible()
    action(page,'public-back');action(page,'create');page_title(page,'Create Resume');field(page,'resume','title').fill('New sample')
    field(page,'resume','position').fill('Example Engineer');action(page,'jump','skills');action(page,'add-entry','skills');field(page,'resume','skills-0-name').fill('Python')
    action(page,'add-entry','skills');field(page,'resume','skills-1-name').fill('SQL');action(page,'remove-entry','skills:1');submit(page,'resume')
    assert page.locator('.resume-card').count()==4
    page.locator('.resume-card').last.locator('details summary').click();action(page,'delete-resume',106);click_confirm(page);expect(page.locator('.resume-card')).to_have_count(3)
    action(page,'navigate','profile');page_title(page,'Profile');field(page,'profile','city').fill('Berlin');submit(page,'profile');assert 'updated' in page.locator('#notice').inner_text()
    capture(page,'profile')
    action(page,'navigate','verify-email');page_title(page,'Verify email address');action(page,'verify-done');page_title(page,'Dashboard')
    action(page,'navigate','profile');action(page,'navigate','confirm-password');field(page,'confirm-password','password').fill('newsample');submit(page,'confirm-password');page_title(page,'Profile')
    action(page,'logout');page_title(page,'Sign in to your workspace')
    login(page,4);page_title(page,'Admin Dashboard');capture(page,'admin-dashboard')
    action(page,'navigate','admin-users');page_title(page,'Manage Users');capture(page,'admin-users')
    action(page,'create-user');page_title(page,'Create User');field(page,'admin-user','name').fill('Sample Taylor')
    field(page,'admin-user','email').fill('taylor@example.test');field(page,'admin-user','password').fill('demo');submit(page,'admin-user');assert page.get_by_text('Sample Taylor',exact=True).is_visible()
    action(page,'edit-user',5);page_title(page,'Edit User');field(page,'admin-user','name').fill('Taylor Revised');submit(page,'admin-user');assert page.get_by_text('Taylor Revised',exact=True).is_visible()
    action(page,'toggle-user',5);click_confirm(page);expect(page.get_by_text('Sample account status updated.')).to_be_visible()
    action(page,'delete-user',5);click_confirm(page);page.get_by_text('Taylor Revised',exact=True).wait_for(state='hidden')
    action(page,'navigate','admin-resumes');page_title(page,'Manage Resumes');action(page,'admin-resume',104);page_title(page,'Resume Details')
    action(page,'public',104);page_title(page,'Maya Fischer');action(page,'pdf-demo','Uploaded PDF');assert page.get_by_text('Print / save sample PDF',exact=True).is_visible()
    action(page,'public-back');page_title(page,'Resume Details');action(page,'logout')
    action(page,'navigate','public-select');page_title(page,'Explore public resumes');action(page,'public',102);page_title(page,'Farhad Valizadegan')
    action(page,'public-back');action(page,'home');page_title(page,'Sign in to your workspace')
    # All principal surfaces render in both themes and narrow viewports.
    for width in [390,320]:
        page.set_viewport_size({'width':width,'height':844})
        for theme in ['light','dark']:
            page.locator('#theme').select_option(theme)
            def no_overflow(label):
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(width,theme,label,page.evaluate('document.documentElement.scrollWidth'))
            no_overflow('login');login(page,1);no_overflow('dashboard')
            action(page,'navigate','library');no_overflow('library')
            if width==390 and theme=='dark':capture(page,'mobile-dark')
            action(page,'edit',101);no_overflow('editor')
            action(page,'jump','personal');no_overflow('editor-personal');action(page,'navigate','profile');no_overflow('profile')
            action(page,'logout');login(page,4);no_overflow('admin-dashboard')
            action(page,'navigate','admin-users');no_overflow('admin-users')
            action(page,'edit-user',2);no_overflow('admin-user-form')
            action(page,'navigate','admin-resumes');no_overflow('admin-resumes')
            action(page,'admin-resume',104);no_overflow('admin-resume')
            action(page,'public',104);no_overflow('public');action(page,'logout')
    action(page,'reset');click_confirm(page);expect(page.get_by_role('heading',name='Sign in to your workspace')).to_be_visible();page_title(page,'Sign in to your workspace');login(page,1);action(page,'navigate','library')
    assert page.get_by_role('heading',name='Full-Stack Web Developer').is_visible()
    # Re-capture clean, untouched fixtures for public-facing screenshots.
    page.set_viewport_size({'width':1400,'height':1000});page.locator('#theme').select_option('light')
    capture(page,'resume-library')
    action(page,'edit',101);action(page,'jump','display');capture(page,'resume-editor')
    action(page,'navigate','library');action(page,'public',101);field(page,'public-unlock','password').fill('demo');submit(page,'public-unlock');capture(page,'public-resume')
    action(page,'public-back');action(page,'navigate','profile');capture(page,'profile')
    action(page,'logout');login(page,4);capture(page,'admin-dashboard');action(page,'navigate','admin-users');capture(page,'admin-users')
    action(page,'logout');login(page,1);action(page,'navigate','library');page.set_viewport_size({'width':390,'height':844});page.locator('#theme').select_option('dark');capture(page,'mobile-dark')

    direct = browser.new_page(viewport={'width':1280,'height':800})
    direct.goto((ROOT/'index.html').as_uri()+'#resume-101');page_title(direct,'Password-protected resume')
    field(direct,'public-unlock','password').fill('demo');submit(direct,'public-unlock');page_title(direct,'Farhad Valizadegan')
    direct.close()
    assert not errors,errors
    assert not failures,failures
    assert all(url.startswith('file:') for url in requests),requests
    print('PASS: offline owner/admin/visitor authentication + recovery, account CRUD/status, owner resume CRUD and seven editable section types, profile/password, public access and PDF simulation, responsive 320/390px light/dark, no network requests/errors.')
    browser.close()
