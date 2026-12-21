# NEXRIDE EV (React + PHP + MySQL)
Needs Node 18+, PHP 8+ (pdo_mysql), MySQL 8.
1. `mysql -u root -p < database/schema.sql`
2. Set DB_HOST, DB_NAME, DB_USER, DB_PASS if they differ from 127.0.0.1 / nexride / root / empty.
3. `php -S localhost:8000` (project folder, local development only)
4. `npm install && npm run dev`

## Deploy (Apache)
`npm run build`, upload the contents of `dist/` plus the `api/` folder to public_html, set DB variables, enable HTTPS.
Do not upload `database/`. Add `.htaccess`:

    RewriteEngine On
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteRule ^ index.html [L]

## Before going live
Replace demo products and the cropped mockup images. Add a payment gateway, rate limiting and email notifications.
