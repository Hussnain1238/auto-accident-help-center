import FinalCtaSection from "@/components/FinalCtaSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PartnersCarousel from "@/components/PartnersCarousel";
import ServicesGridSection from "@/components/ServicesGridSection";
import StepsSection from "@/components/StepsSection";
import WhoWeTreatSection from "@/components/WhoWeTreatSection";
import WhyChooseSection from "@/components/WhyChooseSection";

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
