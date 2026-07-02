import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://julianorth.de";
  const locales = ["de", "en", "by"];
  const projectSlugs = ["ai-movie-recommender", "frontend-toolkit"];
  const lastModified = new Date();

  // Generate URLs for all locales
  const localeUrls = locales.flatMap((locale) => [
    {
      url: `${baseUrl}/${locale}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 1,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${baseUrl}/${l}`]),
        ),
      },
    },
    {
      url: `${baseUrl}/${locale}/impressum`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.3,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${baseUrl}/${l}/impressum`]),
        ),
      },
    },
    {
      url: `${baseUrl}/${locale}/datenschutz`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.3,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${baseUrl}/${l}/datenschutz`]),
        ),
      },
    },
  ]);

  // Generate URLs for all project pages
  const projectUrls = locales.flatMap((locale) =>
    projectSlugs.map((slug) => ({
      url: `${baseUrl}/${locale}/projects/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${baseUrl}/${l}/projects/${slug}`]),
        ),
      },
    })),
  );

  return [...localeUrls, ...projectUrls];
}
