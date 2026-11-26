# Royal Oak Spa Thane (`royaloakspathane.com`)

Production web application for **Royal Oak Spa Thane**, located at Shop No. 1, Pride Park Commercial Complex, Near Church, Beside R Mall, Dhokali, Manpada, Thane West, Thane, Maharashtra 400607.

## Core Architecture

- **Framework**: React 19 + React Router (`BrowserRouter`) + Vite 8 + Tailwind CSS v4 + Express (`server.ts`)
- **Design Tokens**: Strictly three brand colors — Luxury Dark (`#17120E`), Royal Gold (`#B58B46`), Warm Ivory (`#F7F3EC`), supporting Light / Dark / System modes persisted in `localStorage`.
- **Service Catalogue**: All 24 approved treatments in `src/data/servicesPart1.ts` and `src/data/servicesPart2.ts`, each rendered on its own SEO route (`/services/:slug`), with zero online pricing and clear availability status.
- **Locations & Branch Directory**: Flagship verified Pride Park outlet (`/branches/pride-park-thane-west`) and 22 Thane corridor guides (`/locations/:slug`) clearly distinguishing the physical branch from nearby service areas.
- **Technical SEO**: Dynamic per-route title/description/OpenGraph/Twitter tags, absolute canonical URLs pointing to `https://royaloakspathane.com`, JSON-LD Schema (`DaySpa`, `BreadcrumbList`, `Service`, `Article`, `FAQPage`), `/sitemap.xml`, `/robots.txt`, `/sitemap` (HTML), and `/seo-strategy` (Competitor Audit, Keyword Map, and `.in`/`.co.in` → `.com` 301 migration plan).
- **Booking API**: Express endpoint `POST /api/booking` validating guest booking requests and returning a booking reference ID with WhatsApp confirmation summary handoff.

## Scripts

```bash
npm install
npm run dev      # Starts Express + Vite dev server on port 3000
npm run lint     # Runs TypeScript verification (tsc --noEmit)
npm run build    # Builds production bundle into dist/
npm run start    # Serves production dist/ via Express on port 3000
```

## Pending Business Verification Fields

- Exact Pride Park visitor parking allocation (`src/data/businessInfo.ts`)
- Final treatment-by-treatment session durations (`src/data/servicesPart1.ts`, `servicesPart2.ts`)
- Google Business Profile verified guest testimonials (`src/pages/HomePage.tsx`)
- Additional researched treatments (Hot Stone, Sports Massage, Shoulder & Neck, Moroccan Hammam, Body Polish — stored in draft queue in `src/data/services.ts`)
