import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { DiarchNavbar } from "@/components/ui/diarch-navbar";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Diarch International | Indian Agri-Commodity Exporter — Grains, Spices, Pulses",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Diarch International exports grains, spices, pulses, and produce from India to 40+ markets worldwide — source-verified quality with full shipment tracking.",
};

/**
 * Organization schema, site-wide. sameAs currently empty — fill in the real
 * Diarch International Instagram/LinkedIn URLs before shipping.
 */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  description:
    "A global agri-commodity exports house delivering grains, spices, pulses, and produce to 40+ markets worldwide.",
  parentOrganization: { "@type": "Organization", name: "Diarch Group" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot No 12, Community Center, Okhla Phase One",
    addressLocality: "New Delhi",
    postalCode: "110020",
    addressCountry: "IN",
  },
  email: "info@diarchinternational.com",
  telephone: "+91-9229266955",
  sameAs: [] as string[],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <DiarchNavbar />
        {children}
      </body>
    </html>
  );
}
