import {
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";

/**
 * Abuse protection for the contact endpoint. State is kept in memory, which
 * is enough to stop casual scripts and burst traffic; it is per server
 * instance, so a strict global limit would need a shared store (e.g. Redis).
 */

const TOKEN_MIN_AGE_MS = 3_000;
const TOKEN_MAX_AGE_MS = 2 * 60 * 60 * 1000;

export const LIMITS = {
  nameLength: 100,
  emailLength: 254,
  messageLength: 1500,
  bodyBytes: 8 * 1024,
  maxLinks: 2,
  /** Accepted submissions per client in the window. */
  submissionsPerWindow: 3,
  /** Form-token requests per client in the window. */
  tokensPerWindow: 20,
  windowMs: 10 * 60 * 1000,
  /** Overall cap on sent mails, a backstop against distributed floods. */
  globalPerHour: 40,
} as const;

// ---------- Signed, short-lived form token ----------

/**
 * `next dev` without mail credentials (they only exist on Vercel): the form
 * still works end to end, but mails are logged instead of sent.
 */
export function isDevWithoutMail(): boolean {
  return process.env.NODE_ENV === "development" && !process.env.RESEND_API_KEY;
}

function getSecret(): string | null {
  return (
    process.env.CONTACT_TOKEN_SECRET ||
    process.env.RESEND_API_KEY ||
    (isDevWithoutMail() ? "local-dev-only" : null)
  );
}

function sign(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

/** Issued when the form is shown; proves the page was loaded by a client. */
export function issueFormToken(now = Date.now()): string | null {
  const secret = getSecret();
  if (!secret) return null;
  const payload = `${now}.${randomBytes(9).toString("base64url")}`;
  return `${payload}.${sign(payload, secret)}`;
}

export type TokenCheck =
  | { ok: true; nonce: string }
  | { ok: false; reason: "invalid" | "too-fast" | "expired" };

export function verifyFormToken(token: unknown, now = Date.now()): TokenCheck {
  const secret = getSecret();
  if (!secret || typeof token !== "string") {
    return { ok: false, reason: "invalid" };
  }
  const parts = token.split(".");
  if (parts.length !== 3) return { ok: false, reason: "invalid" };

  const [issuedAtRaw, nonce, signature] = parts;
  const expected = sign(`${issuedAtRaw}.${nonce}`, secret);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return { ok: false, reason: "invalid" };
  }

  const age = now - Number(issuedAtRaw);
  if (!Number.isFinite(age) || age < 0) return { ok: false, reason: "invalid" };
  // People need a moment to fill in a form; scripts post instantly.
  if (age < TOKEN_MIN_AGE_MS) return { ok: false, reason: "too-fast" };
  if (age > TOKEN_MAX_AGE_MS) return { ok: false, reason: "expired" };
  return { ok: true, nonce };
}

// ---------- In-memory counters ----------

const usedNonces = new Map<string, number>();
const hits = new Map<string, number[]>();
const seenMessages = new Map<string, number>();
const sentLog: number[] = [];

function prune(map: Map<string, number>, ttl: number, now: number) {
  for (const [key, at] of map) if (now - at > ttl) map.delete(key);
}

/** A token works once. Returns false when it was already used. */
export function consumeNonce(nonce: string, now = Date.now()): boolean {
  prune(usedNonces, TOKEN_MAX_AGE_MS, now);
  if (usedNonces.has(nonce)) return false;
  usedNonces.set(nonce, now);
  return true;
}

/** Sliding-window limiter; records the hit and says whether it is allowed. */
export function allowHit(
  bucket: string,
  limit: number,
  now = Date.now(),
): boolean {
  const recent = (hits.get(bucket) ?? []).filter(
    (at) => now - at < LIMITS.windowMs,
  );
  if (recent.length >= limit) {
    hits.set(bucket, recent);
    return false;
  }
  recent.push(now);
  hits.set(bucket, recent);
  if (hits.size > 5_000) {
    for (const [key, list] of hits) {
      if (!list.some((at) => now - at < LIMITS.windowMs)) hits.delete(key);
    }
  }
  return true;
}

export function allowGlobalSend(now = Date.now()): boolean {
  while (sentLog.length && now - sentLog[0] > 60 * 60 * 1000) sentLog.shift();
  if (sentLog.length >= LIMITS.globalPerHour) return false;
  sentLog.push(now);
  return true;
}

/** True if the same sender/message pair was already accepted recently. */
export function isDuplicate(
  email: string,
  message: string,
  now = Date.now(),
): boolean {
  prune(seenMessages, 60 * 60 * 1000, now);
  const key = createHash("sha256")
    .update(`${email.toLowerCase()}\n${message}`)
    .digest("hex");
  if (seenMessages.has(key)) return true;
  seenMessages.set(key, now);
  return false;
}

/** Lets a sender retry after a failed delivery. */
export function forgetMessage(email: string, message: string) {
  seenMessages.delete(
    createHash("sha256")
      .update(`${email.toLowerCase()}\n${message}`)
      .digest("hex"),
  );
}

// ---------- Request checks ----------

export function getClientId(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip");
  return ip || "unknown";
}

/** Browsers always send Origin on a cross-origin or fetch POST. */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const host =
      request.headers.get("x-forwarded-host") ||
      request.headers.get("host") ||
      new URL(request.url).host;
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/**
 * Fallback for requests without Origin and Sec-Fetch-Site, such as a GET
 * from Safari before 16.4 or from any browser over plain http (a phone
 * testing the dev server on the home network): the Referer of a same-origin
 * fetch names our own host.
 */
export function hasSameOriginReferer(request: Request): boolean {
  const referer = request.headers.get("referer");
  if (!referer) return false;
  try {
    const host =
      request.headers.get("x-forwarded-host") ||
      request.headers.get("host") ||
      new URL(request.url).host;
    return new URL(referer).host === host;
  } catch {
    return false;
  }
}

// ---------- Content checks ----------

/** Control characters (incl. CR/LF) have no place in a name or address. */
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/;

export function hasControlChars(value: string): boolean {
  return CONTROL_CHARS.test(value);
}

export function countLinks(text: string): number {
  return (text.match(/(https?:\/\/|www\.)\S+/gi) ?? []).length;
}
