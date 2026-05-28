import FinalCtaSection from "@/components/sections/FinalCtaSection";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import PartnersCarousel from "@/components/sections/PartnersCarousel";
import ServicesGridSection from "@/components/sections/ServicesGridSection";
import StepsSection from "@/components/sections/StepsSection";
import WhoWeTreatSection from "@/components/sections/WhoWeTreatSection";
import WhyChooseSection from "@/components/sections/WhyChooseSection";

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
