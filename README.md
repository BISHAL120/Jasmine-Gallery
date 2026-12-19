# Jasmine Gallery — Clothing Business Website

Repository: https://github.com/BISHAL120/Jasmine-Gallery (public)

E-commerce website for Jasmine Gallery, a clothing business in Bangladesh (three-piece, dresses,
men's, accessories) with Cash on Delivery checkout. Layout follows the Shopify
demo themes the owner selected (Emoll / Apario / Coutq — Apario cream/brown
rounded skin).

## Stack

- **Next.js** (App Router, TypeScript) — frontend + API routes in one project
- **Prisma ORM** + **MongoDB Atlas** — products, categories, orders, customers
- **Tailwind CSS** — styling
- **Google Drive** — all image/video assets, referenced by Drive file ID
- **Vercel** (recommended hosting) — auto-deploys when `main` updates

## Local setup

```bash
npm install
cp .env.example .env        # then fill in DATABASE_URL (see Atlas below)
npx prisma generate
npx prisma db push          # sync schema to Atlas (no SQL migrations with MongoDB)
npm run db:seed             # sample catalogue (replace with real products)
npm run dev                 # http://localhost:3000
```

Without `DATABASE_URL`, the site still renders using the sample catalogue in
`lib/seed-data.ts`; the orders API returns a clear "not connected" error
instead of fake-saving orders.

## MongoDB Atlas setup

1. Create a free cluster at https://cloud.mongodb.com
2. **Database Access** → add a database user (username + strong password),
   role `readWrite` on this database only.
3. **Network Access** → allow your IP for local dev; for Vercel hosting,
   allow `0.0.0.0/0` (Vercel IPs are dynamic) — the DB user password is the guard.
4. **Connect → Drivers** → copy the connection string and put it in `.env`
   locally and in the hosting provider's environment variables.
   **Never commit `.env` or the connection string — this repo is public.**

## Google Drive assets

- Suggested folders: `Clothing Website / Products / <product-slug> /`,
  `Clothing Website / Hero /`, `Clothing Website / Videos /`
- Share every file/folder as **"Anyone with the link"** or visitors see broken images.
- Store the file ID (the part after `/d/` in the share link) in the product's
  `imageDriveIds` / `videoDriveId`. `lib/drive.ts` converts IDs to display URLs.
- Drive is storage, not a CDN: check each asset actually displays on the
  storefront, especially videos.

## Deployment (Vercel)

1. Import this GitHub repo in Vercel.
2. Set env vars: `DATABASE_URL`, `NEXT_PUBLIC_SITE_NAME`, `NEXT_PUBLIC_WHATSAPP_NUMBER`.
3. Deploy. Every merge to `main` redeploys automatically.

## Branch / PR workflow

- The GitHub repo starts **empty** (no commits, no `main` branch yet). Before
  the first pull request, a `main` branch must exist: the owner initializes
  `main` with a README on GitHub, or approves an initial commit. Then the
  `Muse` branch is created from `main`.
- Muse works on branch **`Muse`** and opens a pull request `Muse → main`
  for every change.
- The owner reviews and merges to `main` manually. Nothing is pushed to
  `main` directly.
- After a merge, the `Muse` branch is synced from the updated `main`
  before the next change.

## Placeholders to replace

Sample products/prices (`lib/seed-data.ts`), placeholder
images (`public/placeholders/`), WhatsApp number, and Drive file IDs
(`REPLACE_*`) are placeholders for the owner's real details.
(Brand name Jasmine Gallery is final.)
# Jasmine-Gallery
