import Image from "next/image";

type Service = {
  title: string;
  image: string;
  alt: string;
  /** Cards alternate primary / black backgrounds across the 6-card grid. */
  bg: "primary" | "ink";
};

const services: Service[] = [
  { title: "Injury evaluations after accidents",               image: "/images/Injury-evaluations-after-accidents.png", alt: "Injury evaluations after accidents",  bg: "primary" },
  { title: "Pain management for injury cases",                 image: "/images/Pain-management-for-injury-cases.png",   alt: "Pain management for injury cases",    bg: "ink" },
  { title: "Orthopedic injury care",                           image: "/images/Orthopedic-injury-care.png",             alt: "Orthopedic injury care",              bg: "primary" },
  { title: "Psychological evaluations for injury trauma",      image: "/images/Psychological-evaluations-for-trauma.png", alt: "Psychological evaluations for injury trauma", bg: "ink" },
  { title: "Documentation and treatment coordination",         image: "/images/Injury-evaluations-after-accidents.png",  alt: "Documentation and treatment coordination",     bg: "primary" },
  { title: "MRI / EMG referrals when needed",                  image: "/images/MRI-EMG-referrals-when-needed.png",      alt: "MRI / EMG referrals when needed",     bg: "ink" },
];

/**
 * "Accident & Injury Medical Services" — 3-col (1-col mobile) grid of
 * colored cards. Each card shows a small white circular illustration badge
 * at the top, then a white bold heading underneath. Cards alternate yellow
 * (primary) and black (ink) backgrounds left-to-right.
 *
 * Optionally rendered as a sub-section of a parent page (services page),
 * where the heading is suppressed via `hideHeading`.
 */
export default function ServicesGridSection({ hideHeading = false }: { hideHeading?: boolean }) {
  return (
    <section className="bg-white py-12 md:py-16 lg:py-20">
      <div className="container-x">
        {!hideHeading && (
          <h2
            className="text-center font-bold text-text"
            style={{ fontSize: "clamp(22px, 2.8vw, 28px)" }}
          >
            Accident &amp; Injury Medical Services
          </h2>
        )}

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className={[
                "flex flex-col items-start gap-5 rounded-card p-6",
                s.bg === "primary" ? "bg-primary" : "bg-ink",
              ].join(" ")}
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white p-3">
                <Image
                  src={s.image}
                  alt={s.alt}
                  width={120}
                  height={120}
                  className="h-full w-full object-contain"
                />
              </div>
              <h5 className="text-[18px] font-bold leading-snug text-white">
                {s.title}
              </h5>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-text">
          Diagnostic testing is coordinated through trusted referral partners and not
          performed in-house.
        </p>
      </div>
    </section>
  );
}
