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

Every service-detail route shares one templated layout
(`components/ServiceDetailLayout.tsx`) driven by data in
`lib/serviceDetails.tsx`. Each entry contains the page's title, intro, badge
list, "Why Choose" features, "What to Do" checklist, "Symptoms / Injuries We
Treat" list, FAQ accordion, three patient testimonials, and TOC sidebar entries.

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
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx                            # /
│   ├── about/page.tsx                      # /about
│   ├── contact/page.tsx                    # /contact
│   ├── services/page.tsx                   # /services
│   ├── car-accident-injuries/page.tsx
│   ├── whiplash-after-a-crash/page.tsx
│   ├── back-pain-after-an-accident/page.tsx
│   ├── what-to-do-after-a-car-accident/page.tsx
│   ├── michigan-no-fault-pip-medical-care/page.tsx
│   └── work-injury-treatment/page.tsx
├── components/
│   ├── ContactForm.tsx              (client)
│   ├── ContactInfoCard.tsx
│   ├── FinalCtaSection.tsx
│   ├── Footer.tsx
│   ├── Header.tsx                   (client)
│   ├── Hero.tsx
│   ├── Icon.tsx                                  # Shared SVG icons
│   ├── IntroLink.tsx                             # Brand-name highlight + services link
│   ├── PageShell.tsx                             # Header + main + Footer wrapper
│   ├── PartnersCarousel.tsx         (client)     # Looping subsidiaries strip
│   ├── ServiceDetailLayout.tsx                   # Shared service-detail template
│   ├── ServicesGridSection.tsx                   # Alternating service cards
│   ├── StartRecoveryForm.tsx        (client)     # Form on each service-detail hero
│   ├── StepsSection.tsx                          # "What to do" steps card
│   ├── SubsidiariesSection.tsx                   # Wrapper around PartnersCarousel
│   ├── WhoWeTreatSection.tsx                     # Icon-badge cards
│   └── WhyChooseSection.tsx                      # Bullet list + video embed
├── lib/
│   ├── serviceDetails.tsx                        # Content for all six service-detail pages
│   └── site.ts                                   # Contact info, nav, services link tables
├── public/
│   ├── images/
│   │   ├── logo.svg
│   │   ├── about/                                # about images
│   │   ├── partners/                             # subsidiary / affiliate logos
│   │   └── service-pages/                        # service-detail hero photos
│   └── video/hero-bg.mp4
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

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

All routes prerender as fully static (`○ Static` in `next build` output).

## Behavioural notes

- All CTA buttons ("Book Appointment", "Get Injury Evaluation",
  "Book an Appointment", "Schedule an Appointment") navigate to `/contact`.
- Phone buttons use a `tel:` link; email uses `mailto:`. Contact details live
  in `lib/site.ts` as a single source of truth.
- The Contact form and "Start Your Recovery" form are client-side stubs — they
  render a success state on submit so the UX feels complete (no backend).
- Internal navigation uses the Next.js `<Link>` component; `tel:`/`mailto:`
  protocol links and in-page `#anchor` links remain plain `<a>` tags.

