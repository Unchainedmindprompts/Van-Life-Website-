import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { BUSINESS, ORIGIN } from "@/lib/business";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(ORIGIN),
  title: {
    default: "Starry Van | Manufacturer-Verified Class B Camper Van Guide",
    template: "%s",
  },
  description:
    "Compare Class B camper and adventure vans with manufacturer-verified specs, honest payload and four-season realities, and zero sponsored vanfluencer fluff.",
  keywords: [
    "Class B camper van",
    "Class B adventure van",
    "compare Class B vans",
    "Mercedes Sprinter AWD camper van",
    "Ram ProMaster camper van",
    "Winnebago Revel",
    "Storyteller Overland MODE",
    "Sportsmobile Sprinter",
    "Airstream Interstate",
  ],
  authors: [{ name: BUSINESS.founder.name, url: `${ORIGIN}/about` }],
  openGraph: {
    siteName: BUSINESS.name,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-charcoal-900 text-sand-200 min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
