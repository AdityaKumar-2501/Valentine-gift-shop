# Petal & Parcel — Modular Content-Driven Catalog

A luxury editorial Valentine gift catalog built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. Designed so the codebase stays completely unchanged when you launch a new brand, holiday, or product line — simply swap the files inside `src/content/`.

## Architecture

```
src/
├── content/                  # Single source of truth (swap to rebrand!)
│   ├── site.config.ts        # Brand name, nav, currency, announcement, admin & footer copy
│   ├── theme.config.ts       # Color palette, radii & motion feature toggles
│   ├── sections.config.ts    # Storefront headlines, marquee, mood & unwrap showcase copy
│   ├── categories.config.ts  # Categories, pill tints & mood cards
│   └── catalog.seed.json     # Seed product catalog (editable via JSON or Admin UI)
├── types/                    # Shared TypeScript interfaces
├── lib/                      # Formatting, local storage, motion presets & image compression
├── context/                  # Reactive Catalog (CRUD + Parcel bag) & Admin Auth providers
├── components/
│   ├── ui/                   # BrandMark, Button, CategoryBadge, Modal, Toast
│   ├── motion/               # FloatingPetals, ScrollProgress, RevealText, ParallaxFrame, RibbonCurtain, MarqueeBand
│   ├── layout/               # AnnouncementBar, Navbar, Footer
│   ├── storefront/           # HeroSection, MoodStrip, UnwrapShowcase, GiftCard, CatalogSection, GiftDetailModal, ParcelDrawer
│   └── admin/                # AdminLogin, AdminDashboard, GiftTable, GiftFormModal
└── app/                      # Next.js App Router pages (/, /gifts/[slug], /admin)
```

## Rebranding in Minutes

1. **Brand & Locale**: Update `src/content/site.config.ts` (name, SEO, currency e.g. `USD` → `INR`, countdown date, copy).
2. **Colors & Motion**: Adjust `src/content/theme.config.ts` to change the entire palette or toggle floating petals / scroll bar / ribbon curtain.
3. **Categories**: Edit `src/content/categories.config.ts` — filter pills, mood cards, badges, and the Admin dropdown update automatically.
4. **Products**: Replace `src/content/catalog.seed.json` and drop images into `public/images/`, or manage items live at `/admin`.

## Development

```bash
npm install
npm run dev
```

Visit:
- Storefront: `http://localhost:3000`
- Admin workspace: `http://localhost:3000/admin` (preview mode — enter any email & password to explore)
