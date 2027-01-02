import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WebMcpBridge from "@/components/WebMcpBridge";
import PartnerClickVerifier from "@/components/PartnerClickVerifier";
import { BUSINESS, ORIGIN } from "@/lib/business";
import "./globals.css";

const barlowCondensed = localFont({
  src: [
    { path: "./fonts/barlow-condensed-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/barlow-condensed-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/barlow-condensed-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/barlow-condensed-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/barlow-condensed-800.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const plusJakartaSans = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-jakarta-sans",
  display: "swap",
});

const jetBrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0F1417",
};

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
    "4x4 Class C RV",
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
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
    >
      <body className="antialiased bg-basalt-deep text-chalk min-h-screen flex flex-col">
        <meta
          {...({
            name: "impact-site-verification",
            content: "668a2dbc-e404-4068-81dc-90400ea64e8a",
            value: "668a2dbc-e404-4068-81dc-90400ea64e8a",
          } as Record<string, string>)}
        />
        {/* AvantLink affiliate application 1702885 ownership verification (temporary) */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script
          type="text/javascript"
          src="https://classic.avantlink.com/affiliate_app_confirm.php?mode=js&authResponse=d450d5839112b0515da9434f0edba9ad8652ccca"
        />
        <WebMcpBridge />
        <PartnerClickVerifier />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <script defer src="/_vercel/insights/script.js" />
      </body>
    </html>
  );
}
