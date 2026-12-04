import { describe, expect, it } from "vitest";
import { generateMetadata as generateLocaleMetadata } from "./layout";
import { generateMetadata as generateProjectMetadata } from "./projects/[slug]/page";

describe("SEO metadata", () => {
  it("generates canonical and hreflang metadata for english homepage", async () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://julianorth.de";

    const metadata = await generateLocaleMetadata({
      params: Promise.resolve({ locale: "en" }),
    });

    expect(metadata.alternates?.canonical).toBe("/en");
    expect(metadata.alternates?.languages).toEqual({
      de: "/",
      en: "/en",
      "x-default": "/",
    });
    expect(metadata.openGraph?.url).toBe("https://julianorth.de/en");
    expect((metadata.twitter as { card?: string } | null)?.card).toBe(
      "summary_large_image",
    );
  });

  it("sets noindex metadata for unknown project slugs", async () => {
    const metadata = await generateProjectMetadata({
      params: Promise.resolve({ locale: "en", slug: "does-not-exist" }),
    });

    expect(metadata.robots).toEqual({
      index: false,
      follow: false,
    });
  });

  it("includes localized canonical and open graph image for project pages", async () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://julianorth.de";

    const metadata = await generateProjectMetadata({
      params: Promise.resolve({
        locale: "de",
        slug: "ai-movie-recommender",
      }),
    });

    expect(metadata.alternates?.canonical).toBe(
      "/projects/ai-movie-recommender",
    );
    expect(metadata.alternates?.languages).toEqual({
      de: "/projects/ai-movie-recommender",
      en: "/en/projects/ai-movie-recommender",
      "x-default": "/projects/ai-movie-recommender",
    });

    const openGraph = metadata.openGraph;
    if (!openGraph || !("images" in openGraph)) {
      throw new Error("Expected open graph images metadata to be set");
    }

    const ogImage = Array.isArray(openGraph.images)
      ? openGraph.images[0]
      : undefined;

    expect(ogImage).toBeTruthy();
    if (ogImage && typeof ogImage === "object") {
      expect((ogImage as { alt?: string }).alt).toMatch(/preview image/i);
    }
  });
});
