import {
  beforeAll,
  beforeEach,
  afterAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import { POST } from "./route";

const { mockSend } = vi.hoisted(() => ({
  mockSend: vi.fn(),
}));

vi.mock("resend", () => ({
  Resend: class {
    emails = {
      send: mockSend,
    };
  },
}));

const ORIGINAL_ENV = { ...process.env };

function createRequest(body: unknown) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
}

function configureMailEnv() {
  process.env.RESEND_API_KEY = "test-key";
  process.env.CONTACT_TO_EMAIL = "owner@example.com";
  process.env.CONTACT_FROM_EMAIL = "website@example.com";
  process.env.CONTACT_MIN_INTERVAL_MS = "8000";
}

describe("POST /api/contact", () => {
  beforeAll(() => {
    vi.stubEnv("NODE_ENV", "test");
  });

  beforeEach(() => {
    vi.clearAllMocks();
    process.env = { ...ORIGINAL_ENV };
  });

  afterAll(() => {
    process.env = ORIGINAL_ENV;
  });

  it("returns 400 for invalid payload", async () => {
    const request = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: "not-json",
    });

    const response = await POST(request);

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      error: "Invalid request payload.",
    });
  });

  it("short-circuits honeypot submissions", async () => {
    configureMailEnv();

    const response = await POST(
      createRequest({
        name: "Jane Doe",
        email: "jane@example.com",
        message: "Hello",
        website: "https://spam.example",
      }),
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ ok: true });
    expect(mockSend).not.toHaveBeenCalled();
  });

  it("rejects too-fast submissions", async () => {
    configureMailEnv();

    const response = await POST(
      createRequest({
        name: "Jane Doe",
        email: "jane@example.com",
        message: "Hello",
        formStartedAt: 1_000,
        submittedAt: 2_000,
      }),
    );

    expect(response.status).toBe(429);
    await expect(response.json()).resolves.toEqual({
      error: "Submission blocked by spam protection.",
    });
    expect(mockSend).not.toHaveBeenCalled();
  });

  it("returns 503 when mail service is missing configuration", async () => {
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_TO_EMAIL;
    delete process.env.CONTACT_FROM_EMAIL;

    const response = await POST(
      createRequest({
        name: "Jane Doe",
        email: "jane@example.com",
        message: "Hello",
      }),
    );

    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toEqual({
      error: "Mail service is not configured yet.",
    });
  });

  it("sends sanitized email and returns 200 on success", async () => {
    configureMailEnv();
    mockSend.mockResolvedValue({ error: null });

    const response = await POST(
      createRequest({
        name: "<Jane>",
        email: "jane@example.com",
        message: "Hello\n<script>alert('x')</script>",
        formStartedAt: 1_000,
        submittedAt: 20_000,
      }),
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ ok: true });

    expect(mockSend).toHaveBeenCalledTimes(1);
    const payload = mockSend.mock.calls[0][0] as { html: string; text: string };

    expect(payload.text).toContain("<script>alert('x')</script>");
    expect(payload.html).toContain(
      "&lt;script&gt;alert(&#39;x&#39;)&lt;/script&gt;",
    );
    expect(payload.html).toContain("&lt;Jane&gt;");
  });

  it("returns 502 when resend fails", async () => {
    configureMailEnv();
    mockSend.mockResolvedValue({ error: { message: "provider down" } });

    const response = await POST(
      createRequest({
        name: "Jane Doe",
        email: "jane@example.com",
        message: "Hello",
        formStartedAt: 1_000,
        submittedAt: 20_000,
      }),
    );

    expect(response.status).toBe(502);
    await expect(response.json()).resolves.toEqual({
      error: "Mail could not be sent. Please try again later.",
    });
  });
});
