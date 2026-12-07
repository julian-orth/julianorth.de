import type { MetadataRoute } from "next";
import { getTranslations } from "@/i18n";

/** Web app manifest: makes the portfolio installable as a PWA. */
export default function manifest(): MetadataRoute.Manifest {
  const t = getTranslations("de");

  return {
    id: "/",
    name: "Julian Orth | Frontend Engineer",
    short_name: "Julian Orth",
    description: t.meta.description,
    lang: "de",
    dir: "ltr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#efede8",
    theme_color: "#161616",
    categories: ["portfolio", "business"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
    shortcuts: [
      {
        name: t.rail.items.projects,
        url: "/#projekte",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
      {
        name: t.rail.items.experience,
        url: "/#lebenslauf",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
      {
        name: t.rail.items.contact,
        url: "/#kontakt",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }],
      },
    ],
  };
}
