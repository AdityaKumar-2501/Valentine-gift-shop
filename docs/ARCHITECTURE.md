# Petal & Parcel — Technical Architecture Documentation (HLD, Flows & LLD)

> **Version:** 1.1 (Updated for Gifting Default, Valentine Edition Preview, Review Photos & Upstash Redis Adapter)  
> **Date:** December 2026  
> **Apps:** Public Storefront (root `/`) + Standalone Private Admin Studio (`admin-app/`)  
> **Stack:** Next.js 15 (App Router) · React 19 · TypeScript 5.8 · Tailwind CSS v4.0.14 · Framer Motion 12 · Lucide React

---

## Table of Contents

1. [Overview & Goals](#1-overview--goals)
2. [High-Level Design (HLD)](#2-high-level-design-hld)
3. [End-to-End Flows](#3-end-to-end-flows)
4. [Low-Level Design (LLD)](#4-low-level-design-lld)
5. [API Contract Reference](#5-api-contract-reference)
6. [Security Architecture](#6-security-architecture)
7. [Typography & Motion System](#7-typography--motion-system)
8. [Content-Driven Rebranding Guide](#8-content-driven-rebranding-guide)
9. [Environment Variables & Deployment (Local & Vercel)](#9-environment-variables--deployment-local--vercel)
10. [Known Constraints & Roadmap](#10-known-constraints--roadmap)

---

## 1. Overview & Goals

**Petal & Parcel** is a modern, motion-rich, content-driven gifting showcase built with **everyday `Gifting`** as the default live edition and **`Valentine Edition`** ready as a **Coming Soon** preview toggle.

### Core Product Principles
- **Editorial Showcase First:** Replaces playful/emoji-heavy layouts with cohesive studio photography (`public/images/`), warm blush/ivory/burgundy tokens, expressive Google Fonts (`DynaPuff`, `Fredoka`, `Plus Jakarta Sans`, `Pacifico`), and smooth GPU-accelerated animations.
- **Content-Driven Reusability:** All copy, branding, categories, occasions, theme colors, visitor stats, customer reviews, and seed catalog items live strictly inside `src/content/`. Changing those files transforms the site into a new brand or seasonal storefront without editing UI components.
- **Showcase-to-Social Ordering:** Website checkout is marked **Coming Soon**. Visitors browse gifts, view per-item order counts & reviews, shortlist items into a **Saved Parcel** drawer, and send pre-filled order summaries directly to **WhatsApp Business** or **Instagram DM**.
- **Strict Public / Admin Isolation:** Zero admin routes, links, or login screens exist on the public storefront (`/admin` returns `404`). Admin management runs as a **separate Next.js app** inside `admin-app/` with HMAC-signed `HttpOnly` session cookies and a server-to-server authenticated proxy.

---

## 2. High-Level Design (HLD)

### 2.1 System Architecture Diagram

![Petal & Parcel — High-Level System Architecture](./diagrams/hld-architecture.svg)

<details>
<summary>View editable Mermaid source</summary>

```mermaid
flowchart LR
    U["Shopper Browser"] --> SF_UI["Storefront Pages (Port 3000)"]
    SF_UI --> SF_CTX["OccasionContext & CatalogContext"]
    SF_CTX --> SF_API["/api/catalog"]
    SF_API --> SF_ADAPTER["catalog-server.ts"]
    SF_ADAPTER <--> SF_DATA["catalog.seed.json"]
    SF_CTX --> SF_CONFIG["src/content/*.config.ts"]
    SF_UI --> WA["WhatsApp Business"]
    SF_UI --> IG["Instagram DM"]

    A["Admin Browser"] --> AD_UI["AdminPortal (Port 3001)"]
    AD_UI --> AD_AUTH["/api/auth/* (HttpOnly Cookie)"]
    AD_UI --> AD_PROXY["/api/catalog Proxy"]
    AD_PROXY -->|"x-admin-secret"| SF_API
```

</details>

### 2.2 Deployment Topology

| Environment | Public Storefront | Private Admin App | Persistence |
| --- | --- | --- | --- |
| **Local Development** | `http://localhost:3000` (root folder) | `http://localhost:3001` (`admin-app/`) | Local JSON file (`src/content/catalog.seed.json`) |
| **Production (Vercel)** | Vercel Project 1 (Root: `./`) e.g. `store.domain.com` | Vercel Project 2 (Root: `admin-app`) e.g. `admin.domain.com` | **Upstash Redis / Vercel KV REST API** (`UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`) |

### 2.3 Key Architectural Boundaries
1. **Browser-to-Storefront:** Shoppers can only read `published` gifts via `GET /api/catalog`. Draft gifts are filtered out server-side before the response leaves the server.
2. **Browser-to-Admin:** Admin UI never receives `ADMIN_API_SECRET`. It authenticates against `admin-app`'s `/api/auth/login`, receives an HMAC-signed `HttpOnly` cookie, and calls `admin-app`'s `/api/catalog`.
3. **Server-to-Server Write Path:** Only `admin-app`'s Node.js route handler reads `ADMIN_API_SECRET` and sends `x-admin-secret` to the storefront's `/api/catalog` for `GET` (all items including drafts), `POST`, `PUT`, and `DELETE`.
4. **Client-Side State Only:** Saved Parcel items and the handwritten card note belong strictly to each visitor's browser `localStorage` (`petal_parcel_bag_v1`, `petal_parcel_note_v1`).

---

## 3. End-to-End Flows

### 3.1 Storefront Browsing, Occasion Toggle & Filtering

![Storefront Browsing, Occasion Toggle & Filtering Flow](./diagrams/flow-browsing.svg)

<details>
<summary>View editable Mermaid source</summary>

```mermaid
flowchart TD
    START["Visitor opens /"] --> LOAD["SSR renders seed catalog"]
    LOAD --> FETCH["CatalogContext calls GET /api/catalog"]
    FETCH --> TOGGLE{"OccasionToggle"}
    TOGGLE -->|"Gifting (default)"| WEEK["5 year-round occasion pills + live framing"]
    TOGGLE -->|"Valentine Edition (Soon)"| DAY14["Coming Soon banner + 8-day Feb 7-14 strip"]
    WEEK --> GRID["Animated GiftCard Grid"]
    DAY14 --> GRID
```

</details>

### 3.2 Responsive Unwrap Showcase Flow

![Responsive Unwrap Showcase Flow](./diagrams/flow-unwrap.svg)

<details>
<summary>View editable Mermaid source</summary>

```mermaid
flowchart LR
    VP{"Viewport"} -->|"Desktop >= 1024px"| D["175vh Sticky Stage -> rAF CSS Vars -> 0 to 1 at 3/4 scroll"]
    VP -->|"Mobile < 1024px"| M["Tap to unwrap Box -> Lid tilts -> 2x2 Grid"]
```

</details>

### 3.3 Showcase-to-Social Ordering Flow (WhatsApp & Instagram)

![Showcase-to-Social Ordering Flow](./diagrams/flow-ordering.svg)

<details>
<summary>View editable Mermaid source</summary>

```mermaid
sequenceDiagram
    actor Shopper
    participant UI as Storefront
    participant Drawer as ParcelDrawer
    participant WA as WhatsApp Business
    participant IG as Instagram DM

    Shopper->>UI: Picks gift or saves to parcel
    UI->>Drawer: Updates localStorage parcel list
    Shopper->>Drawer: Clicks Order on WhatsApp
    Drawer->>WA: Opens pre-filled wa.me message
    Shopper->>Drawer: Or clicks Copy for DM
    Drawer-->>IG: Copies summary for Instagram DM
```

</details>

### 3.4 Standalone Admin Authentication & Catalog Mutation Flow

![Standalone Admin Authentication & Catalog Mutation Flow](./diagrams/flow-admin.svg)

<details>
<summary>View editable Mermaid source</summary>

```mermaid
sequenceDiagram
    actor Admin
    participant UI as AdminPortal
    participant Auth as Auth API
    participant Proxy as Admin Proxy
    participant SF as Storefront API
    participant Disk as catalog.seed.json

    Admin->>UI: Enters email and password
    UI->>Auth: POST /api/auth/login
    Auth-->>UI: Sets HttpOnly HMAC cookie
    UI->>Proxy: PUT /api/catalog
    Proxy->>SF: PUT /api/catalog with x-admin-secret
    SF->>Disk: writeCatalogToDisk
    Disk-->>SF: Saved
    SF-->>Proxy: 200 updated gifts
    Proxy-->>UI: Live table updated
```

</details>

---

## 4. Low-Level Design (LLD)

### 4.1 Complete Repository Structure

```text
Petal & Parcel/
├── .env.local / .env.local.example        # Storefront ADMIN_API_SECRET
├── next.config.ts                         # Next.js config (images.unoptimized: true)
├── package.json                           # Storefront deps & scripts (dev -> :3000)
├── postcss.config.mjs                     # Tailwind CSS v4 PostCSS plugin
├── tsconfig.json                          # Excludes node_modules, test_demo, admin-app
├── docs/
│   └── ARCHITECTURE.md                    # This HLD / Flows / LLD documentation
├── public/images/                         # 7 studio photos + 3 natural review photos
│   ├── hero-parcel.jpg
│   ├── blush-bouquet.jpg
│   ├── sweet-truffles.jpg
│   ├── love-note-candle.jpg
│   ├── rosewater-bath-soak.jpg
│   ├── heart-pendant.jpg
│   ├── memory-box.jpg
│   └── reviews/                           # Candid customer-style review snapshots
│       ├── review-bouquet.jpg
│       ├── review-truffles.jpg
│       └── review-candle.jpg
├── src/
│   ├── content/                           # SINGLE SOURCE OF TRUTH (rebrand here)
│   │   ├── site.config.ts                 # Brand, SEO, currency, WA/IG contact, footer
│   │   ├── theme.config.ts                # Colors, radii, motion feature toggles
│   │   ├── sections.config.ts             # Hero, marquee, mood, unwrap & catalog copy
│   │   ├── occasions.config.ts            # Gifting (default) & Valentine Edition (Soon) presets + strips
│   │   ├── categories.config.ts           # Category pills, tints & mood card copy
│   │   ├── social.config.ts               # Visitor stats, live count & linked reviews
│   │   └── catalog.seed.json              # Product catalog seed (API read/write store)
│   ├── types/
│   │   ├── catalog.ts                     # GiftItem, Category, GiftStatus, ParcelSelection
│   │   └── site.ts                        # SiteConfig, SectionsConfig, Occasion*, Social*
│   ├── lib/
│   │   ├── catalog-server.ts              # Upstash Redis / Vercel KV REST + local JSON adapter
│   │   ├── contact.ts                     # WhatsApp deep-link & message formatters
│   │   ├── format.ts                      # cn(), formatPrice(), slugify(), getDaysUntil()
│   │   ├── image.ts                       # Client-side canvas JPEG image compressor
│   │   ├── motion.ts                      # SILK_EASE, CURTAIN_EASE, springs & variants
│   │   └── storage.ts                     # Safe localStorage helpers (parcel & note)
│   ├── context/
│   │   ├── CatalogContext.tsx             # Live gift fetch, parcel bag CRUD & toast state
│   │   └── OccasionContext.tsx            # Active edition ('gifting'|'valentine-edition') & strip item
│   ├── components/
│   │   ├── Providers.tsx                  # MotionConfig + OccasionProvider + CatalogProvider
│   │   ├── ui/                            # BrandMark, Button, CategoryBadge, Modal, OccasionToggle, Toast
│   │   ├── motion/                        # FloatingPetals, HeroInteractiveShowcase, MarqueeBand, ParallaxFrame, RevealText, RibbonCurtain, ScrollProgress
│   │   ├── layout/                        # AnnouncementBar, Navbar, Footer
│   │   ├── storefront/                    # StorefrontClient, HeroSection, MoodStrip, UnwrapShowcase, CatalogSection, GiftCard, GiftDetailModal, ParcelDrawer, SocialProofSection
│   │   └── contact/                       # ContactClient (WA/IG cards + inquiry builder)
│   └── app/
│       ├── globals.css                    # Tailwind v4 theme, font utilities & keyframes
│       ├── layout.tsx                     # RootLayout: Google Fonts + CSS vars + Providers
│       ├── page.tsx                       # Storefront route (/)
│       ├── contact/page.tsx               # Contact Us route (/contact)
│       ├── gifts/[slug]/page.tsx          # Dedicated shareable gift page (/gifts/[slug])
│       └── api/catalog/route.ts           # GET (public/admin) + POST/PUT/DELETE (protected)
└── admin-app/                             # STANDALONE PRIVATE ADMIN APP (port 3001)
    ├── .env.local / .env.local.example    # STOREFRONT_API_URL, ADMIN_*, SESSION_SECRET
    ├── package.json                       # Independent deps & scripts (dev -> :3001)
    ├── next.config.ts
    ├── tsconfig.json
    ├── postcss.config.mjs
    └── src/
        ├── lib/
        │   ├── admin-config.ts            # Categories, currency, resolveImageUrl()
        │   ├── image.ts                   # Canvas image compressor for photo uploads
        │   └── session.ts                 # HMAC-SHA256 token creation & verification
        ├── components/
        │   ├── AdminPortal.tsx            # Login screen, catalog list, status toggle & actions
        │   └── GiftFormModal.tsx          # Add/Edit gift modal with orders/rating/photo
        └── app/
            ├── globals.css
            ├── layout.tsx                 # Same 4 Google Fonts + robots: noindex, nofollow
            ├── page.tsx                   # Renders <AdminPortal />
            └── api/
                ├── auth/login/route.ts    # Validates credentials & sets HttpOnly cookie
                ├── auth/logout/route.ts   # Clears session cookie
                ├── auth/session/route.ts  # Reports current authenticated session
                └── catalog/route.ts       # Cookie-guarded proxy attaching x-admin-secret
```

### 4.2 Core Data Models

#### `GiftItem` (`src/types/catalog.ts`)
| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique identifier (e.g. `gift-blush-hour-bouquet`) |
| `slug` | `string` | Yes | URL-safe slug for `/gifts/[slug]` |
| `name` | `string` | Yes | Product title |
| `price` | `number` | Yes | Numeric price formatted via `siteConfig.locale` |
| `categoryId` | `string` | Yes | Foreign key referencing `categoriesConfig[].id` |
| `shortDescription` | `string` | Yes | Card snippet (auto-derived from first 78 chars if blank) |
| `description` | `string` | Yes | Full editorial description |
| `details` | `string[]` | Yes | Bullet points displayed in detail modal/page |
| `image` | `string` | Yes | Relative `/images/*.jpg`, external URL, or compressed JPEG data URL |
| `status` | `'published' \| 'draft'` | Yes | Controls visibility on public storefront & API |
| `featured` | `boolean` | No | Prioritizes inclusion in `UnwrapShowcase` |
| `ribbonColor` | `string` | No | Hex tint for `RibbonCurtain` split-reveal animation |
| `ordersCount` | `number` | No | Displayed order volume per item |
| `rating` | `number` | No | Average star rating (`1.0–5.0`) |
| `reviewCount` | `number` | No | Review total shown next to star rating |

#### `ReviewItem` (`src/types/site.ts`)
Linked to a gift via **`giftId`**, enabling each review to appear in both the global `SocialProofSection` (with full candid `photo` + tap-to-zoom lightbox when present) and inside that exact gift's detail modal & `/gifts/[slug]` page (compact thumbnail + quote).

#### `OccasionPreset` & `WeekDayItem` (`src/types/site.ts`)
- `OccasionMode`: `'gifting' | 'valentine-edition'` (default: `'gifting'`).
- `OccasionPreset` includes `badgeLabel?`, `isComingSoon?`, `heroDescription`, and `showCountdown` so `Gifting` runs cleanly year-round while `Valentine Edition` displays a **Soon** badge, preview banner, and Feb 7 countdown.
- `giftingOccasionDays`: 5 year-round occasions (`Birthdays`, `Anniversaries`, `Thank You`, `Housewarming`, `Just Because`).
- `valentineWeekDays`: 8 entries (`Rose Day` through `Valentine's Day`), each carrying `suggestedCategoryId` for smart category filtering.

### 4.3 Module Responsibilities & Key Patterns

- **Node 20 Compatibility:** `tailwindcss` and `@tailwindcss/postcss` are pinned exact to `4.0.14` in both apps to avoid `ERR_REQUIRE_ESM` with `magic-string@1.5+` on Node `20.15.x`.
- **Safe Hydration:** `CatalogContext` mounts immediately with bundled published seed items so SSR HTML is never blank, then refreshes silently from `GET /api/catalog` (`cache: 'no-store'`). `Footer` computes `daysLeft` inside `useEffect` to avoid timezone SSR hydration mismatches.
- **Image Resolution Across Origins:** In `admin-app/src/lib/admin-config.ts`, `resolveImageUrl()` prefixes relative `/images/...` paths with `NEXT_PUBLIC_STOREFRONT_URL`, while passing `data:` uploads and absolute URLs straight through.
- **Photo Upload Compression:** `src/lib/image.ts` and `admin-app/src/lib/image.ts` resize uploaded photos via `<canvas>` to max `960px` JPEG (`0.82` quality) so data-URL images stay compact.

---

## 5. API Contract Reference

### 5.1 Storefront API (`src/app/api/catalog/route.ts`)

| Method | Endpoint | Auth | Behavior & Status Codes |
| --- | --- | --- | --- |
| `GET` | `/api/catalog` | Optional `x-admin-secret` | Returns `Cache-Control: no-store`. Without secret: `200 { gifts }` containing **only `published`** items. With valid secret: `200 { gifts, storageMode }` containing **all** items. |
| `POST` | `/api/catalog` | Required `x-admin-secret` | Validates `name` & `price > 0`, generates `id`/`slug`, prepends item, writes store → `201 { gift, gifts, storageMode }`. Errors: `400`, `401`, `503` (`READ_ONLY_FS`), `500`. |
| `PUT` | `/api/catalog` | Required `x-admin-secret` | Requires `id`; partially updates fields or toggles `status` → `200 { gifts, storageMode }`. Errors: `400`, `401`, `404`, `503` (`READ_ONLY_FS`), `500`. |
| `DELETE` | `/api/catalog?id={id}` | Required `x-admin-secret` | Filters out matching `id`, writes store → `200 { gifts, storageMode }`. Errors: `400`, `401`, `503` (`READ_ONLY_FS`), `500`. |

### 5.2 Standalone Admin App API (`admin-app/src/app/api/*`)

| Method | Endpoint | Auth | Behavior |
| --- | --- | --- | --- |
| `POST` | `/api/auth/login` | Public | Matches `ADMIN_EMAIL` / `ADMIN_PASSWORD`; sets `HttpOnly`, `SameSite=Lax`, `Secure` (prod) HMAC cookie (`petal_admin_session`, 7 days). Returns `401` on mismatch. |
| `POST` | `/api/auth/logout` | Public | Clears `petal_admin_session` cookie (`maxAge: 0`). |
| `GET` | `/api/auth/session` | Public | Returns `{ authenticated: boolean, email: string \| null }`. |
| `GET` | `/api/catalog` | Session cookie | Verifies cookie (`401` if invalid), proxies to storefront `GET /api/catalog` with `x-admin-secret`. |
| `POST` | `/api/catalog` | Session cookie | Verifies cookie, proxies create payload to storefront with `x-admin-secret`. |
| `PUT` | `/api/catalog` | Session cookie | Verifies cookie, proxies update/status toggle to storefront with `x-admin-secret`. |
| `DELETE` | `/api/catalog?id={id}` | Session cookie | Verifies cookie, proxies delete request to storefront with `x-admin-secret`. |

---

## 6. Security Architecture

| Layer | Measure Implemented |
| --- | --- |
| **Route Isolation** | `/admin` route, components, `AuthContext`, and all Navbar/Footer admin links are completely removed from the public storefront bundle. |
| **Secret Protection** | `ADMIN_API_SECRET` lives strictly in server environment variables and is never prefixed with `NEXT_PUBLIC_`. |
| **Draft Confidentiality** | Public `GET /api/catalog` filters `status === 'published'` server-side; drafts are never serialized to shoppers. |
| **Session Signing** | `admin-app` signs session tokens with `HMAC-SHA256` and verifies signatures using `crypto.timingSafeEqual` inside `HttpOnly` cookies. |
| **Search Engine Privacy** | `admin-app` sets `robots: { index: false, follow: false }` in metadata. |
| **Git Hygiene** | Both root `.gitignore` and `admin-app/.gitignore` exclude `.env*.local`. |

---

## 7. Typography & Motion System

### 7.1 Four-Font Google Fonts Pairing (Self-Hosted via `next/font/google`)

| Store Section | Font Family | CSS Class | Usage |
| --- | --- | --- | --- |
| **Hero Banners & Day Promos** | `DynaPuff` (400–700) | `.font-promo` | Hero headline (`Little gifts.`), section display titles, brand wordmark, marquee highlights, footer & contact headlines |
| **Category Badges & Gift Tags** | `Fredoka` (400–700) | `.font-tag` | Category pills, buttons, `OccasionToggle`, Valentine Week day strip, status badges, floating hero badge |
| **Product Titles, Prices & UI** | `Plus Jakarta Sans` (400–700) | `.font-sans` (default) | Product card titles, crisp tabular currency prices, body copy, reviews, inquiry form, admin controls |
| **Romantic Accents & Notes** | `Pacifico` (400) | `.font-script` | Hero accent (`Big feelings.`), marquee alternating phrases, `Send a love note` label, footer company signature, admin quote |

### 7.2 Motion Modules (`src/components/motion/` & Storefront)

| Component | Technique | Purpose |
| --- | --- | --- |
| `FloatingPetals.tsx` | Pure CSS GPU keyframes (`petal-drift`) + dual side rails (`lg:w-[max(3.5rem,calc((100vw-1260px)/2))]`) | Continuous calm cherry blossom (`sakura`) & rose petal shower confined strictly to empty left/right margins |
| `HeroInteractiveShowcase.tsx` | Framer Motion 3D `rotateX`/`rotateY` springs + dynamic cursor sheen + interactive hotspots | Keeps the hero studio photo crisp while adding tactile depth and shoppable pins that preview/open real gifts |
| `ScrollProgress.tsx` | Framer Motion `useScroll` + `useSpring` | Hairline burgundy reading progress bar across the top edge |
| `RevealText.tsx` | Framer Motion slide-up mask (`pt-[0.12em] pb-[0.48em] -mb-[0.34em]`) | Prevents clipping deep `Pacifico` / serif descenders while animating headline entrances |
| `ParallaxFrame.tsx` | Framer Motion `useScroll` + `useTransform` | Subtle scroll-linked depth zoom on the hero studio photograph |
| `MarqueeBand.tsx` | CSS infinite marquee (`26s`) tilted satin-ribbon strip (`-rotate-[1.35deg]`) | High-contrast burgundy ribbon with pause-on-hover and live occasion highlight |
| `UnwrapShowcase.tsx` | Desktop: rAF monotonic CSS-var satin curtain reveal (`--unwrap-op` clamped `0 → 1` at `3/4` scroll) + progress bar. Mobile: tappable photographic satin curtains + `P&P` wax seal revealing a 2×2 grid | Luxury unboxing reveal with zero flat CSS box shapes on both desktop and mobile |
| `RibbonCurtain.tsx` | Dual parting silk panels (`CURTAIN_EASE`) | Refined unwrapping reveal when opening any gift modal or `/gifts/[slug]` page |
| `SocialProofSection.tsx` | Animated count-up stats + occasion filter tabs + featured Polaroid love-note spotlight (Helpful ♥ + WhatsApp shortcut) synced to a horizontal snap-scroll deck with auto-play, counter, progress bar & dots | Turns reviews into an interactive editorial lookbook experience on desktop and mobile |
| `OccasionToggle.tsx` & `CatalogSection.tsx` | Shared-element Framer Motion `layoutId` pills | Tactile sliding wine indicator on toggles and category filters |

---

## 8. Content-Driven Rebranding Guide

To repurpose the entire storefront for a new brand, holiday, or product line without modifying UI components:

1. **`src/content/site.config.ts`:** Update `brand`, `seo`, `locale` (e.g. `USD`/`en-US` → `INR`/`en-IN`), `contact` (`whatsappNumber`, `whatsappDisplay`, `instagramHandle`, `instagramUrl`, `email`, `hours`), and `footer.companyName`.
2. **`src/content/theme.config.ts`:** Adjust palette hex tokens and toggle `enableFloatingPetals`, `enableScrollProgress`, or `enableRibbonCurtain`.
3. **`src/content/categories.config.ts`:** Add, rename, or recolor categories (filter pills, badges, and mood cards update automatically).
4. **`src/content/occasions.config.ts`:** Rename the two toggle modes and the seasonal day strip items.
5. **`src/content/sections.config.ts`:** Swap hero headlines, marquee phrases, mood titles, and unwrap showcase copy.
6. **`src/content/social.config.ts`:** Replace visitor stats, live count baseline, and `giftId`-linked customer reviews.
7. **`src/content/catalog.seed.json` & `public/images/`:** Swap initial product records and studio photography.
8. **`admin-app/src/lib/admin-config.ts`:** Mirror updated category labels/colors and currency.

---

## 9. Environment Variables & Deployment (Local & Vercel)

### 9.1 Environment Variables

**Storefront (`.env.local` or Vercel Project 1):**
```env
ADMIN_API_SECRET=<long-random-secret-1>

# Required on Vercel (serverless filesystem is read-only).
# Added automatically when connecting Upstash Redis from Vercel Storage/Marketplace.
UPSTASH_REDIS_REST_URL=<upstash-rest-url>
UPSTASH_REDIS_REST_TOKEN=<upstash-rest-token>
# (Legacy Vercel KV names KV_REST_API_URL / KV_REST_API_TOKEN are also supported.)
```

**Admin App (`admin-app/.env.local` or Vercel Project 2):**
```env
STOREFRONT_API_URL=https://your-storefront.vercel.app
NEXT_PUBLIC_STOREFRONT_URL=https://your-storefront.vercel.app
ADMIN_API_SECRET=<same-long-random-secret-1>
ADMIN_EMAIL=your-email@domain.com
ADMIN_PASSWORD=<strong-password>
SESSION_SECRET=<long-random-secret-2>
```

### 9.2 Running Locally (Two Terminals)
```powershell
# Terminal 1 — Public Storefront (http://localhost:3000)
npm run dev

# Terminal 2 — Standalone Private Admin Studio (http://localhost:3001)
cd admin-app
npm run dev
```

### 9.3 Deploying Both Projects on Vercel (Single GitHub Repo)
1. Push the repository to GitHub (`.env.local` files are gitignored).
2. Storefront Vercel project uses **Root Directory = `./`** with `ADMIN_API_SECRET`.
3. Create a **second Vercel project** importing the same GitHub repo with **Root Directory = `admin-app`** and all 6 admin env vars above.
4. Optionally enable **Vercel Deployment Protection** on the admin project for an extra layer of access control.

---

## 10. Known Constraints & Roadmap

| Area | Current State | Production Recommendation |
| --- | --- | --- |
| **Catalog Persistence** | Built-in dual adapter in `src/lib/catalog-server.ts`: uses **Upstash Redis / Vercel KV REST** automatically when env vars are present, else local `catalog.seed.json` (returns clear `503` on Vercel if Redis isn't connected yet) | Connect free **Upstash Redis** in Vercel Storage → Main Storefront project and redeploy |
| **Image Uploads** | Base64 JPEG data URLs stored inline in JSON | Upload product photos to **Cloudinary**, **Supabase Storage**, or **Vercel Blob** and save CDN URLs |
| **Orders & Payments** | Showcase-to-social (`wa.me` & Instagram DM); website checkout marked **Coming Soon** | Add Razorpay / Stripe checkout + persistent orders table when ready |
| **Reviews & Analytics** | Seeded stats & reviews in `src/content/social.config.ts` | Back with a real database table + Vercel Analytics / GA4 |
| **Admin Credentials** | Single owner login via `ADMIN_EMAIL` / `ADMIN_PASSWORD` env vars | Upgrade to Supabase Auth / Clerk / Auth.js if multiple staff accounts are needed |
