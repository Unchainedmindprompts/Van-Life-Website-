import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/garage",
    name: "StarryVan Garage",
    short_name: "StarryVan",
    description:
      "Save and compare verified Class B camper vans & 4x4 rigs, pin aftermarket wheels, suspension & lithium power kits, paste links from any website, and share notes with your spouse or builder.",
    start_url: "/garage",
    scope: "/",
    display: "standalone",
    background_color: "#0F1417",
    theme_color: "#0F1417",
    categories: ["automotive", "travel", "lifestyle", "utilities"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "My Van Garage",
        short_name: "My Garage",
        description: "Open your saved vans, parts, links, and notes",
        url: "/garage",
      },
      {
        name: "Compare 27 Verified Vans",
        short_name: "Compare",
        description: "Side-by-side Class B & 4x4 specification matrix",
        url: "/compare",
      },
      {
        name: "60-Second Rig Matcher",
        short_name: "Find My Rig",
        description: "Match your crew, dog, chassis, and garage door height",
        url: "/find-my-van",
      },
    ],
    share_target: {
      action: "/garage",
      method: "GET",
      enctype: "application/x-www-form-urlencoded",
      params: {
        title: "title",
        text: "text",
        url: "url",
      },
    },
  };
}
