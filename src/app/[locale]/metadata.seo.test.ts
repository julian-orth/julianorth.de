import { describe, expect, it } from "vitest";
import { generateMetadata as generateLocaleMetadata } from "./layout";
import { generateMetadata as generateImprintMetadata } from "./impressum/page";
import { generateMetadata as generatePrivacyMetadata } from "./datenschutz/page";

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

  it("keeps the legal pages out of search results", async () => {
    for (const generate of [generateImprintMetadata, generatePrivacyMetadata]) {
      for (const locale of ["de", "en"]) {
        const metadata = await generate({
          params: Promise.resolve({ locale }),
        });
        expect(metadata.robots).toEqual({ index: false, follow: true });
      }
    }
  });

  it("lets search engines index the home page", async () => {
    const metadata = await generateLocaleMetadata({
      params: Promise.resolve({ locale: "de" }),
    });
    const robots = metadata.robots as { index?: boolean } | null | undefined;
    expect(robots?.index).not.toBe(false);
  });
});
