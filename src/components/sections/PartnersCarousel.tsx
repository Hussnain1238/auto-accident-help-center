"use client";

import Image from "next/image";
import { useRef } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "../ui/Icon";

const partners = [
  { src: "/images/partners/corewell-health.png",                  alt: "Corewell Health" },
  { src: "/images/partners/greg-grant-sportsplex.png",            alt: "Greg Grant Sportsplex" },
  { src: "/images/partners/ascension-macomb-oakland-hospital.png", alt: "Ascension Macomb-Oakland Hospital" },
  { src: "/images/partners/k-heart-vascular-institute.png",        alt: "K Heart & Vascular Institute" },
];

/**
 * "Our Subsidiaries & Affiliates" — horizontal logo strip with prev/next
 * chevrons. Loops infinitely: clicking next at the end jumps to the start,
 * clicking prev at the start jumps to the end.
 */
export default function PartnersCarousel() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const getStep = () => {
    const node = scrollerRef.current;
    if (!node) return 200;
    const card = node.querySelector<HTMLElement>("[data-card]");
    return card ? card.offsetWidth + 32 : 200;
  };

  const scroll = (dir: "prev" | "next") => {
    const node = scrollerRef.current;
    if (!node) return;
    const step = getStep();
    const max = node.scrollWidth - node.clientWidth;
    const atEnd = node.scrollLeft >= max - 4;
    const atStart = node.scrollLeft <= 4;

    if (dir === "next") {
      if (atEnd) {
        node.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        node.scrollBy({ left: step, behavior: "smooth" });
      }
    } else {
      if (atStart) {
        node.scrollTo({ left: max, behavior: "smooth" });
      } else {
        node.scrollBy({ left: -step, behavior: "smooth" });
      }
    }
  };

  // Duplicate so the row still feels full on wide screens
  const displayed = [...partners, ...partners.slice(0, 2)];

  return (
    <section className="bg-white py-[100px]">
      <div className="container-x">
        <h2 className="text-center font-bold text-text" style={{ fontSize: "clamp(22px, 2.8vw, 28px)" }}>
          Our Subsidiaries &amp; Affiliates
        </h2>

        <div className="relative mt-10 flex items-center">
          <button
            type="button"
            onClick={() => scroll("prev")}
            aria-label="Previous"
            className="z-10 shrink-0 text-text/40 transition-colors hover:text-text"
          >
            <ChevronLeftIcon className="h-6 w-6 fill-current" />
          </button>

          <div
            ref={scrollerRef}
            className="flex flex-1 snap-x snap-mandatory items-center gap-8 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {displayed.map((p, i) => (
              <div
                key={`${p.alt}-${i}`}
                data-card
                className="flex h-16 w-1/2 min-w-[160px] shrink-0 snap-center items-center justify-center sm:w-1/3 md:w-1/4 lg:w-1/6"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={200}
                  height={100}
                  className="h-auto max-h-16 w-auto max-w-[180px] object-contain"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scroll("next")}
            aria-label="Next"
            className="z-10 shrink-0 text-text/40 transition-colors hover:text-text"
          >
            <ChevronRightIcon className="h-6 w-6 fill-current" />
          </button>
        </div>
      </div>
    </section>
  );
}
