import Link from "next/link";
import { site } from "@/lib/site";

/**
 * Hero (homepage data-id elementor-element-6ad0699): full-bleed autoplay
 * background video with a 50% black overlay, centered headline + sub-headline
 * + body copy + yellow CTA + "Call: (313) 319-4284" link in yellow.
 *
 * Below the hero (mobile/tablet only, data-id b3b2acc) sits a yellow strip
 * with three white buttons stacked vertically: Call Us / Get Directions /
 * Request Injury Evaluation. We render that here so it lives adjacent to
 * the hero, but hidden on lg+ via a Tailwind responsive class.
 */
export default function Hero() {
  return (
    <>
      <section
        className="relative isolate flex w-full flex-col items-center justify-center overflow-hidden text-center text-white"
        style={{ minHeight: 683, paddingTop: 130 }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          poster="/images/Screenshot_12-1024x534.png"
          aria-hidden
        >
          <source src="/video/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-black/50" aria-hidden />

        <div className="container-x flex w-full flex-col items-center px-6 pb-20 pt-8">
          {/* Hero typography mirrors the live Elementor kit:
                h1: 45px desktop / 35px mobile, weight 700
                h2: 30px desktop / 20px mobile, weight 600 */}
          <h1 className="text-center font-bold leading-tight text-white text-[35px] md:text-[45px]">
            NovaMed Accident &amp; Injury Medical Clinic
          </h1>
          <h2 className="mt-2 text-center font-semibold leading-snug text-white text-[20px] md:text-[30px]">
            Injured After an Accident? Get Same-Day Medical Care
          </h2>
          <p className="mt-6 max-w-3xl text-center text-base leading-relaxed text-white sm:text-[17px]">
            Specialized accident and personal injury treatment serving Southfield and Metro
            Detroit.
            <br />
            We treat car accident injuries, work injuries, and Michigan No-Fault (PIP) cases,
            not general healthcare.
          </p>
          <Link href={site.contactUrl} className="btn mt-8">
            Get Injury Evaluation
          </Link>
          <p className="mt-6 text-center text-base text-white">
            Call:{" "}
            <a href={site.phoneHref} className="text-primary hover:underline">
              {site.phoneDisplay}
            </a>
          </p>
        </div>
      </section>

      {/* Mobile-only yellow callout strip — source has
          `elementor-hidden-desktop elementor-hidden-tablet` so this only
          shows on phone-sized viewports. */}
      <section className="bg-primary py-5 md:hidden">
        <div className="container-x flex flex-col gap-3">
          <a href={site.mobileCallHref} className="btn btn-light w-full justify-center">
            Call Us
          </a>
          <a
            href={site.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-light w-full justify-center"
          >
            Get Directions
          </a>
          <Link
            href={site.contactUrl}
            className="btn btn-light w-full justify-center"
          >
            Request Injury Evaluation
          </Link>
        </div>
      </section>
    </>
  );
}
