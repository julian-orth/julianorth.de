import { MetadataRoute } from "next";
import { getSiteUrl } from "@/content/site";

/**
 * Only the home pages are listed: Impressum and Datenschutz are `noindex`,
 * and a sitemap should hold just the pages meant for search results.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const lastModified = new Date().toISOString();
  const languages = { de: baseUrl, en: `${baseUrl}/en` };

  return (["de", "en"] as const).map((locale) => ({
    url: languages[locale],
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 1,
    alternates: { languages },
  }));
}
