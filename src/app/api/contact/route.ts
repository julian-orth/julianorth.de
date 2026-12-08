import { NextResponse } from "next/server";
import { Resend } from "resend";

import {
  LIMITS,
  allowGlobalSend,
  allowHit,
  consumeNonce,
  countLinks,
  getClientId,
  hasControlChars,
  hasSameOriginReferer,
  isDevWithoutMail,
  forgetMessage,
  isDuplicate,
  isSameOrigin,
  issueFormToken,
  verifyFormToken,
} from "./protection";

export const runtime = "nodejs";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Never cached and never indexed; also keeps error shapes uniform. */
function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** Hands the form a signed, single-use token when it is displayed. */
export async function GET(request: Request) {
  if (
    !isSameOrigin(request) &&
    request.headers.get("sec-fetch-site") !== "same-origin" &&
    !hasSameOriginReferer(request)
  ) {
    return json({ error: "Forbidden." }, 403);
  }
  if (!allowHit(`token:${getClientId(request)}`, LIMITS.tokensPerWindow)) {
    return json({ error: "Too many requests." }, 429);
  }
  const token = issueFormToken();
  if (!token)
    return json({ error: "Mail service is not configured yet." }, 503);
  return json({ token });
}

export async function POST(request: Request) {
  // Only our own pages may post, and only JSON, and only small bodies.
  if (!isSameOrigin(request)) return json({ error: "Forbidden." }, 403);
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "Invalid request payload." }, 415);
  }

  const raw = await request.text().catch(() => "");
  if (raw.length > LIMITS.bodyBytes) {
    return json({ error: "Invalid request payload." }, 413);
  }

  let body: Record<string, unknown> | null = null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      body = parsed as Record<string, unknown>;
    }
  } catch {
    body = null;
  }
  if (!body) return json({ error: "Invalid request payload." }, 400);

  // Honeypot: a hidden field only bots fill in. Pretend it worked so they
  // don't learn what gave them away.
  if (typeof body.website === "string" && body.website.trim()) {
    return json({ ok: true });
  }

  const { name, email, message } = body;
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string"
  ) {
    return json({ error: "Missing required fields." }, 400);
  }
  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanMessage = message.trim();

  if (!cleanName || !cleanEmail || !cleanMessage) {
    return json({ error: "Missing required fields." }, 400);
  }
  if (
    cleanName.length > LIMITS.nameLength ||
    cleanEmail.length > LIMITS.emailLength ||
    cleanMessage.length > LIMITS.messageLength
  ) {
    return json({ error: "Message is too long." }, 400);
  }
  // Name and address end up in mail headers: no line breaks or controls.
  if (hasControlChars(cleanName) || hasControlChars(cleanEmail)) {
    return json({ error: "Invalid input." }, 400);
  }
  if (!EMAIL_PATTERN.test(cleanEmail)) {
    return json({ error: "Invalid email format." }, 400);
  }

  // Signed token from GET: proves the form was loaded, was open for a human
  // amount of time, and has not been used before.
  const token = verifyFormToken(body.token);
  if (!token.ok) {
    return token.reason === "too-fast"
      ? json({ error: "Submission blocked by spam protection." }, 429)
      : json({ error: "Please reload the page and try again." }, 400);
  }

  const client = getClientId(request);
  if (!allowHit(`send:${client}`, LIMITS.submissionsPerWindow)) {
    return json({ error: "Too many requests. Please try again later." }, 429);
  }
  if (!consumeNonce(token.nonce)) {
    return json({ error: "Please reload the page and try again." }, 400);
  }

  // Spam signatures are dropped silently, like the honeypot.
  if (
    countLinks(`${cleanName} ${cleanMessage}`) > LIMITS.maxLinks ||
    isDuplicate(cleanEmail, cleanMessage)
  ) {
    return json({ ok: true });
  }

  if (isDevWithoutMail()) {
    console.info("[contact] next dev without RESEND_API_KEY, not sent:", {
      name: cleanName,
      email: cleanEmail,
      message: cleanMessage,
    });
    return json({ ok: true });
  }

  if (
    !process.env.RESEND_API_KEY ||
    !process.env.CONTACT_TO_EMAIL ||
    !process.env.CONTACT_FROM_EMAIL
  ) {
    return json({ error: "Mail service is not configured yet." }, 503);
  }
  if (!allowGlobalSend()) {
    return json({ error: "Too many requests. Please try again later." }, 429);
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const subject = `Kontaktanfrage von ${cleanName}`;
  const safeName = escapeHtml(cleanName);
  const safeEmail = escapeHtml(cleanEmail);
  const safeMessage = escapeHtml(cleanMessage).replaceAll("\n", "<br />");

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: toEmail,
    subject,
    replyTo: cleanEmail,
    text: [
      `Name: ${cleanName}`,
      `E-Mail: ${cleanEmail}`,
      "",
      cleanMessage,
    ].join("\n"),
    html: `
      <div style="font-family: Inter, Arial, sans-serif; color: #11131a; line-height: 1.6;">
        <h2 style="margin: 0 0 16px;">Neue Kontaktanfrage</h2>
        <p style="margin: 0 0 8px;"><strong>Name:</strong> ${safeName}</p>
        <p style="margin: 0 0 8px;"><strong>E-Mail:</strong> ${safeEmail}</p>
        <div style="margin-top: 18px; padding: 16px; border: 1px solid #e2e6ee; border-radius: 12px; background: #f6f7fb;">
          <strong>Nachricht</strong>
          <div style="margin-top: 10px; white-space: normal;">${safeMessage}</div>
        </div>
      </div>
    `,
  });

  if (error) {
    console.error("Resend contact send failed:", error);
    forgetMessage(cleanEmail, cleanMessage);
    return json(
      { error: "Mail could not be sent. Please try again later." },
      502,
    );
  }

  return json({ ok: true });
}
