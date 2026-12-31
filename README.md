# Ed The Plumber LLC — Monmouth County, NJ Website (Next.js App Router)

Full-stack **SEO, AIO, AEO, GEO & Paid-Traffic CRO** website for **Ed The Plumber LLC** (NJ Master Plumber License `#1364700`), serving all **37 Monmouth County, New Jersey** municipalities.

## Architecture Overview
- **Framework:** Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **Core Pages (`src/app/(marketing)/`):**
  - `/` — Monmouth County Master Plumber homepage (5-Second Grunt Test hero, 2-step micro-commitment quote form, trust strip, answer-first AEO block, 3-step plan, 13-service hub grid, 15% OFF coupon banner, zero-LCP video facade, verified customer reviews, Monmouth County towns, FAQs)
  - `/about/` — E-E-A-T founder story, NJ License `#1364700`, bilingual & 16+ yrs credentials, portfolio gallery
  - `/contact/` — 24-hour emergency call notice, 2-step quote form, Monmouth County credentials & reviews
- **Service Hub & 13 Verified Spokes (`/services/` & `/services/[slug]/`):**
  Covers 100% of the 14 existing services verified on `edtheplumberllc.com`: 24-Hour Emergency Plumbing, Drain Cleaning, Water Heaters, Water Main Repairs, Underground Sewer Install/Repair, Boilers & Maintenance Packages, Leak Repair, Gas Line Repairs, Fixture Installation & Repair, Shower & Tub Installation, Dishwasher & Washer/Dryer Hookups, Outside Sprinkler Systems, and New Construction & Remodel Plumbing.
- **Monmouth County Location Hub & 21 Hyper-Local Spokes (`/service-areas/`):**
  - `/service-areas/monmouth-county-nj/` — Regional county hub
  - **16 Tier-1 Dedicated Town Pages:** Middletown, Howell, Marlboro, Manalapan, Freehold, Long Branch, Neptune, Ocean Township, Wall Township, Hazlet, Aberdeen, Tinton Falls, Holmdel, Asbury Park, Eatontown, Red Bank
  - **5 Tier-2 Regional Monmouth County Hubs (covering all 21 Tier-2 municipalities):** Two Rivers Peninsula, Southern Monmouth Shore, Bayshore & Highlands, Western Monmouth Estates, West Long Branch
- **Isolated Paid-Traffic Landing Pages (`src/app/(lp)/lp/[slug]/`):**
  6 `noindex, nofollow` 1:1 Attention Ratio PPC funnels with whitelisted `?city=&service=` Dynamic Message Match, zero top/footer nav leaks, 90-day Click ID/UTM capture, SHA-256 Enhanced Conversions, Meta Pixel + `/api/meta-capi` deduplication, Microsoft UET, DNI-ready `<TrackedPhone />`, and CRM webhook routing via `/api/leads`.

## Automation Scripts & Pipelines
- `npm run optimize:images` — Runs `scripts/optimize-images.ts` (`sharp` + `piexifjs`) to output:
  - `public/images/web/` — responsive `400w`, `800w`, `1200w` `.webp` & `.avif` assets
  - `public/images/exif-originals/` — GPS/EXIF/IPTC-tagged JPEGs for Google Business Profile & local citations
- `npm run generate:llms` — Compiles `public/llms.txt` (39 canonical Markdown links) and `public/llms-full.txt` (full ingestion text)
- `npm run generate:video-sitemap` — Outputs `public/video-sitemap.xml`
- `npm run validate:schema` — Audits every built page's JSON-LD `@graph`, `/lp/*` `noindex` enforcement, `llms.txt`/`llms-full.txt`, `video-sitemap.xml`, and embedded EXIF GPS/Copyright tags
- `npm run qa` — Runs `tsc --noEmit`, `next lint`, full production `next build`, and automated schema/media QA

## Quick Start
```powershell
npm install
npm run optimize:images
npm run qa
npm run start
```
Copy `.env.example` to `.env.local` to wire your CRM webhook (`CRM_WEBHOOK_URL`), GTM/GA4, Google Ads Enhanced Conversions, Meta Pixel/CAPI, and Microsoft UET IDs.
