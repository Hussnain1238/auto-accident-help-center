import type { Metadata } from "next";
import AboutPage from "../_pages/AboutPage";

export const metadata: Metadata = {
  title: { absolute: "About Auto Accident Help Center Injury Clinic" },
  description:
    "Auto Accident Help Center is an accident and injury medical clinic based in Southfield, Michigan. We focus on car accidents, work injuries, slip & falls, and personal injury cases.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return <AboutPage />;
}
