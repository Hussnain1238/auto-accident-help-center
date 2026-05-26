"use client";

import Image from "next/image";
import { useRef } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "./Icon";

const partners = [
  { src: "/images/partners/corewell-health.png",                  alt: "Corewell Health" },
  { src: "/images/partners/greg-grant-sportsplex.png",            alt: "Greg Grant Sportsplex" },
  { src: "/images/partners/ascension-macomb-oakland-hospital.png", alt: "Ascension Macomb-Oakland Hospital" },
  { src: "/images/partners/k-heart-vascular-institute.png",        alt: "K Heart & Vascular Institute" },
];

/**
 * "Our Subsidiaries & Affiliates" — horizontal logo strip with prev/next
 * chevrons. Live site uses Swiper with 6 slides visible at a time on
 * desktop and 2 on mobile. We render the 4 unique partners (duplicating
 * the first two so the row visually fills out 6 columns on desktop), and
 * provide horizontal scroll buttons that nudge by one card at a time.
 */
export default function PartnersCarousel() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scroll = (dir: "prev" | "next") => {
    const node = scrollerRef.current;
    if (!node) return;
    const card = node.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 32 : 200;
    node.scrollBy({ left: dir === "next" ? step : -step, behavior: "smooth" });
  };

  // Duplicate the array so on wide screens the row still feels full
  const displayed = [...partners, ...partners.slice(0, 2)];

  return (
    <section className="bg-white py-12 md:py-16 lg:py-20">
      <div className="container-x">
        <h2 className="text-center font-bold text-text" style={{ fontSize: "clamp(22px, 2.8vw, 28px)" }}>
          Our Subsidiaries &amp; Affiliates
        </h2>

        <div className="relative mt-10">
          <button
            type="button"
            onClick={() => scroll("prev")}
            aria-label="Previous"
            className="absolute left-0 top-1/2 z-10 -translate-y-1/2 text-text/40 transition-colors hover:text-text"
          >
            <ChevronLeftIcon className="h-6 w-6 fill-current" />
          </button>
          <button
            type="button"
            onClick={() => scroll("next")}
            aria-label="Next"
            className="absolute right-0 top-1/2 z-10 -translate-y-1/2 text-text/40 transition-colors hover:text-text"
          >
            <ChevronRightIcon className="h-6 w-6 fill-current" />
          </button>

          <div
            ref={scrollerRef}
            className="flex snap-x snap-mandatory items-center gap-8 overflow-x-auto px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {displayed.map((p, i) => (
              <div
                key={`${p.alt}-${i}`}
                data-card
                className="flex h-24 w-1/2 min-w-[160px] shrink-0 snap-center items-center justify-center sm:w-1/3 md:w-1/4 lg:w-1/6"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={200}
                  height={100}
                  className="h-auto max-h-20 w-auto max-w-[180px] object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
