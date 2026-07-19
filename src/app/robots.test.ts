import { describe, expect, it } from "vitest";
import robots from "./robots";

describe("robots metadata", () => {
  it("returns permissive rules and points to sitemap", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://julianorth.de";

    const result = robots();

    expect(result.rules).toEqual({
      userAgent: "*",
      allow: "/",
      disallow: [],
    });
    expect(result.sitemap).toBe("https://julianorth.de/sitemap.xml");
    expect(result.host).toBe("https://julianorth.de");
  });
});
