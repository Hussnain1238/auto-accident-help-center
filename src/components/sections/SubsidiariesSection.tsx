import PartnersCarousel from "./PartnersCarousel";

/**
 * Thin wrapper so any page can drop in <SubsidiariesSection /> and get the
 * same partners strip as the homepage without duplicating markup.
 */
export default function SubsidiariesSection() {
  return <PartnersCarousel />;
}
