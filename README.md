# Petal & Parcel — Two-App Storefront + Private Admin Architecture

The **public storefront** and the **private admin panel** are now **two completely separate Next.js apps**, so shoppers on the main website never see admin links or routes (`/admin` returns 404).

## Folder Structure

```
d:\WORK\Valentine catalog page\
├── src/                  # Public storefront (runs on http://localhost:3000)
│   ├── content/          # Swap configs & catalog.seed.json to rebrand
│   ├── app/api/catalog/  # Public GET (published only) + secret-protected POST/PUT/DELETE
│   └── ...
└── admin-app/            # Standalone private Admin app (runs on http://localhost:3001)
    ├── src/app/api/auth/ # Server-side login + signed HttpOnly session cookies
    ├── src/app/api/catalog/ # Server-to-server proxy (keeps ADMIN_API_SECRET hidden)
    └── ...
```

## Full Architecture Documentation

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for the complete **HLD, Mermaid flow diagrams, LLD, API contracts, security model, typography/motion spec, and Vercel deployment guide**.

## Running Locally

**Terminal 1 — Public Storefront (`http://localhost:3000`):**
```powershell
npm run dev
```

**Terminal 2 — Standalone Admin Studio (`http://localhost:3001`):**
```powershell
cd admin-app
npm install
npm run dev
```

Default local admin credentials (configured in `admin-app/.env.local`):
- **Email:** `admin@petalandparcel.com`
- **Password:** `petal-admin-2026`

## Key Features
- **Two Editions:** Defaults to year-round **`Gifting`** (`Birthdays · Anniversaries · Thank You · Housewarming · Just Because`) with **`Valentine Edition`** ready as a **Coming Soon** preview toggle.
- **Natural Review Photos:** Customer snapshots under `public/images/reviews/` with tap-to-zoom lightbox and per-item review previews inside each gift modal.
- **Showcase-to-Social Ordering:** Direct WhatsApp Business (`wa.me` pre-filled messages) and Instagram DM copy/open flows while website checkout is marked Coming Soon.
- **Two-App Security Split:** Shoppers never see admin links (`/admin` returns 404). `admin-app/` runs independently with HMAC `HttpOnly` session cookies and a server-to-server proxy.

## Production Hosting

Deploy the root folder and `admin-app/` as **two independent projects/domains** (e.g. `petalandparcel.com` and `admin.petalandparcel.com`):
1. Set a strong shared `ADMIN_API_SECRET` in both projects' environment variables.
2. In `admin-app`, set `STOREFRONT_API_URL` and `NEXT_PUBLIC_STOREFRONT_URL` to your public storefront URL, plus your real `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `SESSION_SECRET`.
3. Connect **Upstash Redis** (free tier) from **Vercel Storage / Marketplace** to your **Main Storefront** project so `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are set — `src/lib/catalog-server.ts` automatically uses Redis on Vercel and falls back to `src/content/catalog.seed.json` locally.
