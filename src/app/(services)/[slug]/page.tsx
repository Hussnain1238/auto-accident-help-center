import ServiceDetailLayout from "@/components/sections/ServiceDetailLayout";
import { serviceDetails } from "@/data/service-details";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return Object.keys(serviceDetails).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const d = serviceDetails[params.slug];
  if (!d) return {};
  return {
    title: d.title,
    description: d.metaDescription,
    alternates: { canonical: `/${d.slug}` },
  };
}

export default function Page({ params }: { params: Params }) {
  const d = serviceDetails[params.slug];
  if (!d) notFound();
  return <ServiceDetailLayout d={d} />;
}
