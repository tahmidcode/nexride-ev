# NEXRIDE EV

Premium electric bike storefront built with **React + Vite + Tailwind CSS** and a lightweight **PHP 8 + MySQL** API.

## Requirements

- Node.js `20.19+` or `22.12+` (required by Vite 8)
- PHP 8.1+ with `pdo_mysql`
- MySQL 8

## Local setup

1. Create and seed the database:

   ```bash
   mysql -u root -p < database/schema.sql
   ```

2. Create your environment file and fill in your MySQL credentials:

   ```bash
   cp .env.example .env
   ```

   | Variable | Default | Purpose |
   | --- | --- | --- |
   | `DB_HOST` | `127.0.0.1` | MySQL host |
   | `DB_PORT` | `3306` | MySQL port |
   | `DB_NAME` | `nexride` | Database name |
   | `DB_USER` | `root` | MySQL user |
   | `DB_PASS` | empty | MySQL password |
   | `APP_DEBUG` | `false` | Include exception details in API errors (local only) |

   `api/config.php` reads `.env` automatically; real environment variables take precedence.

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the PHP API and Vite dev server together:

   ```bash
   npm run dev:full
   ```

   Or run them in separate terminals:

   ```bash
   npm run api   # PHP server on http://127.0.0.1:8000
   npm run dev   # Vite on http://localhost:5173 (proxies /api to the PHP server)
   ```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run api` | Start PHP built-in server for the API |
| `npm run dev:full` | Run web and API dev servers together |
| `npm run build` | Build production assets into `dist/` |
| `npm run preview` | Preview the production build (proxies `/api` to the PHP server) |

## Project structure

```
api/            PHP JSON API (index.php) and environment loader (config.php)
database/       MySQL schema and demo data (schema.sql)
public/         Static assets (img/, favicon.svg, .htaccess copied into dist/)
src/            React app (main.jsx) and Tailwind styles (index.css)
```

API routes are called as `/api/index.php?r=<route>`:

`products` (GET), `me` (GET), `register`, `login`, `logout`, `contact`, `booking`, `order` (POST, require the `X-Requested-With: fetch` header).

## Production deploy (Apache)

1. `npm run build`
2. Upload the **contents of `dist/`** (includes `.htaccess`) and the **`api/` folder** to `public_html/`.
3. Set `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS` in the server environment (preferred), or in a `.env` file in the project root next to `api/` (dotfiles are blocked by the bundled `.htaccess`).
4. Enable HTTPS (the session cookie is marked `secure` automatically under HTTPS).
5. Do **not** upload `database/`, `src/`, `node_modules/`, or your local `.env`.

`public/.htaccess` provides SPA route fallback, blocks directory listing, and adds basic security headers. `api/.htaccess` denies direct web access to `config.php`.

## Before going live

- Replace demo products and mockup images.
- Add a payment gateway (orders are currently created as `pending_payment`).
- Add rate limiting and email notifications.
- Change or remove the demo MySQL credentials.
