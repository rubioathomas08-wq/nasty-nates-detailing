import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nasty Nate's Detailing — Auto Detailing in Murfreesboro, TN",
  description:
    "Professional mobile and shop auto detailing in Murfreesboro, TN. Interior, exterior, ceramic coating, headlight restoration. We make nasty rides showroom-clean.",
  keywords: [
    "auto detailing Murfreesboro",
    "car detailing Murfreesboro TN",
    "mobile detailing Murfreesboro",
    "ceramic coating Murfreesboro",
    "interior detail",
    "exterior detail",
  ],
  openGraph: {
    title: "Nasty Nate's Detailing — Murfreesboro Auto Detailing",
    description:
      "Professional auto detailing in Murfreesboro, TN. Interior, exterior, ceramic coating, headlight restoration.",
    type: "website",
    locale: "en_US",
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoDetailing",
  name: "Nasty Nate's Detailing",
  description:
    "Professional mobile and shop auto detailing in Murfreesboro, TN.",
  areaServed: {
    "@type": "City",
    name: "Murfreesboro",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Murfreesboro",
    addressRegion: "TN",
    addressCountry: "US",
  },
  telephone: "+1-615-555-0100",
  email: "hello@nastynatesdetailing.com",
  priceRange: "$$",
  openingHours: "Mo-Sa 08:00-18:00",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </head>
      <body className="bg-dark-bg text-off-white font-body antialiased">
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
