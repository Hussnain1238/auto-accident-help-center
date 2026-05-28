"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowRightIcon,
  CheckmarkIcon,
  EnvelopeIcon,
  LocationArrowIcon,
  PhoneIcon,
} from "../ui/Icon";
import PageShell from "../layout/PageShell";
import StartRecoveryForm from "../forms/StartRecoveryForm";
import SubsidiariesSection from "./SubsidiariesSection";
import { site } from "@/lib/site-config";
import type { ServiceDetail } from "@/data/service-details";

function AccordionItem({ question, answer, defaultOpen }: { question: string; answer: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  const bodyRef = useRef<HTMLDivElement>(null);

  return (
    <div className="rounded-card border border-border bg-white shadow-cta overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full cursor-pointer px-5 py-4 text-left"
        aria-expanded={open}
      >
        <span className="flex items-center gap-3 text-[15px] text-text">
          <span className="text-primary font-bold text-[18px] w-4 shrink-0 transition-transform duration-300" style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}>
            +
          </span>
          <span>{question}</span>
        </span>
      </button>
      <div
        ref={bodyRef}
        style={{
          maxHeight: open ? (bodyRef.current ? bodyRef.current.scrollHeight + "px" : "500px") : "0px",
          transition: "max-height 0.35s ease",
          overflow: "hidden",
        }}
      >
        <div className="px-5 pb-4 text-[14px] leading-relaxed text-text/90">
          {answer}
        </div>
      </div>
    </div>
  );
}

export default function ServiceDetailLayout({ d }: { d: ServiceDetail }) {
  return (
    <PageShell>
      <div className="container-x py-6 lg:py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
          {/* Sidebar (TOC) */}
          <aside className="hidden lg:block">
            <h5 className="text-[16px] font-bold text-text">On This Page</h5>
            <ul className="mt-5 space-y-5 text-[14px]">
              {d.toc.map((t) => (
                <li key={t.href}>
                  <a href={t.href} className="text-text">
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          {/* Main column */}
          <div>
            {/* Hero strip — full green-card background matching live site */}
            <section className="rounded-card bg-primary p-6 md:p-8">
              <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.25fr_1fr]">
                <div>
                  <h1
                    className="font-bold text-white"
                    style={{ fontSize: "clamp(26px, 3.2vw, 34px)", lineHeight: 1.2 }}
                  >
                    {d.title}
                  </h1>
                  <p className="mt-5 text-[15px] leading-relaxed text-white/90">{d.intro}</p>
                  <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 text-[14px] text-white">
                    {d.badges.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-white">
                          <CheckmarkIcon className="h-2.5 w-2.5 fill-primary" />
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* White form card (client component) */}
                <StartRecoveryForm />
              </div>
            </section>

            {/* Why Choose */}
            <section id="why" className="mt-12 scroll-mt-32">
              <h2 className="text-center font-bold text-text" style={{ fontSize: "clamp(22px, 2.5vw, 26px)" }}>
                {d.whyHeading}
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                {d.features.map((f) => (
                  <div key={f.title} className="rounded-card bg-panel p-5 text-center">
                    <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                      <CheckmarkIcon className="h-4 w-4 fill-white" />
                    </div>
                    <h4 className="mt-4 text-[16px] font-semibold text-text">{f.title}</h4>
                    <p className="mt-2 text-[13px] leading-relaxed text-text">{f.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* What to Do */}
            <section id="what-to-do" className="mt-12 scroll-mt-32 rounded-card border border-border bg-white p-6 shadow-cta md:p-8">
              <h2 className="text-center font-bold text-text" style={{ fontSize: "clamp(22px, 2.5vw, 26px)" }}>
                {d.whatToDoHeading}
              </h2>
              {d.heroPhoto && (
                <div className="mt-6 overflow-hidden rounded-card">
                  <Image
                    src={d.heroPhoto}
                    alt={d.whatToDoHeading}
                    width={1024}
                    height={683}
                    className="h-auto w-full object-cover"
                  />
                </div>
              )}
              <ol className="mt-6 list-decimal space-y-2 pl-5 text-[14px] text-text">
                {d.whatToDo.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
              {d.whatToDoTrailing && (
                <p className="mt-5 text-[14px] leading-relaxed text-text/80">
                  {d.whatToDoTrailing}
                </p>
              )}
            </section>

            {/* Symptoms */}
            <section id="symptoms" className="mt-12 scroll-mt-32">
              <h2 className="font-bold text-text" style={{ fontSize: "clamp(22px, 2.5vw, 26px)" }}>
                {d.symptomsHeading}
              </h2>
              <p className="mt-3 text-[14px] text-text/80">{d.symptomsIntro}</p>
              <div className="mt-5 grid grid-cols-1 gap-x-12 gap-y-2 text-[14px] text-text sm:grid-cols-2">
                {d.symptoms.map((s) => (
                  <div key={s} className="flex items-start gap-2">
                    <span className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white border border-primary">
                      <CheckmarkIcon className="h-2.5 w-2.5 fill-primary" />
                    </span>
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Accordion */}
            <section id="pip" className="mt-12 scroll-mt-32">
              {d.accordionHeading && (
                <h2 className="font-bold text-text mb-4" style={{ fontSize: "clamp(22px, 2.5vw, 26px)" }}>
                  {d.accordionHeading}
                </h2>
              )}
            <div className="space-y-3">
              {d.accordion.map((a, i) => (
                <AccordionItem
                  key={a.question}
                  question={a.question}
                  answer={a.answer}
                  defaultOpen={i === 0}
                />
              ))}
            </div>
            </section>

            {/* Disclaimer paragraph below the accordion */}
            <p className="mt-6 text-[13px] leading-relaxed text-text/70">
              {d.disclaimer}
            </p>

            {/* Patient Stories */}
            <section id="stories" className="mt-14 scroll-mt-32">
              <h2 className="text-center font-bold text-text" style={{ fontSize: "clamp(22px, 2.5vw, 26px)" }}>
                Patient Stories
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                {d.testimonials.map((t) => (
                  <figure key={t.name} className="rounded-card border border-border bg-white p-5 shadow-cta">
                    <figcaption className="text-[14px] font-semibold text-text">
                      {t.name}
                      <span className="block text-[12px] font-normal text-text/60">{t.title}</span>
                    </figcaption>
                    <blockquote className="mt-3 text-[14px] leading-relaxed text-text/80">
                      {t.text}
                    </blockquote>
                  </figure>
                ))}
              </div>
            </section>

            {/* Locations */}
            <section
              id="locations"
              className="mt-14 scroll-mt-32 rounded-card border border-border bg-white p-6 shadow-cta md:p-8"
            >
              <h2 className="text-center font-bold text-text" style={{ fontSize: "clamp(22px, 2.5vw, 26px)" }}>
                Our Clinic Locations
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-3 text-[14px] text-text">
                  <p className="flex items-start gap-3">
                    <LocationArrowIcon className="mt-1 h-4 w-4 shrink-0 fill-primary" />
                    {site.addressLong}
                  </p>
                  <p className="flex items-center gap-3">
                    <PhoneIcon className="h-4 w-4 shrink-0 fill-primary" />
                    <a href={site.phoneHref} className="hover:text-primary">
                      Phone: {site.phoneDisplay}
                    </a>
                  </p>
                  <p className="flex items-center gap-3">
                    <EnvelopeIcon className="h-4 w-4 shrink-0 fill-primary" />
                    <a href={site.emailHref} className="hover:text-primary">
                      {site.email}
                    </a>
                  </p>
                  <Link href={site.contactUrl} className="btn mt-4 inline-flex">
                    Schedule an Appointment
                    <ArrowRightIcon className="h-4 w-4 fill-white" />
                  </Link>
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-card">
                  <iframe
                    title="Auto Accident Help Center clinic location"
                    src="https://www.google.com/maps?q=27211+Lahser+Rd,+Southfield,+MI+48034&output=embed"
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <SubsidiariesSection />
    </PageShell>
  );
}
