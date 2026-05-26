import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icon";
import PageShell from "@/components/PageShell";
import SubsidiariesSection from "@/components/SubsidiariesSection";
import { site } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "About Auto Accident Help Center Injury Clinic" },
  description:
    "Auto Accident Help Center is an accident and injury medical clinic based in Southfield, Michigan. We focus on car accidents, work injuries, slip & falls, and personal injury cases.",
  alternates: { canonical: "/about" },
};

/**
 * The about page has six visible sections in order:
 *   1.  About hero (h1 + intro paragraph)
 *   2.  Your Next Step After an Accident (text + CTA, paired image)
 *   3.  Our Mission (image + text)
 *   4.  Focused Care. Clear Direction. Real Support. (text + image)
 *   5.  Our Story (full-width text + list)
 *   6.  Subsidiaries strip
 *
 * The "Meet Our Injury Care Providers" container in the source HTML carries
 * `elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile`,
 * so it never renders. We omit it entirely.
 */
export default function AboutPage() {
  return (
    <PageShell>
      {/* 1) Hero */}
      <section className="bg-white pt-10 pb-[50px] md:pt-14">
        <div className="container-x">
          <h1 className="font-bold text-text" style={{ fontSize: "clamp(28px, 3.5vw, 38px)" }}>
            About Auto Accident Help Center Injury Clinic
          </h1>
          <div className="mt-6 max-w-3xl space-y-4 text-[15px] leading-relaxed text-text">
            <p>
              Auto Accident Help Center is an accident and injury medical clinic based in Southfield, Michigan.
              We focus exclusively on evaluating and treating patients who have been injured
              in{" "}
              <Link href="/car-accident-injuries" className="text-primary hover:underline">
                car accidents
              </Link>
              , work-related incidents, slip and falls, and personal injury cases.
            </p>
            <p>
              We are not a general healthcare provider. Our role is to help injured patients
              understand what to do next after an accident, receive proper medical
              evaluation, and begin treatment with clear documentation.
            </p>
          </div>
        </div>
      </section>

      {/* 2) Your Next Step */}
      <section className="bg-white pb-[50px]">
        <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-bold text-text" style={{ fontSize: "clamp(22px, 2.8vw, 28px)" }}>
              Your Next Step After an Accident
            </h2>
            <div className="mt-5 space-y-3 text-[15px] leading-relaxed text-text">
              <p>
                <a
                  href="https://share.google/xBA0Ok41XBo9GG75e"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#c36] hover:underline"
                >
                  Auto Accident Help Center
                </a>{" "}
                was created to solve a common problem: after an accident, most people
                don&rsquo;t know where to go for the <em>right</em> kind of medical care.
              </p>
              <p>We provide:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Same-day injury evaluations</li>
                <li>Accident-focused treatment planning</li>
                <li>Proper documentation for injury claims</li>
                <li>Coordination with attorneys and insurance systems when needed</li>
              </ul>
              <p>
                Our clinic exists for one purpose:{" "}
                <strong>to help accident victims move forward with confidence</strong>.
              </p>
            </div>
          </div>
          <div className="rounded-card border border-border bg-white p-8 shadow-cta">
            <Link href={site.contactUrl} className="btn inline-flex w-full justify-center">
              Schedule an Appointment
              <ArrowRightIcon className="h-4 w-4 fill-white" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3) Our Mission — image left, text right */}
      <section className="bg-white py-[50px]">
        <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-card">
            <Image
              src="/images/about/about-mission.webp"
              alt="Auto Accident Help Center medical team"
              width={900}
              height={600}
              className="h-auto w-full object-cover"
            />
          </div>
          <div>
            <h2 className="font-bold text-text" style={{ fontSize: "clamp(22px, 2.8vw, 28px)" }}>
              Our Mission
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-text">
              To provide clear, timely, and accident-focused medical care for injured patients,
              helping them recover while ensuring their injuries are properly evaluated and
              documented.
            </p>
          </div>
        </div>
      </section>

      {/* 4) Focused Care — text left, image right */}
      <section className="bg-white py-[50px]">
        <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <h2 className="font-bold text-text" style={{ fontSize: "clamp(22px, 2.8vw, 28px)" }}>
              Focused Care. Clear Direction. Real Support.
            </h2>
            <dl className="mt-6 space-y-4 text-[15px] leading-relaxed text-text">
              <div>
                <dt className="font-semibold">Accident-Only Focus</dt>
                <dd>We treat injury cases only, not routine medical visits.</dd>
              </div>
              <div>
                <dt className="font-semibold">Same-Day Access</dt>
                <dd>Walk-ins and same-day appointments are available.</dd>
              </div>
              <div>
                <dt className="font-semibold">Proper Documentation</dt>
                <dd>Accurate medical records for PIP, attorney, and workers&rsquo; comp cases.</dd>
              </div>
            </dl>
          </div>
          <div className="order-1 overflow-hidden rounded-card lg:order-2">
            <Image
              src="/images/about/about-team.jpg"
              alt="Auto Accident Help Center clinicians caring for a patient"
              width={900}
              height={600}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5) Our Story */}
      <section className="bg-white py-[50px]">
        <div className="container-x">
          <h2 className="text-center font-bold text-text" style={{ fontSize: "clamp(22px, 2.8vw, 28px)" }}>
            Our Story
          </h2>
          <div className="mx-auto mt-6 max-w-4xl space-y-3 text-[15px] leading-relaxed text-text">
            <p>
              Auto Accident Help Center was built to serve a specific and often overlooked need:{" "}
              <strong>accident injury care without confusion</strong>.
            </p>
            <p>
              Too many injured patients are sent to general clinics that don&rsquo;t understand
              injury documentation, Michigan No-Fault (PIP), or attorney-referred cases.
              Auto Accident Help Center was designed differently.
            </p>
            <p>From day one, we committed to:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Accident-only medical care</li>
              <li>Clear communication</li>
              <li>Efficient evaluations</li>
              <li>Coordination without delays</li>
            </ul>
            <p>
              Today, Auto Accident Help Center proudly serves Southfield and the greater Metro Detroit area as
              a trusted injury clinic for accident victims.
            </p>
          </div>
        </div>
      </section>

      {/* 6) Subsidiaries */}
      <SubsidiariesSection />
    </PageShell>
  );
}
