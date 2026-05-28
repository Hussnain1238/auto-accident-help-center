import Image from "next/image";
import Link from "next/link";
import {
  EnvelopeIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  LocationArrowIcon,
  PhoneIcon,
} from "../ui/Icon";
import { navLinks, serviceLinks, site } from "@/lib/site-config";

/**
 * Footer: light off-white background, 4 columns on desktop:
 *  [Logo + social] [Quick Links] [Services] [Stay in touch]
 *
 * Each contact line in "Stay in touch" leads with a small yellow icon
 * (matches the live screenshot — yellow icons on the left of each row).
 *
 * Quick Links order is Home / About / Services / Contact (NOT alphabetical
 * — matches the source markup order).
 *
 * Services list is sorted alphabetically (matches the live footer's order).
 */
export default function Footer() {
  const servicesAlpha = [...serviceLinks].sort((a, b) =>
    a.label.localeCompare(b.label)
  );
  const quickLinksOrdered = [
    { label: "Home",     href: "/" },
    { label: "About",    href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact",  href: "/contact" },
  ];

  return (
    <footer className="bg-panelSoft text-text">
      <div className="container-x pt-[70px] pb-[60px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo + socials */}
          <div className="flex flex-col items-start gap-5">
            <Link href="/" aria-label="Auto Accident Help Center home">
              <Image
                src="/images/logo.svg"
                alt="Auto Accident Help Center"
                width={620}
                height={155}
                className="h-12 w-auto"
              />
            </Link>
            <div className="flex items-center gap-3">
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-secondary"
              >
                <FacebookIcon className="h-3.5 w-3.5 fill-current" />
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-secondary"
              >
                <LinkedinIcon className="h-3.5 w-3.5 fill-current" />
              </a>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-secondary"
              >
                <InstagramIcon className="h-3.5 w-3.5 fill-current" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h5 className="text-[18px] font-semibold text-text">Quick Links</h5>
            <ul className="mt-4 space-y-2 text-[14px]">
              {quickLinksOrdered.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-text/80 transition-colors hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h5 className="text-[18px] font-semibold text-text">Services</h5>
            <ul className="mt-4 space-y-2 text-[14px]">
              {servicesAlpha.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="text-text/80 transition-colors hover:text-primary">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Stay in touch */}
          <div>
            <h5 className="text-[18px] font-semibold text-text">Stay in touch</h5>
            <ul className="mt-4 space-y-3 text-[14px] text-text">
              <li>
                <a href={site.phoneHref} className="flex items-start gap-3 hover:text-primary">
                  <PhoneIcon className="mt-1 h-[14px] w-[14px] shrink-0 fill-primary" />
                  <span>{site.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="flex items-start gap-3 hover:text-primary">
                  <EnvelopeIcon className="mt-1 h-[14px] w-[14px] shrink-0 fill-primary" />
                  <span>{site.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <LocationArrowIcon className="mt-1 h-[14px] w-[14px] shrink-0 fill-primary" />
                <span>{site.address}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border bg-panelSoft">
        <div className="container-x py-5 text-center text-[13px] text-text">
          © 2026, All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
