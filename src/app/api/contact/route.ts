import { NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
  website?: string;
  formStartedAt?: number;
  submittedAt?: number;
}

export const runtime = "nodejs";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  const body = (await request
    .json()
    .catch(() => null)) as ContactPayload | null;

  if (!body) {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const name = body.name?.trim() || "";
  const email = body.email?.trim() || "";
  const message = body.message?.trim() || "";

  // Honeypot trap: bots often fill all fields.
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Missing required fields." },
      { status: 400 },
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { error: "Invalid email format." },
      { status: 400 },
    );
  }

  if (message.length > 1500) {
    return NextResponse.json(
      { error: "Message is too long." },
      { status: 400 },
    );
  }

  const minIntervalMs = Number(process.env.CONTACT_MIN_INTERVAL_MS || "8000");
  if (
    typeof body.formStartedAt === "number" &&
    typeof body.submittedAt === "number" &&
    body.submittedAt - body.formStartedAt < minIntervalMs
  ) {
    return NextResponse.json(
      { error: "Submission blocked by spam protection." },
      { status: 429 },
    );
  }

  if (
    !process.env.RESEND_API_KEY ||
    !process.env.CONTACT_TO_EMAIL ||
    !process.env.CONTACT_FROM_EMAIL
  ) {
    return NextResponse.json(
      { error: "Mail service is not configured yet." },
      { status: 503 },
    );
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  const subject = `Kontaktanfrage von ${name}`;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: toEmail,
    subject,
    replyTo: email,
    text: [`Name: ${name}`, `E-Mail: ${email}`, "", message].join("\n"),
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
    return NextResponse.json(
      { error: "Mail could not be sent. Please try again later." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
