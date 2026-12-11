import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "StarryVan Garage — Free Camper Van & 4x4 Build App",
    short_name: "StarryVan",
    description:
      "Compare 27 manufacturer-verified Class B camper vans & 4x4 expedition rigs, save aftermarket wheels, suspension & lithium power kits, pin build links, and share your Builder Notebook—zero login or spam.",
    start_url: "/garage",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#0F1417",
    theme_color: "#0F1417",
    categories: ["automotive", "travel", "lifestyle", "utilities"],
    icons: [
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
        name: "My Van Garage & Build Board",
        short_name: "My Garage",
        description: "Open your saved vans, parts, pinned links, and Builder Notebook",
        url: "/garage",
      },
      {
        name: "Compare 27 Verified Rigs",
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
      {
        name: "Suspension, Power & Payload",
        short_name: "Systems",
        description: "Aftermarket suspension, 48V lithium, and OCCC payload calculators",
        url: "/systems",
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
