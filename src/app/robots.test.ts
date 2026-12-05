import { describe, expect, it } from "vitest";
import robots from "./robots";

describe("robots metadata", () => {
  it("allows pages, keeps crawlers off the API and points to the sitemap", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://julianorth.de";

    const result = robots();

    expect(result.rules).toEqual({
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    });
    expect(result.sitemap).toBe("https://julianorth.de/sitemap.xml");
    expect(result.host).toBe("https://julianorth.de");
  });
});
