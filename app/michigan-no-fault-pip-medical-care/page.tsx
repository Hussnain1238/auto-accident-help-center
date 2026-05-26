import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { serviceDetails } from "@/lib/serviceDetails";
import type { Metadata } from "next";

const d = serviceDetails["michigan-no-fault-pip-medical-care"];

export const metadata: Metadata = {
  title: `${d.title} | Auto Accident Help Center`,
  description: d.metaDescription,
  alternates: { canonical: `/${d.slug}` },
};

export default function Page() {
  return <ServiceDetailLayout d={d} />;
}
