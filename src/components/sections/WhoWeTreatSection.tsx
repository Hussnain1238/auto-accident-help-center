import Link from "next/link";
import { whoWeTreat as treats } from "@/data/who-we-treat";

/**
 * "Who Auto Accident Help Center Treats" — 6 cards in a 3-col grid (desktop). Each card has a
 * yellow circular icon badge (white glyph inside) at the left of the label
 * on desktop, OR centered above the label on mobile/tablet, where the
 * cards stack into a single column.
 */
export default function WhoWeTreatSection() {
  return (
    <section className="bg-white py-12 md:py-16 lg:py-20">
      <div className="container-x">
        <h2 className="text-center font-bold text-text" style={{ fontSize: "clamp(24px, 3vw, 30px)" }}>
          Who Auto Accident Help Center Treats
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-[15px] leading-relaxed text-text">
          Auto Accident Help Center only treats accident and injury cases. If you were hurt in an accident
          and don&rsquo;t know what to do next, we&rsquo;re here to help.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {treats.map(({ icon: Icon, label, href, ariaLabel }) => (
            <Link
              key={label}
              href={href}
              aria-label={ariaLabel}
              className="group flex flex-col items-center gap-3 rounded-card bg-panel p-5 text-center transition-colors hover:bg-panel/80 lg:flex-row lg:items-center lg:gap-4 lg:text-left"
            >
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary">
                <Icon className="h-6 w-6 fill-white" />
              </span>
              <span className="text-[16px] font-normal leading-snug text-text">
                {label}
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-text">
          We do not provide primary care, annual physicals, or general healthcare services.
        </p>
      </div>
    </section>
  );
}
