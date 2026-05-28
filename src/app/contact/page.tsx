import type { Metadata } from "next";
import ContactPage from "../_pages/ContactPage";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Auto Accident Help Center in Southfield, MI. Call +1 (734) 756-1060 or send us a message.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <ContactPage />;
}
