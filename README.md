# NovaMed — Multi-page Clone (Next.js + TypeScript + Tailwind CSS)

A pixel-faithful recreation of [novamedco.com](https://novamedco.com), the
marketing site for **NovaMed Accident & Injury Medical Clinic** in Southfield,
Michigan. Built from the production HTML source and side-by-side screenshots
of every route at desktop / tablet / mobile / small-mobile breakpoints.

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript** (strict)
- **Tailwind CSS** for styling — no UI library, no CSS-in-JS
- Inline SVG icons (Font Awesome glyphs, path data lifted directly from the
  source Elementor markup)
- Google Maps embed for clinic location
- YouTube nocookie embed for the intro video
- Plain `<details>` for the FAQ accordion on service pages (no JS dep)

## Pages

| Route                                                      | Component(s)                                                        |
| ---------------------------------------------------------- | ------------------------------------------------------------------- |
| `/`                                                        | Header + Hero (autoplay video) + Mobile-only yellow strip + Who NovaMed Treats + Steps card + Services grid + Why Choose + Partners + Final CTA + Footer |
| `/about`                                                   | About hero · Your Next Step · Mission (image + text) · Focused Care (text + image) · Our Story · Providers card · Subsidiaries + Footer |
| `/contact`                                                 | Contact info (Address / Phone / Email) + Contact form + Subsidiaries + Footer |
| `/services`                                                | Services hero · Two CTAs · 6-card services grid · Evaluations (text + image) · Documentation (image + text) · Subsidiaries + Footer |
| `/services/car-accident-injuries`                          | `ServiceDetailLayout` with car-accident content                     |
| `/services/whiplash-after-a-crash`                         | `ServiceDetailLayout` with whiplash content                         |
| `/services/back-pain-after-an-accident`                    | `ServiceDetailLayout` with back-pain content                        |
| `/services/what-to-do-after-a-car-accident`                | `ServiceDetailLayout` with what-to-do content                       |
| `/services/michigan-no-fault-pip-medical-care`             | `ServiceDetailLayout` with PIP content                              |
| `/services/work-injury-treatment`                          | `ServiceDetailLayout` with work-injury content                      |

Every service-detail route shares one templated layout
(`components/ServiceDetailLayout.tsx`) driven by data in
`lib/serviceDetails.tsx`. Each entry contains the page's title, intro, badge
list, "Why Choose" features, "Here's What to Do" checklist, "Symptoms / Injuries
We Treat" list, FAQ accordion, three patient testimonials, and TOC sidebar
entries — all lifted verbatim from the live `/services/<slug>/` HTML.

## Design tokens

Extracted from `elementor-kit-12` on the live site:

| Token       | Value      | Role                                                       |
| ----------- | ---------- | ---------------------------------------------------------- |
| `primary`   | `#D1D03D`  | Buttons, CTAs, icon badges, hero accent, services cards    |
| `secondary` | `#B7C25B`  | Button hover, accent link                                  |
| `text`      | `#343434`  | All body and dark heading text                             |
| `panel`     | `#F1F1F1`  | "Who NovaMed Treats" cards                                 |
| `panelSoft` | `#FCFCFC`  | Footer background                                          |
| `border`    | `#EEEEEE`  | Copyright bar top border, form input borders               |
| Font        | Montserrat | Loaded from Google Fonts                                   |

## Project layout

```
novamed-clone/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx                            # /
│   ├── about/page.tsx                      # /about
│   ├── contact/page.tsx                    # /contact
│   └── services/
│       ├── page.tsx                        # /services
│       ├── car-accident-injuries/page.tsx
│       ├── whiplash-after-a-crash/page.tsx
│       ├── back-pain-after-an-accident/page.tsx
│       ├── what-to-do-after-a-car-accident/page.tsx
│       ├── michigan-no-fault-pip-medical-care/page.tsx
│       └── work-injury-treatment/page.tsx
├── components/
│   ├── ContactForm.tsx              (client)
│   ├── ContactInfoCard.tsx
│   ├── FinalCtaSection.tsx
│   ├── Footer.tsx
│   ├── Header.tsx                   (client)
│   ├── Hero.tsx
│   ├── Icon.tsx                     # All shared SVG icons (FA glyphs)
│   ├── PageShell.tsx                # Header + main + Footer wrapper for interior pages
│   ├── PartnersCarousel.tsx         (client)  # Side-scrolling subsidiaries strip
│   ├── ServiceDetailLayout.tsx                # Shared 6-page template
│   ├── ServicesGridSection.tsx                # 6 alternating yellow/black cards
│   ├── StartRecoveryForm.tsx        (client)  # Yellow form on each service-detail hero
│   ├── StepsSection.tsx                       # 3-step "what to do" card
│   ├── SubsidiariesSection.tsx                # Thin wrapper around PartnersCarousel
│   ├── WhoWeTreatSection.tsx                  # 6 icon-badge cards
│   └── WhyChooseSection.tsx                   # Bullet list + YouTube embed
├── lib/
│   ├── serviceDetails.tsx                     # Content for all six service-detail pages
│   └── site.ts                                # Contact info, nav, services link tables
├── public/
│   ├── images/
│   │   ├── logo.png, icon.png, Screenshot_12-1024x534.png
│   │   ├── Injury-evaluations-after-accidents.png, Pain-management-…, Orthopedic-…, Psychological-…, MRI-EMG-…
│   │   ├── about/                            # about-mission.webp, about-team.jpg
│   │   ├── partners/                         # corewell-health, greg-grant-sportsplex, ascension-…, k-heart-…
│   │   └── service-pages/                    # car-accident-hero, what-to-do-hero, services-evaluations, services-documentation
│   └── video/hero-bg.mp4
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

## Getting started

```bash
cd novamed-clone
npm install
npm run dev   # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

All 10 routes prerender as fully static (`○ Static` in `next build` output).

## Behavioural notes

- All CTA buttons that read "Book Appointment", "Get Injury Evaluation",
  "Book an Appointment", or "Schedule an Appointment" navigate to `/contact`.
- The "Call …" buttons use `tel:3133194284`. Direction buttons open the
  Google Maps share URL in a new tab.
- The Contact form and Start Your Recovery form are client-side stubs — no
  backend endpoint exists in the source cache. Both render a success state
  on submit so the UX feels complete.
- Three pages (whiplash / back-pain / work-injury / michigan-pip) don't
  reference a unique hero photo in the live HTML, so their "Here's What to
  Do" sections render without an image (matches the live behaviour).
- The bottom "Get Back To You – Faster" card's right column is intentionally
  empty — matches the live screenshot exactly (the referenced image returns
  404 from synergyhealth.org).
