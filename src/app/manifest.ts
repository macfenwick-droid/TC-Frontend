import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/** Web app manifest: name + brand icons for "Add to Home Screen" and Android. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "browser",
    background_color: "#FFF9F1",
    theme_color: "#077A57",
    icons: [
      { src: "/brand/ticketcricket-mark-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/ticketcricket-mark-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
