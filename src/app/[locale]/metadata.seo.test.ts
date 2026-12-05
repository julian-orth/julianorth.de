import { describe, expect, it } from "vitest";
import { generateMetadata as generateLocaleMetadata } from "./layout";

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
});
