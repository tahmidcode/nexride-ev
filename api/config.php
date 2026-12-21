<?php
/**
 * Loads local environment variables from the project-root .env file (if present)
 * and returns the application/database configuration. Real environment variables
 * always take precedence over values in .env.
 */
$envFile = dirname(__DIR__) . '/.env';
if (is_file($envFile)) {
    foreach (file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        $line = trim($line);
        if ($line === '' || str_starts_with($line, '#') || !str_contains($line, '=')) {
            continue;
        }
        [$key, $value] = array_map('trim', explode('=', $line, 2));
        if ($key === '' || getenv($key) !== false) {
            continue;
        }
        if (strlen($value) >= 2) {
            $quote = $value[0];
            if (($quote === '"' || $quote === "'") && $quote === substr($value, -1)) {
                $value = substr($value, 1, -1);
            }
        }
        putenv("$key=$value");
        $_ENV[$key] = $value;
    }
}

$pass = getenv('DB_PASS');

return [
    'host' => getenv('DB_HOST') ?: '127.0.0.1',
    'port' => getenv('DB_PORT') ?: '3306',
    'name' => getenv('DB_NAME') ?: 'nexride',
    'user' => getenv('DB_USER') ?: 'root',
    'pass' => $pass === false ? '' : $pass,
    'debug' => filter_var(getenv('APP_DEBUG') ?: 'false', FILTER_VALIDATE_BOOLEAN),
];
