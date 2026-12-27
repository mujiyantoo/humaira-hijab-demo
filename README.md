# Humaira Hijab — storefront and order management

A production storefront for a modest-fashion catalogue of 150+ products, plus the back office that
runs it: colour-based image variants, a cart and checkout flow with server-side price validation,
an admin dashboard that moves each order through its states, and Telegram notifications to the shop
owner. Built with Next.js (App Router) and deployed on Vercel.

**Live:** https://humairahijab.com

![Home page](docs/home.jpg)

## What it does

- **Catalogue** — 150+ products loaded from a single data module, with category filters, sorting,
  colour variants and per-colour images.
- **Product page** — image gallery with zoom, colour swatches that swap the main image, size guide,
  and a "complete the look" block.
- **Cart and checkout** — quantities per colour/size, then a checkout form with a cascading
  region picker: province → city/regency → district (34 provinces, 514 regencies, 7,215 districts
  served from static JSON, so it stays fast and works offline).
- **Orders** — the API recalculates every line from the catalogue instead of trusting the browser,
  so prices and stock can't be tampered with. Each order gets a number (`HJ-YYYYMMDD-XXXX`) and is
  stored as JSON.
- **Admin** — `/admin` takes an admin key and lists orders, with status changes (new → paid →
  forwarded → shipped → done), courier and tracking number per parcel, and a stock check flag.
- **Notifications** — new orders are pushed to a Telegram chat.
- **Housekeeping** — dynamic sitemap, robots, noindex on admin.

| Product page | Checkout |
|---|---|
| ![Product page](docs/product.jpg) | ![Checkout](docs/checkout.jpg) |

| Admin orders |
|---|
| ![Admin orders](docs/admin.jpg) |

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Styling | Tailwind CSS 4 |
| Data | Static catalogue module (`lib/data.js`); order JSON files; optional Postgres schema in `supabase/` |
| Storage | GitHub Contents API (production) or local files (demo mode) |
| Hosting | Vercel |

## Getting started

```bash
npm install
cp .env.example .env      # then set ADMIN_KEY
npm run dev               # http://localhost:3000
```

Required: only `ADMIN_KEY` (the admin dashboard sends it as the `x-admin-key` header).
Everything else is optional:

| Variable | Purpose |
|---|---|
| `ADMIN_KEY` | Key that unlocks `/admin` and `/api/admin/orders` |
| `GITHUB_TOKEN_HUMAIRA` | Stores orders in a GitHub repo instead of local files |
| `GITHUB_REPO` | Repo for order storage (default: this demo repo) |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Where new-order notifications go |

### Demo mode

Without `GITHUB_TOKEN_HUMAIRA`, orders are read from and written to `orders/*.json` on disk — that
is how this demo runs. A sample order (`orders/HJ-20261201-DEMO.json`) is included so the admin
dashboard has something to show:

```bash
npm run dev
# open http://localhost:3000/admin and enter the ADMIN_KEY from your .env
```

The screenshots above were taken from this demo run.

## How orders are stored

Production writes each order through the GitHub Contents API into a private repository, which
keeps order history versioned and needs no database:

```
PUT /repos/{owner}/{repo}/contents/orders/HJ-20261201-AB12.json
```

`lib/orders.js` hides both backends behind the same four functions — `simpanOrder` (save),
`bacaOrder` (read), `perbaruiOrder` (update), `daftarOrder` (list) — so the API routes don't care
where the JSON lives.

## Project structure

```
app/
  page.js                  home: hero carousel, catalogue sections, popup
  belanja/page.js          catalogue with filters and sorting
  produk/[id]/page.js      product page (statically generated)
  warna/[name]/page.js     products by colour (static)
  acara/[slug]/page.js     collection pages (static)
  sarimbit/page.js         family set builder
  checkout/ keranjang/     cart and checkout
  admin/page.js            order dashboard (admin key)
  api/order/route.js       create order: validates items, recomputes prices, notifies Telegram
  api/admin/orders/        list and update orders (x-admin-key)
  sitemap.js               dynamic sitemap
components/                header, footer, gallery, colour swatches, size finder, admin table
lib/
  data.js                  catalogue + helpers (formatRupiah, getProduct)
  orders.js                order storage (GitHub API or local files)
  slides.js  colors.js     homepage carousel and colour metadata
public/
  produk/                  product photography and banners
  data/wilayah/            province, regency and district JSON for the region picker
supabase/schema.sql        optional Postgres schema for a later phase
```

## Notes

- Product photography, brand assets and the catalogue text belong to Humaira Hijab and the
  original suppliers; they are included here so the demo runs end to end.
- The demo data is fake: `orders/HJ-20261201-DEMO.json` uses a placeholder customer.
- `next build` generates the product, colour and collection pages statically (~195 routes).
