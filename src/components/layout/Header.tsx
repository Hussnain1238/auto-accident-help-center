"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import {
  ChevronDownIcon,
  CloseIcon,
  EnvelopeIcon,
  MenuIcon,
  PhoneIcon,
} from "../ui/Icon";
import { navLinks, serviceLinks, site } from "@/lib/site-config";

/**
 * Site header. On the homepage it sits on top of the dark hero video
 * (transparent background, white nav text). On interior pages it shows
 * over a white body, so the nav text needs a dark colour.
 *
 * Layout (desktop):
 *  ┌──────────────────────────────────────────────────────────────────────────┐
 *  │  [Logo]      ☎ +1 (734) 756-1060   ✉ jessie@…   [Book Appointment]       │
 *  │                          Home    About    Contact   Services ▾           │
 *  └──────────────────────────────────────────────────────────────────────────┘
 *
 * Mobile: logo left, hamburger right. Drawer drops down with the primary
 * yellow-green background and lists nav links, services, contact info.
 */
export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  // Homepage overlays the dark hero video; interior pages need dark nav text
  const isHome = pathname === "/";
  const navTextClass = isHome ? "text-white" : "text-text";
  const navHoverClass = isHome ? "hover:text-primary" : "hover:text-primary";

  const toggleMobile = useCallback(() => setMobileOpen((o) => !o), []);
  const toggleServices = useCallback(() => setServicesOpen((s) => !s), []);
  const toggleMobileServices = useCallback(() => setMobileServicesOpen((s) => !s), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <header
      className={[
        "absolute inset-x-0 top-0 z-50",
        isHome ? "" : "bg-white",
      ].join(" ")}
    >
      <div className="container-x flex flex-col gap-2 py-[30px] lg:flex-row lg:items-center lg:justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center self-start lg:self-center"
          aria-label="Auto Accident Help Center home"
        >
          <Image
            src="/images/logo.svg"
            alt="Auto Accident Help Center"
            width={620}
            height={155}
            priority
            className="h-12 w-auto sm:h-14"
          />
        </Link>

        {/* Right column: stacked top contact bar + main nav row */}
        <div className="hidden flex-1 flex-col items-end gap-5 lg:flex">
          {/* Top contact row */}
          <div className={["flex items-center gap-x-[20px] text-[14px]", navTextClass].join(" ")}>
            <div className="flex items-center gap-x-[15px]">
              <a
                href={site.phoneHref}
                className={["flex items-center gap-2 transition-colors", navHoverClass].join(" ")}
              >
                <PhoneIcon className="h-[13px] w-[13px] fill-primary" />
                <span>{site.phoneDisplay}</span>
              </a>
              <a
                href={site.emailHref}
                className={["flex items-center gap-2 transition-colors", navHoverClass].join(" ")}
              >
                <EnvelopeIcon className="h-[13px] w-[13px] fill-primary" />
                <span>{site.email}</span>
              </a>
            </div>
            <Link href={site.contactUrl} className="btn !py-4 !px-[22px] text-[15px]">
              Book Appointment
            </Link>
          </div>

          {/* Nav row */}
          <nav aria-label="Primary">
            <ul className={["flex items-center gap-x-[60px] text-[16px] font-medium", navTextClass].join(" ")}>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={["transition-colors", navHoverClass].join(" ")}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="group relative">
                <div className="flex items-center gap-1">
                  <Link
                    href="/services"
                    className={["transition-colors", navHoverClass].join(" ")}
                  >
                    Services
                  </Link>
                  <button
                    type="button"
                    className={["transition-colors", navHoverClass].join(" ")}
                    aria-haspopup="menu"
                    aria-label="Toggle services menu"
                    onClick={toggleServices}
                  >
                    <ChevronDownIcon className="h-3 w-3 fill-current" />
                  </button>
                </div>
                <ul
                  role="menu"
                  className={[
                    "absolute right-0 top-full z-50 w-[320px] overflow-hidden rounded-card bg-primary text-text shadow-lg",
                    "pointer-events-none opacity-0 transition-opacity",
                    "group-hover:pointer-events-auto group-hover:opacity-100",
                    servicesOpen ? "!pointer-events-auto !opacity-100" : "",
                  ].join(" ")}
                >
                  {serviceLinks.map((s) => (
                    <li key={s.href} role="none">
                      <Link
                        href={s.href}
                        role="menuitem"
                        className={[
                          "block px-5 py-3 text-sm font-medium transition-colors hover:bg-[#2d2f36] hover:text-white",
                          pathname === s.href ? "bg-[#2d2f36] text-white" : "",
                        ].join(" ")}
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </nav>
        </div>

        {/* Mobile burger */}
        <button
          type="button"
          className={[
            "absolute right-4 top-5 inline-flex h-10 w-10 items-center justify-center rounded lg:hidden",
            navTextClass,
          ].join(" ")}
          onClick={toggleMobile}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <CloseIcon className="h-6 w-6 fill-current" />
          ) : (
            <MenuIcon className="h-6 w-6 fill-current" />
          )}
        </button>
      </div>

      {/* Mobile dropdown drawer */}
      {mobileOpen && (
        <div id="mobile-menu" className="lg:hidden">
          <div className="bg-text/95">
            {/* current page indicator row */}
            {navLinks.map((l) => {
              const active = pathname === l.href;
              if (!active) return null;
              return (
                <Link
                  key={`active-${l.href}`}
                  href={l.href}
                  className="block bg-[#2d2f36] px-6 py-4 text-white"
                  onClick={closeMobile}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>
          <div className="bg-primary text-white">
            {navLinks
              .filter((l) => pathname !== l.href)
              .map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block px-6 py-4 transition-colors hover:bg-secondary"
                  onClick={closeMobile}
                >
                  {l.label}
                </Link>
              ))}
            <div className="flex w-full items-stretch">
              <Link
                href="/services"
                className="flex-1 px-6 py-4 transition-colors hover:bg-secondary"
                onClick={closeMobile}
              >
                Services
              </Link>
              <button
                type="button"
                className="px-6 py-4 transition-colors hover:bg-secondary"
                onClick={toggleMobileServices}
                aria-expanded={mobileServicesOpen}
                aria-label="Toggle services menu"
              >
                <ChevronDownIcon
                  className={`h-3 w-3 fill-current transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                />
              </button>
            </div>
            {mobileServicesOpen && (
              <ul className="bg-secondary">
                {serviceLinks.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className="block px-10 py-3 text-sm hover:bg-primary"
                      onClick={closeMobile}
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
