import type { Metadata, Viewport } from "next";
import StructuredData from "@/components/ui/StructuredData";
import { site } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Car Accident Detroit | Injury Treatment Clinic | Auto Accident Help Center",
    template: "%s | Auto Accident Help Center",
  },
  description:
    "Injured in a car accident in Detroit? Auto Accident Help Center offers same-day care for injuries, whiplash & Michigan No-Fault PIP cases. Call +1 (734) 756-1060.",
  metadataBase: new URL(site.url),
  alternates: { canonical: "/" },
  keywords: [
    "car accident clinic Detroit",
    "accident injury treatment Southfield",
    "whiplash treatment Michigan",
    "Michigan No-Fault PIP medical care",
    "work injury treatment",
    "same-day injury evaluation",
  ],
  applicationName: "Auto Accident Help Center",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Auto Accident Help Center",
    title: "Car Accident Detroit | Injury Treatment Clinic | Auto Accident Help Center",
    description:
      "Injured in a car accident in Detroit? Auto Accident Help Center offers same-day care for injuries, whiplash & Michigan No-Fault PIP cases. Call +1 (734) 756-1060.",
    url: "/",
    images: [{ url: "/images/logo.svg", width: 620, height: 155 }],
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#D1D03D",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US">
      <body>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
