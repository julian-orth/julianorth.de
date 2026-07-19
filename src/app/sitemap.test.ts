import { describe, expect, it } from "vitest";
import sitemap from "./sitemap";

describe("sitemap metadata", () => {
  it("generates localized core routes with alternates", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://julianorth.de";
    const result = sitemap();

    expect(result.length).toBe(10);

    const homeDe = result.find(
      (entry) => entry.url === "https://julianorth.de",
    );
    const homeEn = result.find(
      (entry) => entry.url === "https://julianorth.de/en",
    );

    expect(homeDe).toBeDefined();
    expect(homeEn).toBeDefined();
    expect(homeDe?.alternates?.languages).toEqual({
      de: "https://julianorth.de",
      en: "https://julianorth.de/en",
    });
  });

  it("includes project detail pages for each locale", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://julianorth.de";
    const result = sitemap();

    expect(
      result.some(
        (entry) =>
          entry.url === "https://julianorth.de/projects/ai-movie-recommender",
      ),
    ).toBe(true);

    expect(
      result.some(
        (entry) =>
          entry.url === "https://julianorth.de/en/projects/frontend-toolkit",
      ),
    ).toBe(true);
  });
});
