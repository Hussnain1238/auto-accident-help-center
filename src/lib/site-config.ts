/**
 * Single source of truth for contact + nav data so every component
 * (header, hero, why-choose CTA, footer) stays in sync.
 */
export const site = {
  name: "Auto Accident Help Center",
  /** Public production origin — used for canonical URLs, sitemap, and JSON-LD. */
  url: "https://autoaccidenthelpcenter.com",
  phoneDisplay: "+1 (734) 756-1060",
  phoneHref: "tel:+17347561060",
  /** Source uses a different tel: target for the mobile-only "Call Us" button. */
  mobileCallHref: "tel:+17347561060",
  email: "jessie@brightwaycare.com",
  emailHref: "mailto:jessie@brightwaycare.com",
  address: "27211 Lahser Rd # 200, Southfield, MI 48034",
  addressLong: "27211 Lahser Road, Suite 200, Southfield, MI 48031",
  directionsUrl: "https://share.google/TD03NMkqPRJF1XcRu",
  contactUrl: "/contact",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61588062593561",
    linkedin: "https://www.linkedin.com/in/nova-med-907b953b2/",
    instagram: "https://www.instagram.com/nov.amed/",
  },
} as const;

/** Top-level pages in source nav order (Home / About / Contact / Services) */
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

/** Service detail pages */
export const serviceLinks = [
  { label: "Car Accident Injuries", href: "/car-accident-injuries" },
  { label: "Whiplash After a Crash", href: "/whiplash-after-a-crash" },
  { label: "Back Pain After an Accident", href: "/back-pain-after-an-accident" },
  { label: "What To Do After a Car Accident", href: "/what-to-do-after-a-car-accident" },
  { label: "Michigan No-Fault / PIP Medical Care", href: "/michigan-no-fault-pip-medical-care" },
  { label: "Work Injury Treatment", href: "/work-injury-treatment" },
] as const;
