import ContactForm from "@/components/forms/ContactForm";
import ContactInfoCard from "@/components/ui/ContactInfoCard";
import PageShell from "@/components/layout/PageShell";
import SubsidiariesSection from "@/components/sections/SubsidiariesSection";

export default function ContactPage() {
  return (
    <PageShell>
      <section className="bg-white pt-[50px] pb-0">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <ContactInfoCard />
          <ContactForm />
        </div>
      </section>
      <SubsidiariesSection />
    </PageShell>
  );
}
