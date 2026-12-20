<?php

use Illuminate\Foundation\Application;
use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

// Auto-bootstrap .env & APP_KEY on fresh deployments if missing
$envPath = __DIR__ . '/.env';
$envExample = __DIR__ . '/.env.example';
if (!file_exists($envPath) && file_exists($envExample)) {
    @copy($envExample, $envPath);
}
if (file_exists($envPath)) {
    $envContents = @file_get_contents($envPath);
    if ($envContents !== false && preg_match('/^APP_KEY=\s*$/m', $envContents)) {
        $key = 'base64:' . base64_encode(random_bytes(32));
        @file_put_contents($envPath, preg_replace('/^APP_KEY=\s*$/m', 'APP_KEY=' . $key, $envContents));
    }
}

if (file_exists($maintenance = __DIR__.'/storage/framework/maintenance.php')) {
    require $maintenance;
}

require __DIR__.'/vendor/autoload.php';

/** @var Application $app */
$app = require_once __DIR__.'/bootstrap/app.php';

$app->handleRequest(Request::capture());
