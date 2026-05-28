import type { Metadata } from "next";
import HomePage from "./_pages/HomePage";

export const metadata: Metadata = {
  title: "Car Accident & Injury Clinic in Southfield & Metro Detroit | Auto Accident Help Center",
  description:
    "Injured in an accident? Auto Accident Help Center provides same-day medical evaluations for car accidents, work injuries, whiplash & Michigan No-Fault (PIP) cases in Southfield and Metro Detroit. Call +1 (734) 756-1060.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
