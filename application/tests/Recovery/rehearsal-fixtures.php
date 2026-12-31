<?php

use App\Models\User;
use Illuminate\Contracts\Console\Kernel;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;

require __DIR__.'/../../vendor/autoload.php';
$app = require __DIR__.'/../../bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();

// This script is solely for fresh temporary rehearsal copies, never the source checkout or production.
$database = config('database.connections.sqlite.database');
if (! $app->environment('testing')
    || getenv('MRM_RECOVERY_REHEARSAL') !== '1'
    || config('database.default') !== 'sqlite'
    || (string) config('database.connections.sqlite.url') !== ''
    || $database !== base_path('database/recovery.sqlite')
    || ! str_starts_with(basename(dirname(base_path())), 'mrm-recovery-')
    || ! in_array(basename(base_path()), ['source', 'restored'], true)) {
    throw new RuntimeException('Refusing to run outside an isolated recovery rehearsal.');
}

if (($argv[1] ?? '') === 'seed') {
    if (basename(base_path()) !== 'source' || User::query()->exists()) {
        throw new RuntimeException('Seed requires a fresh synthetic source.');
    }
    $password = trim(stream_get_contents(STDIN));
    DB::transaction(function () use ($password) {
        foreach ([
            ['Recovery Owner', 'owner@example.test', 'user', 'active'],
            ['Recovery Outsider', 'outsider@example.test', 'user', 'active'],
            ['Recovery Administrator', 'admin@example.test', 'admin', 'active'],
            ['Recovery Inactive', 'inactive@example.test', 'user', 'inactive'],
        ] as [$name, $email, $role, $status]) {
            $user = User::create(compact('name', 'email', 'role', 'status', 'password'));
            $user->forceFill(['email_verified_at' => now()])->save();
        }
    });
    // The ciphertext, like the key, stays in the restricted temporary recovery set.
    echo Crypt::encryptString('mrm-recovery-key-continuity');
} elseif (($argv[1] ?? '') === 'verify-key' && basename(base_path()) === 'restored') {
    if (Crypt::decryptString(trim(stream_get_contents(STDIN))) !== 'mrm-recovery-key-continuity') {
        throw new RuntimeException('Recovered key could not decrypt the source probe.');
    }
    echo 'PASS';
} else {
    throw new RuntimeException('Unknown recovery fixture mode.');
}
