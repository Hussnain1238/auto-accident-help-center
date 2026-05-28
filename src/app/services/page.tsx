import type { Metadata } from "next";
import ServicesPage from "../_pages/ServicesPage";

export const metadata: Metadata = {
  title: { absolute: "Services at Auto Accident Help Center" },
  description:
    "Same-day medical evaluations and treatment coordination for accident and injury cases serving Southfield and Metro Detroit.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return <ServicesPage />;
}
