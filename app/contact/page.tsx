import ContactForm from "@/components/ContactForm";
import ContactInfoCard from "@/components/ContactInfoCard";
import PageShell from "@/components/PageShell";
import SubsidiariesSection from "@/components/SubsidiariesSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | NovaMed Accident & Injury Medical Clinic",
  description:
    "Contact NovaMed Accident & Injury Medical Clinic in Southfield, MI. Call (313) 319-4284 or send us a message.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageShell>
      <section className="bg-white py-10 md:py-14 lg:py-[50px]">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <ContactInfoCard />
          <ContactForm />
        </div>
      </section>
      <SubsidiariesSection />
    </PageShell>
  );
}
