# Auto Accident Help Center (Next.js + TypeScript + Tailwind CSS)

Marketing website for **Auto Accident Help Center**, an accident and injury
medical clinic in Southfield, Michigan. The site provides information about
same-day medical evaluations and treatment coordination for car accidents,
work injuries, and Michigan No-Fault (PIP) cases.

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript** (strict)
- **Tailwind CSS** for styling — no UI library, no CSS-in-JS
- Inline SVG icons
- Google Maps embed for the clinic location
- Plain `<details>` for the FAQ accordion on service pages (no JS dependency)

## Pages

| Route                                  | Description                                                                 |
| -------------------------------------- | --------------------------------------------------------------------------- |
| `/`                                    | Home: Hero (autoplay video) · Who We Treat · Steps · Services grid · Why Choose · Partners · Final CTA |
| `/about`                               | About hero · Your Next Step · Mission · Focused Care · Our Story · Subsidiaries |
| `/contact`                             | Contact info (Address / Phone / Email) + contact form + Subsidiaries        |
| `/services`                            | Services hero · two CTAs · 6-card services grid · Evaluations · Documentation |
| `/car-accident-injuries`               | Service detail — car accident injuries                                      |
| `/whiplash-after-a-crash`              | Service detail — whiplash                                                    |
| `/back-pain-after-an-accident`         | Service detail — back pain                                                   |
| `/what-to-do-after-a-car-accident`     | Service detail — what to do after a crash                                   |
| `/michigan-no-fault-pip-medical-care`  | Service detail — Michigan No-Fault (PIP)                                     |
| `/work-injury-treatment`               | Service detail — work injuries                                              |

All six service-detail routes are served by a single dynamic route
(`src/app/(services)/[slug]/page.tsx`) driven by data in
`src/data/service-details.tsx`. Each entry contains the page's title, intro,
badge list, "Why Choose" features, "What to Do" checklist, "Symptoms / Injuries
We Treat" list, FAQ accordion, three patient testimonials, and TOC sidebar
entries. The shared layout component is `ServiceDetailLayout` under
`src/components/sections/`.

## SEO

- `app/sitemap.ts` — auto-generated `sitemap.xml` listing every route
- `app/robots.ts` — `robots.txt` pointing crawlers to the sitemap
- `app/manifest.ts` — PWA `manifest.webmanifest`
- `app/icon.svg` — favicon (the shield icon extracted from the logo)
- `components/ui/StructuredData.tsx` — JSON-LD `MedicalClinic` schema injected
  site-wide via the root layout
- Per-page `metadata` exports on every route (title template, description,
  canonical URL)

## Design tokens

| Token       | Value      | Role                                                       |
| ----------- | ---------- | ---------------------------------------------------------- |
| `primary`   | `#D1D03D`  | Buttons, CTAs, icon badges, hero accent, services cards    |
| `secondary` | `#B7C25B`  | Button hover, accent link                                  |
| `text`      | `#343434`  | All body and dark heading text                             |
| `panel`     | `#F1F1F1`  | "Who We Treat" cards                                       |
| `panelSoft` | `#FCFCFC`  | Footer background                                          |
| `border`    | `#EEEEEE`  | Copyright bar top border, form input borders               |
| Font        | Montserrat | Loaded from Google Fonts                                   |

## Project layout

```
auto-accident-help-center/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx                        # / (thin: imports HomePage)
│   │   ├── not-found.tsx                   # branded 404 page
│   │   ├── error.tsx                       # error boundary (client)
│   │   ├── globals.css
│   │   ├── icon.svg                        # favicon (shield from logo)
│   │   ├── manifest.ts                     # PWA manifest
│   │   ├── robots.ts                       # robots.txt
│   │   ├── sitemap.ts                      # sitemap.xml
│   │   │
│   │   ├── _pages/                         # Page components (centralized)
│   │   │   ├── HomePage.tsx
│   │   │   ├── AboutPage.tsx
│   │   │   ├── ContactPage.tsx
│   │   │   └── ServicesPage.tsx
│   │   │
│   │   ├── about/page.tsx                  # /about       (thin)
│   │   ├── contact/page.tsx                # /contact     (thin)
│   │   ├── services/page.tsx               # /services    (thin)
│   │   │
│   │   └── (services)/                     # route group (no URL impact)
│   │       └── [slug]/
│   │           └── page.tsx                # dynamic route — all 6 service-detail pages
│   │
│   ├── components/
│   │   ├── layout/                         # site chrome
│   │   │   ├── Header.tsx                  (client)
│   │   │   ├── Footer.tsx
│   │   │   └── PageShell.tsx
│   │   ├── sections/                       # marketing page sections
│   │   │   ├── Hero.tsx
│   │   │   ├── WhoWeTreatSection.tsx
│   │   │   ├── StepsSection.tsx
│   │   │   ├── ServicesGridSection.tsx
│   │   │   ├── WhyChooseSection.tsx
│   │   │   ├── FinalCtaSection.tsx
│   │   │   ├── PartnersCarousel.tsx        (client)
│   │   │   ├── SubsidiariesSection.tsx
│   │   │   └── ServiceDetailLayout.tsx     # shared service-detail template
│   │   ├── forms/                          # client form components
│   │   │   ├── ContactForm.tsx             (client)
│   │   │   └── StartRecoveryForm.tsx       (client)
│   │   └── ui/                             # reusable primitives
│   │       ├── Icon.tsx                    # shared SVG icons
│   │       ├── IntroLink.tsx               # brand highlight + services link
│   │       ├── ContactInfoCard.tsx
│   │       └── StructuredData.tsx          # JSON-LD MedicalClinic schema
│   │
│   ├── lib/
│   │   ├── site-config.ts                  # contact info, nav, service link tables
│   │   └── seo.ts                          # placeholder for SEO helpers
│   │
│   └── data/
│       └── service-details.tsx             # content for all 6 service-detail pages
│
├── public/
│   ├── images/
│   │   ├── logo.svg
│   │   ├── hero-poster.jpg                 # first frame of hero video
│   │   ├── about/                          # about-page images
│   │   ├── partners/                       # subsidiary / affiliate logos
│   │   └── service-pages/                  # service-detail hero photos + services images
│   └── video/hero-bg.mp4
│
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

### Structure conventions

- **`src/`** wraps all source code — keeps config files at the repo root
- **`@/*`** path alias points to `src/*` (see `tsconfig.json`)
- **Thin route files** — every `page.tsx` under `app/` just exports `metadata`
  and renders a page component from `app/_pages/` (or the dynamic `[slug]`
  route)
- **`_pages/`** uses the underscore-prefix convention so Next.js opts the
  folder out of routing
- **`(services)/`** is a route group — parentheses keep the segment from
  appearing in URLs; used to organize service-detail pages without nesting
- **`components/`** is grouped by role: `layout/`, `sections/`, `forms/`, `ui/`
- **`lib/`** holds non-JSX utilities and config; **`data/`** holds content
  data (`.tsx` because it embeds React nodes for inline links)

## Getting started

```bash
cd auto-accident-help-center
npm install
npm run dev   # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

The home, about, contact, services, and the 6 service-detail routes all
prerender as static (`○ Static` / `●  SSG` in `next build` output), along
with `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, and `icon.svg`.

## Behavioural notes

- All CTA buttons ("Book Appointment", "Get Injury Evaluation",
  "Book an Appointment", "Schedule an Appointment") navigate to `/contact`.
- Phone buttons use a `tel:` link; email uses `mailto:`. Contact details live
  in `src/lib/site-config.ts` as a single source of truth.
- The Contact form and "Start Your Recovery" form are client-side stubs — they
  render a success state on submit so the UX feels complete (no backend).
- Internal navigation uses the Next.js `<Link>` component; `tel:`/`mailto:`
  protocol links and in-page `#anchor` links remain plain `<a>` tags.
- The header "Services" link navigates to `/services`; hovering (desktop) or
  tapping the chevron (mobile) opens the dropdown of individual service pages.

