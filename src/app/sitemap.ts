import { MetadataRoute } from "next";
import { getSiteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const locales = ["de", "en"];
  const lastModified = new Date().toISOString();

  const localizedUrl = (locale: "de" | "en", path: string) => {
    const normalizedPath = path === "/" ? "" : path;
    return locale === "en"
      ? `${baseUrl}/en${normalizedPath}`
      : `${baseUrl}${normalizedPath}`;
  };

  const localeUrls = locales.flatMap((locale) => [
    {
      url: localizedUrl(locale as "de" | "en", "/"),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 1,
      alternates: {
        languages: {
          de: localizedUrl("de", "/"),
          en: localizedUrl("en", "/"),
        },
      },
    },
    {
      url: localizedUrl(locale as "de" | "en", "/impressum"),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.3,
      alternates: {
        languages: {
          de: localizedUrl("de", "/impressum"),
          en: localizedUrl("en", "/impressum"),
        },
      },
    },
    {
      url: localizedUrl(locale as "de" | "en", "/datenschutz"),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.3,
      alternates: {
        languages: {
          de: localizedUrl("de", "/datenschutz"),
          en: localizedUrl("en", "/datenschutz"),
        },
      },
    },
  ]);

  return localeUrls;
}
