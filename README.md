# NEXRIDE EV

Premium electric two-wheeler storefront built with **Next.js (App Router) + Three.js (React Three Fiber) + Framer Motion + Lenis + Tailwind CSS**, backed by a lightweight **PHP 8 + MySQL** JSON API.

## Highlights

- **Cinematic hero** — HD night-city photograph, scroll parallax, staggered headline reveal and a Three.js particle field + energy core that follows the pointer (paused when off-screen).
- **Full storefront** — home, Explore (search / type / budget / sort), bike detail with specs, compare up to 3 bikes, wishlist, cart & checkout, account with order history, test ride booking and contact.
- **Animated throughout** — Lenis smooth scrolling, scroll progress bar, scroll-triggered reveals, animated stat counters, parallax editorial gallery, animated FAQ accordion, page transitions and cart/wishlist/compare toasts.
- **Respectful by default** — `prefers-reduced-motion` disables Lenis, 3D canvases and entrance animations; focus rings, skip link, ARIA labels and live regions are included.
- **8 demo products** (motorcycles + scooters) with locally optimised HD imagery (`public/img/`, 93–482 KB each).

## Requirements

- Node.js `20.19+` or `22.12+` (Next.js 16)
- PHP 8.1+ with `pdo_mysql`
- MySQL 8 (MariaDB 10.4+ works)

## Local setup

1. Create and seed the database (8 demo products):

   ```bash
   mysql -u root -p < database/schema.sql
   ```

   Already seeded an older copy? Re-run `database/schema.sql` on a fresh database, or update the rows manually (images now map to `/img/x1.jpg`, `/img/x2.jpg`, `/img/x3.jpg`, `/img/r1.jpg`, `/img/z1.jpg`, `/img/s1.jpg`, `/img/s2.jpg`, `/img/s3.jpg`).

2. Create your environment file and fill in your MySQL credentials:

   ```bash
   cp .env.example .env
   ```

   | Variable | Default | Purpose |
   | --- | --- | --- |
   | `DB_HOST` | `127.0.0.1` | MySQL host (PHP API) |
   | `DB_PORT` | `3306` | MySQL port (PHP API) |
   | `DB_NAME` | `nexride` | Database name (PHP API) |
   | `DB_USER` | `root` | MySQL user (PHP API) |
   | `DB_PASS` | empty | MySQL password (PHP API) |
   | `APP_DEBUG` | `false` | Include exception details in API errors (local only) |
   | `API_URL` | `http://127.0.0.1:8000` | Where Next.js proxies `/api/*` and fetches products during SSR |
   | `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Public origin for canonical / Open Graph URLs |

   `api/config.php` reads `.env` automatically; real environment variables take precedence.

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the PHP API and Next.js together:

   ```bash
   npm run dev:full
   ```

   Or run them in separate terminals:

   ```bash
   npm run api   # PHP server on http://127.0.0.1:8000
   npm run dev   # Next.js on http://localhost:3000 (proxies /api/* to the PHP server)
   ```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start Next.js dev server on port 3000 |
| `npm run api` | Start PHP built-in server for the API on port 8000 |
| `npm run dev:full` | Run web and API dev servers together |
| `npm run build` | Production build (`.next/`) |
| `npm run start` | Serve the production build on port 3000 |
| `npm run images` | Re-download Pexels source photos and regenerate optimised assets in `public/img/` |

## Project structure

```
app/                Next.js App Router pages, layout, global styles, metadata
  page.jsx          Home (hero, collection, tech, lifestyle, features, reviews, FAQ, CTA)
  shop/             Explore with filters
  bike/[id]/        Bike detail (server-rendered metadata + specs)
  compare/          Side-by-side comparison (up to 3)
  wishlist/         Saved bikes
  cart/             Cart, delivery form and order confirmation
  account/          Login / register, profile, order history
  test-ride/        Test ride booking
  contact/          Contact channels and message form
components/         UI, home sections, forms, spec table, store provider
  three/            Hero energy core, battery-stack tech scene, CTA energy wave
lib/                Formatting helpers, server-side API fetchers, R3F stage hook
api/                PHP JSON API (index.php) and environment loader (config.php)
database/schema.sql MySQL schema and 8 demo products
public/img/         Optimised HD product, lifestyle and editorial imagery
scripts/            Image fetch (`fetch-images.mjs`) and processing (`process-images.mjs`)
```

### API routes

Called as `/api/index.php?r=<route>` (proxied by Next.js to `API_URL`):

`products` (GET), `me` (GET), `register`, `login`, `logout`, `contact`, `booking`, `order` (POST, require the `X-Requested-With: fetch` header).

## Production deploy

The app is a standard Next.js server app; PHP only serves the JSON API.

1. `npm run build` on the server (or in CI) with `API_URL` pointing at the PHP host.
2. Run `npm run start` behind a reverse proxy (Nginx/Caddy/Apache) with HTTPS. Keep `API_URL` and `NEXT_PUBLIC_SITE_URL` set in the environment.
3. Deploy the `api/` folder to any PHP 8 host (Apache/Nginx + PHP-FPM) and set `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS` in its environment (preferred) or in a `.env` file next to `api/`.
4. If the PHP API runs on the same server, the default `API_URL=http://127.0.0.1:8000` works once the PHP site is served on that port; otherwise point `API_URL` at its HTTPS origin. Both must be HTTPS in production so the session cookie is sent.
5. Do **not** upload `database/`, `node_modules/`, `.next/` caches, or your local `.env`. `api/.htaccess` denies direct web access to `config.php`.

### Images

All photographs are free-to-use stock from [Pexels](https://www.pexels.com/license/) stored locally under `public/img/` (no external image host at runtime). To swap imagery, edit the mapping in `scripts/fetch-images.mjs` and the crop jobs in `scripts/process-images.mjs`, then run `npm run images` (requires network access; sources are downloaded into the git-ignored `public/img/source/`).

## Before going live

- Replace demo products, specifications and placeholder contact details with real ones.
- Add a payment gateway (orders are currently created as `pending_payment`).
- Add rate limiting, email/WhatsApp notifications and CSRF hardening for the public forms.
- Replace stock imagery with your own product photography.
- Change or remove the demo MySQL credentials.
