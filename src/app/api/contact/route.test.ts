import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "./route";
import { issueFormToken } from "./protection";

const { mockSend } = vi.hoisted(() => ({ mockSend: vi.fn() }));

vi.mock("resend", () => ({
  Resend: class {
    emails = { send: mockSend };
  },
}));

const ORIGINAL_ENV = { ...process.env };
const NOW = new Date("2026-06-01T12:00:00Z").getTime();

type Overrides = {
  headers?: Record<string, string | null>;
  rawBody?: string;
};

let clientCounter = 0;

function post(body: unknown, { headers = {}, rawBody }: Overrides = {}) {
  const merged: Record<string, string | null> = {
    "Content-Type": "application/json",
    Origin: "http://localhost",
    Host: "localhost",
    "x-forwarded-for": `10.0.0.${++clientCounter}`,
    ...headers,
  };
  for (const key of Object.keys(merged))
    if (merged[key] === null) delete merged[key];
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: merged as Record<string, string>,
    body: rawBody ?? JSON.stringify(body),
  });
}

/** A token that is old enough to pass the "not instantly" check. */
function oldToken() {
  return issueFormToken(NOW - 10_000)!;
}

function validBody(overrides: Record<string, unknown> = {}) {
  return {
    name: "Jane Doe",
    email: "jane@example.com",
    message: `Hello there ${Math.random()}`,
    token: oldToken(),
    ...overrides,
  };
}

function configureMailEnv() {
  process.env.RESEND_API_KEY = "test-key";
  process.env.CONTACT_TO_EMAIL = "owner@example.com";
  process.env.CONTACT_FROM_EMAIL = "website@example.com";
}

describe("contact API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(NOW);
    process.env = { ...ORIGINAL_ENV };
    configureMailEnv();
    mockSend.mockResolvedValue({ error: null });
  });

  afterEach(() => {
    vi.useRealTimers();
    process.env = ORIGINAL_ENV;
  });

  describe("GET (form token)", () => {
    it("issues a token to same-origin requests", async () => {
      const response = await GET(
        new Request("http://localhost/api/contact", {
          headers: { Origin: "http://localhost", Host: "localhost" },
        }),
      );
      expect(response.status).toBe(200);
      expect(response.headers.get("Cache-Control")).toBe("no-store");
      expect(response.headers.get("X-Robots-Tag")).toContain("noindex");
      const { token } = await response.json();
      expect(token).toMatch(/^\d+\.[\w-]+\.[\w-]+$/);
    });

    it("refuses requests without a matching origin", async () => {
      const response = await GET(new Request("http://localhost/api/contact"));
      expect(response.status).toBe(403);
    });

    it("accepts a same-origin Referer when Origin and Sec-Fetch are missing", async () => {
      const ours = await GET(
        new Request("http://localhost/api/contact", {
          headers: { Referer: "http://localhost/#kontakt", Host: "localhost" },
        }),
      );
      expect(ours.status).toBe(200);

      const foreign = await GET(
        new Request("http://localhost/api/contact", {
          headers: { Referer: "https://evil.example/", Host: "localhost" },
        }),
      );
      expect(foreign.status).toBe(403);
    });
  });

  describe("POST", () => {
    it("sends a sanitized mail for a valid submission", async () => {
      const response = await POST(
        post(
          validBody({
            name: "<Jane>",
            message: "Hello\n<script>alert('x')</script>",
          }),
        ),
      );

      expect(response.status).toBe(200);
      await expect(response.json()).resolves.toEqual({ ok: true });
      const payload = mockSend.mock.calls[0][0] as {
        html: string;
        text: string;
      };
      expect(payload.text).toContain("<script>alert('x')</script>");
      expect(payload.html).toContain(
        "&lt;script&gt;alert(&#39;x&#39;)&lt;/script&gt;",
      );
      expect(payload.html).toContain("&lt;Jane&gt;");
    });

    it("rejects cross-origin and origin-less posts", async () => {
      const crossSite = await POST(
        post(validBody(), { headers: { Origin: "https://evil.example" } }),
      );
      const noOrigin = await POST(
        post(validBody(), { headers: { Origin: null } }),
      );
      expect(crossSite.status).toBe(403);
      expect(noOrigin.status).toBe(403);
      expect(mockSend).not.toHaveBeenCalled();
    });

    it("rejects non-JSON content and oversized bodies", async () => {
      const wrongType = await POST(
        post(validBody(), { headers: { "Content-Type": "text/plain" } }),
      );
      const huge = await POST(post(null, { rawBody: "x".repeat(9_000) }));
      expect(wrongType.status).toBe(415);
      expect(huge.status).toBe(413);
    });

    it("returns 400 for malformed JSON or non-object bodies", async () => {
      const bad = await POST(post(null, { rawBody: "not-json" }));
      const array = await POST(post([1, 2, 3]));
      expect(bad.status).toBe(400);
      await expect(bad.json()).resolves.toEqual({
        error: "Invalid request payload.",
      });
      expect(array.status).toBe(400);
    });

    it("silently accepts but drops honeypot submissions", async () => {
      const response = await POST(
        post(validBody({ website: "https://spam.example" })),
      );
      expect(response.status).toBe(200);
      await expect(response.json()).resolves.toEqual({ ok: true });
      expect(mockSend).not.toHaveBeenCalled();
    });

    it("requires a valid token", async () => {
      const missing = await POST(post(validBody({ token: undefined })));
      const forged = await POST(
        post(validBody({ token: `${NOW - 10_000}.abc.forged` })),
      );
      expect(missing.status).toBe(400);
      expect(forged.status).toBe(400);
      expect(mockSend).not.toHaveBeenCalled();
    });

    it("rejects tokens that are too fresh, expired, or already used", async () => {
      const tooFast = await POST(
        post(validBody({ token: issueFormToken(NOW - 500) })),
      );
      expect(tooFast.status).toBe(429);

      const expired = await POST(
        post(validBody({ token: issueFormToken(NOW - 3 * 60 * 60 * 1000) })),
      );
      expect(expired.status).toBe(400);

      const token = oldToken();
      const first = await POST(post(validBody({ token })));
      const replay = await POST(post(validBody({ token })));
      expect(first.status).toBe(200);
      expect(replay.status).toBe(400);
      expect(mockSend).toHaveBeenCalledTimes(1);
    });

    it("validates field types, lengths, format and control characters", async () => {
      const cases: Array<Record<string, unknown>> = [
        { name: 42 },
        { name: "" },
        { email: "not-an-email" },
        { name: "x".repeat(101) },
        { message: "x".repeat(1501) },
        { name: "Jane\r\nBcc: victim@example.com" },
        { email: "a@b.de\nBcc: victim@example.com" },
      ];
      for (const overrides of cases) {
        const response = await POST(post(validBody(overrides)));
        expect(response.status, JSON.stringify(overrides)).toBe(400);
      }
      expect(mockSend).not.toHaveBeenCalled();
    });

    it("rate limits a single client", async () => {
      const headers = { "x-forwarded-for": "203.0.113.9" };
      const statuses: number[] = [];
      for (let i = 0; i < 5; i++) {
        const response = await POST(post(validBody(), { headers }));
        statuses.push(response.status);
      }
      expect(statuses).toEqual([200, 200, 200, 429, 429]);
      expect(mockSend).toHaveBeenCalledTimes(3);
    });

    it("silently drops link spam and repeated messages", async () => {
      const spam = await POST(
        post(
          validBody({
            message: "see http://a.example http://b.example http://c.example",
          }),
        ),
      );
      expect(spam.status).toBe(200);

      const body = validBody({ message: "Same message" });
      const a = await POST(post(body));
      const b = await POST(post(validBody({ message: "Same message" })));
      expect([a.status, b.status]).toEqual([200, 200]);
      expect(mockSend).toHaveBeenCalledTimes(1);
    });

    it("returns 503 when the mail service is not configured", async () => {
      delete process.env.RESEND_API_KEY;
      delete process.env.CONTACT_TO_EMAIL;
      delete process.env.CONTACT_FROM_EMAIL;
      process.env.CONTACT_TOKEN_SECRET = "secret";

      const token = issueFormToken(NOW - 10_000);
      const response = await POST(post(validBody({ token })));
      expect(response.status).toBe(503);
      await expect(response.json()).resolves.toEqual({
        error: "Mail service is not configured yet.",
      });
    });

    it("returns 502 when the provider fails, and allows a retry", async () => {
      mockSend.mockResolvedValueOnce({ error: { message: "provider down" } });
      const body = { message: "Retry me please" };

      const failed = await POST(post(validBody(body)));
      expect(failed.status).toBe(502);
      await expect(failed.json()).resolves.toEqual({
        error: "Mail could not be sent. Please try again later.",
      });

      const retry = await POST(
        post(validBody(body), {
          headers: { "x-forwarded-for": "198.51.100.7" },
        }),
      );
      expect(retry.status).toBe(200);
      expect(mockSend).toHaveBeenCalledTimes(2);
    });
  });
});
