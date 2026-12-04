import { MetadataRoute } from "next";
import { caseStudyProjects } from "@/content/projects";
import { getSiteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const locales = ["de", "en"];
  const projectSlugs = caseStudyProjects.map((project) => project.id);
  const lastModified = new Date().toISOString();

  const localizedUrl = (locale: "de" | "en", path: string) => {
    const normalizedPath = path === "/" ? "" : path;
    return locale === "en"
      ? `${baseUrl}/en${normalizedPath}`
      : `${baseUrl}${normalizedPath}`;
  };

  // Generate URLs for all locales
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

  // Generate URLs for all project pages
  const projectUrls = locales.flatMap((locale) =>
    projectSlugs.map((slug) => ({
      url: localizedUrl(locale as "de" | "en", `/projects/${slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          de: localizedUrl("de", `/projects/${slug}`),
          en: localizedUrl("en", `/projects/${slug}`),
        },
      },
    })),
  );

  return [...localeUrls, ...projectUrls];
}
