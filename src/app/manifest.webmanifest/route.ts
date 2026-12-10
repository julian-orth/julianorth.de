import type { MetadataRoute } from "next";
import { getTranslations } from "@/i18n";

/**
 * Web app manifest, served at /manifest.webmanifest.
 *
 * A route handler instead of the app/manifest.ts convention: that one links
 * the manifest into every page, and desktop Chrome then offers to install the
 * site as an app. ManifestLink adds the link on touch devices only, so the
 * site can still go on a phone's home screen.
 */
export const dynamic = "force-static";

export function GET(): Response {
  return new Response(JSON.stringify(manifest()), {
    headers: { "Content-Type": "application/manifest+json; charset=utf-8" },
  });
}

function manifest(): MetadataRoute.Manifest {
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
