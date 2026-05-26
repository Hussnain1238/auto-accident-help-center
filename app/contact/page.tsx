import ContactForm from "@/components/ContactForm";
import ContactInfoCard from "@/components/ContactInfoCard";
import PageShell from "@/components/PageShell";
import SubsidiariesSection from "@/components/SubsidiariesSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Auto Accident Help Center",
  description:
    "Contact Auto Accident Help Center in Southfield, MI. Call +1 (734) 756-1060 or send us a message.",
  alternates: { canonical: "/contact" },
};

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
