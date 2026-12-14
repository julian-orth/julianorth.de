import { describe, expect, it } from "vitest";
import sitemap from "./sitemap";

describe("sitemap metadata", () => {
  it("lists both home pages with alternates", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://julianorth.de";
    const result = sitemap();

    expect(result.length).toBe(2);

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

  it("lists no separate project pages", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://julianorth.de";
    const result = sitemap();

    expect(result.some((entry) => entry.url.includes("/projects/"))).toBe(
      false,
    );
  });

  it("leaves out the noindex legal pages", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://julianorth.de";
    const urls = sitemap().map((entry) => entry.url);

    expect(urls.some((url) => /impressum|datenschutz/.test(url))).toBe(false);
  });
});
