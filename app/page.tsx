import FinalCtaSection from "@/components/FinalCtaSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PartnersCarousel from "@/components/PartnersCarousel";
import ServicesGridSection from "@/components/ServicesGridSection";
import StepsSection from "@/components/StepsSection";
import WhoWeTreatSection from "@/components/WhoWeTreatSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Car Accident & Injury Clinic in Southfield & Metro Detroit | Auto Accident Help Center",
  description:
    "Injured in an accident? Auto Accident Help Center provides same-day medical evaluations for car accidents, work injuries, whiplash & Michigan No-Fault (PIP) cases in Southfield and Metro Detroit. Call +1 (734) 756-1060.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhoWeTreatSection />
        <StepsSection />
        <ServicesGridSection />
        <WhyChooseSection />
        <PartnersCarousel />
        <FinalCtaSection />
      </main>
      <Footer />
    </>
  );
}
