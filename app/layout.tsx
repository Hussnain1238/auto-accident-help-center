import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Car Accident Detroit | Injury Treatment Clinic | Auto Accident Help Center",
  description:
    "Injured in a car accident in Detroit? Auto Accident Help Center offers same-day care for injuries, whiplash & Michigan No-Fault PIP cases. Call +1 (734) 756-1060.",
  metadataBase: new URL("https://autoaccidenthelpcenter.com"),
  alternates: { canonical: "/" },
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
  icons: {
    icon: "/images/icon.png",
    apple: "/images/icon.png",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US">
      <body>{children}</body>
    </html>
  );
}
