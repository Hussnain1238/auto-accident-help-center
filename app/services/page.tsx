import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, PhoneIcon } from "@/components/Icon";
import PageShell from "@/components/PageShell";
import ServicesGridSection from "@/components/ServicesGridSection";
import SubsidiariesSection from "@/components/SubsidiariesSection";
import { site } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Services at Auto Accident Help Center" },
  description:
    "Same-day medical evaluations and treatment coordination for accident and injury cases serving Southfield and Metro Detroit.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <PageShell>
      {/* Intro hero */}
      <section className="bg-white py-10 md:py-14">
        <div className="container-x text-center">
          <h1 className="font-bold text-text" style={{ fontSize: "clamp(28px, 3.5vw, 38px)" }}>
            Services at Auto Accident Help Center
          </h1>
          <div className="mx-auto mt-6 max-w-3xl space-y-4 text-[15px] leading-relaxed text-text">
            <p>
              <a
                href="https://share.google/xBA0Ok41XBo9GG75e"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c36] hover:underline"
              >
                Auto Accident Help Center
              </a>{" "}
              is an accident and injury medical clinic serving Southfield and Metro Detroit.
              We provide same-day medical evaluations and treatment coordination for car
              accidents, personal injuries, and work-related injuries, not general healthcare.
            </p>
            <p>
              Our care is focused on helping injured patients understand what to do next after
              an accident, receive proper medical documentation, and begin treatment without
              delays.
            </p>
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href={site.contactUrl} className="btn">
              Schedule Online Now
            </Link>
            <a href={site.phoneHref} className="btn inline-flex !bg-[#2d2f36] hover:!bg-[#1e2025]">
              <PhoneIcon className="h-4 w-4 fill-white" />
              <span>Call: {site.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Explore Our Services — reuses the homepage grid */}
      <section className="bg-white pb-4 pt-4">
        <div className="container-x">
          <h2 className="text-center font-bold text-text" style={{ fontSize: "clamp(22px, 2.8vw, 28px)" }}>
            Explore Our Accident &amp; Injury Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-[15px] leading-relaxed text-text">
            All services below are provided only for accident-related and injury cases. We do
            not offer primary care or routine medical visits.
          </p>
        </div>
      </section>
      <ServicesGridSection hideHeading />

      {/* Accident & Injury Medical Evaluations */}
      <section className="bg-white py-10 md:py-14">
        <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-bold text-text" style={{ fontSize: "clamp(22px, 2.8vw, 28px)" }}>
              Accident &amp; Injury Medical Evaluations
            </h2>
            <div className="mt-5 space-y-3 text-[15px] leading-relaxed text-text">
              <p>
                After an accident, injuries are not always immediately obvious. Auto Accident Help Center
                provides same-day injury evaluations to identify symptoms early and document
                injuries properly.
              </p>
              <p>We assist injured patients with:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Initial injury evaluations</li>
                <li>Pain assessment and management</li>
                <li>Psychological evaluations related to accident trauma</li>
                <li>Treatment coordination and referrals</li>
              </ul>
            </div>
            <Link href={site.contactUrl} className="btn mt-6 inline-flex">
              Get Evaluated Today
              <ArrowRightIcon className="h-4 w-4 fill-white" />
            </Link>
          </div>
          <div className="overflow-hidden rounded-card">
            <Image
              src="/images/service-pages/services-evaluations.png"
              alt="Accident and injury medical evaluations"
              width={1024}
              height={683}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Injury Documentation & Case Coordination */}
      <section className="bg-white py-10 md:py-14">
        <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="order-2 overflow-hidden rounded-card lg:order-1">
            <Image
              src="/images/service-pages/services-documentation.png"
              alt="Injury documentation and case coordination"
              width={1024}
              height={683}
              className="h-auto w-full object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="font-bold text-text" style={{ fontSize: "clamp(22px, 2.8vw, 28px)" }}>
              Injury Documentation &amp; Case Coordination
            </h2>
            <div className="mt-5 space-y-3 text-[15px] leading-relaxed text-text">
              <p>
                Proper documentation is critical after an accident, both for your recovery and
                your injury claim.
              </p>
              <p>Auto Accident Help Center works with:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>Michigan No-Fault (PIP) cases</li>
                <li>Attorney-referred injury cases</li>
                <li>Workers&rsquo; compensation claims</li>
              </ul>
              <p>
                We ensure your injuries are documented accurately and treatment is coordinated
                efficiently, so you&rsquo;re not left navigating the process alone.
              </p>
            </div>
            <a href={site.phoneHref} className="btn mt-6 inline-flex">
              Call Now for Injury Care
              <ArrowRightIcon className="h-4 w-4 fill-white" />
            </a>
          </div>
        </div>
      </section>

      <SubsidiariesSection />
    </PageShell>
  );
}
