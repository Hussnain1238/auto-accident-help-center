import { ArrowRightIcon } from "../ui/Icon";
import { site } from "@/lib/site-config";

const reasons = [
  "Same-day appointments & walk-ins",
  "Accident-focused medical care",
  "Works directly with personal injury attorneys",
  "Proper documentation for PIP & injury claims",
  "Serving Southfield + Metro Detroit (30–40 miles)",
];

/**
 * "Why Injury Patients Choose Auto Accident Help Center". Left column: heading, plain
 * disc-bulleted list, sub-heading, primary CTA. Right column: YouTube
 * iframe at 16:9.
 */
export default function WhyChooseSection() {
  return (
    <section className="bg-white py-12 md:py-16 lg:py-20">
      <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="font-bold text-text" style={{ fontSize: "clamp(22px, 2.8vw, 28px)" }}>
            Why Injury Patients Choose Auto Accident Help Center
          </h2>
          <ul className="mt-6 list-disc space-y-2 pl-6 text-[15px] text-text">
            {reasons.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          <p className="mt-8 text-[16px] font-semibold text-text">
            Injured after an accident? Don&rsquo;t wait.
          </p>

          {/* Source HTML text is sentence-case; the live site applies
              CSS `text-transform: capitalize` to surface it as Title Case. */}
          <a href={site.phoneHref} className="btn mt-4 inline-flex capitalize">
            <span>Call now for an injury evaluation</span>
            <ArrowRightIcon className="h-4 w-4 fill-white" />
          </a>
        </div>

        <div className="overflow-hidden rounded-card">
          <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
            <iframe
              src="https://www.youtube-nocookie.com/embed/kgZstG2jqFw"
              title="Auto Accident Help Center introduction video"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
