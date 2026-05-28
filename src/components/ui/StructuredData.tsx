import { site } from "@/lib/site-config";

/**
 * JSON-LD structured data (MedicalClinic) injected site-wide via the root
 * layout. Helps Google surface the clinic in local/rich results: business
 * name, address, phone, services, and social profiles.
 */
export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: site.name,
    url: site.url,
    telephone: site.phoneDisplay,
    email: site.email,
    image: `${site.url}/images/logo.svg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "27211 Lahser Road, Suite 200",
      addressLocality: "Southfield",
      addressRegion: "MI",
      postalCode: "48034",
      addressCountry: "US",
    },
    areaServed: ["Southfield", "Metro Detroit", "Michigan"],
    medicalSpecialty: ["Emergency", "PhysicalMedicineAndRehabilitation"],
    description:
      "Accident and injury medical clinic providing same-day evaluations and treatment coordination for car accidents, work injuries, whiplash, and Michigan No-Fault (PIP) cases.",
    sameAs: [
      site.social.facebook,
      site.social.linkedin,
      site.social.instagram,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
