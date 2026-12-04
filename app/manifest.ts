import type { MetadataRoute } from "next";
import en from "@/i18n/dictionaries/en";
import { company } from "@/data/site";

/** Web app manifest: name, colours and icons used when the site is added to a home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${company.name} — ${en.company.tagline}`,
    short_name: company.name,
    description: en.meta.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#111111",
    categories: ["business", "shopping"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/icon.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
