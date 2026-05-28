import Link from "next/link";
import { ArrowRightIcon } from "../ui/Icon";
import { site } from "@/lib/site-config";

/**
 * "Get Back To You - Faster" — data-id elementor-element-71bb52a (outer) +
 * 7a1907c (inner card). The inner card has bg primary (#D1D03D), border-radius 10px,
 * box-shadow 0 0 10px rgb(0 0 0 / .14), padding 55px desktop / 30px mobile.
 *
 * The right column in the source markup referenced an image that no longer
 * exists on synergyhealth.org (404). The live site renders an empty right
 * column with the card's yellow-green background bleeding through, so we
 * mirror that — text content on the left, blank space on the right.
 */
export default function FinalCtaSection() {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="container-x">
        <div
          className="grid grid-cols-1 items-center gap-8 rounded-card bg-primary p-8 shadow-cta md:p-14 lg:grid-cols-2"
        >
          <div className="text-white">
            <h2 className="font-semibold" style={{ fontSize: "clamp(22px, 3vw, 25px)" }}>
              Get Back To You - Faster
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed">
              It&rsquo;s time to reclaim your active life. Experience the difference with
              care that goes beyond the ordinary. Reach out today to start your journey to
              musculoskeletal wellness.
            </p>
            <Link
              href={site.contactUrl}
              className="btn btn-light mt-6 inline-flex hover:!bg-white hover:!text-text"
            >
              <span>Book an Appointment</span>
              <ArrowRightIcon className="h-4 w-4 fill-text" />
            </Link>
          </div>

          {/* Right column is intentionally empty to match the live site. */}
          <div aria-hidden />
        </div>
      </div>
    </section>
  );
}
