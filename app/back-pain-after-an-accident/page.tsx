import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { serviceDetails } from "@/lib/serviceDetails";
import type { Metadata } from "next";

const d = serviceDetails["back-pain-after-an-accident"];

export const metadata: Metadata = {
  title: `${d.title} | Auto Accident Help Center`,
  description: d.metaDescription,
  alternates: { canonical: `/${d.slug}` },
};

export default function Page() {
  return <ServiceDetailLayout d={d} />;
}
