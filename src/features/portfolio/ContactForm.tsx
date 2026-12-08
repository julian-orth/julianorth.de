"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { ArrowRight, CircleCheck, LoaderCircle, Lock } from "lucide-react";
import type { Translations } from "@/i18n";
import styles from "./ContactPanel.module.css";

const MIN_SUBMIT_INTERVAL_MS = 8000;
// The server rejects tokens younger than this; wait it out instead of failing.
const TOKEN_MIN_AGE_MS = 3200;
// Tokens expire server-side after two hours.
const TOKEN_MAX_AGE_MS = 100 * 60 * 1000;
// Slightly longer than the drawer slide (0.75s), so the reset is never seen.
const RESET_DELAY_MS = 900;
const MAX_MESSAGE_LENGTH = 1500;
const FIELD_ORDER: FieldName[] = ["name", "email", "message"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldName = "name" | "email" | "message";

type FieldErrors = Partial<Record<FieldName | "form", string>>;

type ContactFormProps = {
  /** Whether the drawer is open; the form clears itself once it has closed. */
  open: boolean;
  t: Translations["contact"]["form"];
};

/** Scrolls the nearest scrolling ancestor so `element` starts at its top. */
function scrollIntoViewTop(element: HTMLElement) {
  let scroller = element.parentElement;
  while (
    scroller &&
    !/(auto|scroll)/.test(getComputedStyle(scroller).overflowY)
  ) {
    scroller = scroller.parentElement;
  }
  if (!scroller) return;
  const offset =
    element.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
  if (offset >= 0) return;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  scroller.scrollTo({
    top: Math.max(0, scroller.scrollTop + offset - 16),
    behavior: reduceMotion ? "auto" : "smooth",
  });
}

/** A signed token proving this form was loaded; fetched when first needed. */
async function fetchToken(): Promise<{ value: string; at: number } | null> {
  try {
    const response = await fetch("/api/contact", { cache: "no-store" });
    if (!response.ok) return null;
    const { token } = (await response.json()) as { token?: string };
    return token ? { value: token, at: Date.now() } : null;
  } catch {
    return null;
  }
}

export function ContactForm({ open, t }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const tokenRef = useRef<{ value: string; at: number } | null>(null);
  const tokenRequestRef = useRef<Promise<void> | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [lastSubmitAt, setLastSubmitAt] = useState<number | null>(null);
  // Bumped on every clear: the fields are rebuilt, so no browser state such
  // as the autofill highlight survives into the next visit of the form.
  const [formKey, setFormKey] = useState(0);

  const clear = () => {
    setFormKey((key) => key + 1);
    setName("");
    setEmail("");
    setMessage("");
    setHoneypot("");
    setErrors({});
    setSent(false);
  };

  useEffect(() => {
    if (open) return;
    const timer = setTimeout(clear, RESET_DELAY_MS);
    return () => clearTimeout(timer);
  }, [open]);

  const reset = () => {
    clear();
    requestAnimationFrame(() =>
      formRef.current
        ?.querySelector<HTMLElement>("#contact-name")
        ?.focus({ preventScroll: true }),
    );
  };

  const values: Record<FieldName, string> = { name, email, message };

  // Return in a single-line field moves on instead of submitting early.
  const focusNextOnEnter = (
    event: KeyboardEvent<HTMLInputElement>,
    nextId: string,
  ) => {
    if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
    event.preventDefault();
    formRef.current?.querySelector<HTMLElement>(`#${nextId}`)?.focus();
  };

  const validateField = (
    field: FieldName,
    value: string,
  ): string | undefined => {
    const trimmed = value.trim();
    switch (field) {
      case "name":
        return trimmed ? undefined : t.errors.nameRequired;
      case "email":
        if (!trimmed) return t.errors.emailRequired;
        return EMAIL_PATTERN.test(trimmed) ? undefined : t.errors.invalidEmail;
      case "message":
        if (!trimmed) return t.errors.messageRequired;
        return trimmed.length > MAX_MESSAGE_LENGTH
          ? t.errors.messageTooLong
          : undefined;
    }
  };

  const setFieldError = (field: FieldName, error: string | undefined) =>
    setErrors((current) => {
      if (current[field] === error) return current;
      const next = { ...current };
      if (error) next[field] = error;
      else delete next[field];
      return next;
    });

  // Validate when the user leaves a field, not while they are still typing.
  const handleBlur = (field: FieldName) =>
    setFieldError(field, validateField(field, values[field]));

  // Once a field shows an error, re-check as the user fixes it so the
  // message disappears as soon as the problem is gone.
  const handleChange = (field: FieldName, value: string) => {
    if (errors[field]) setFieldError(field, validateField(field, value));
  };

  const validateAll = (now: number): FieldErrors => {
    const next: FieldErrors = {};
    if (lastSubmitAt && now - lastSubmitAt < MIN_SUBMIT_INTERVAL_MS) {
      next.form = t.errors.tooFast;
    }
    for (const field of FIELD_ORDER) {
      const error = validateField(field, values[field]);
      if (error) next[field] = error;
    }
    return next;
  };

  // Warm the token up as soon as the user starts engaging with the form, so
  // it is old enough by the time they press send.
  const prepareToken = () => {
    const current = tokenRef.current;
    if (current && Date.now() - current.at < TOKEN_MAX_AGE_MS) return;
    // Share one request between the focus handler and the submit handler.
    tokenRequestRef.current ??= fetchToken()
      .then((token) => {
        tokenRef.current = token;
      })
      .finally(() => {
        tokenRequestRef.current = null;
      });
    return tokenRequestRef.current;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const now = Date.now();
    const nextErrors = validateAll(now);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      // Send keyboard and screen-reader users to the first problem.
      const first = FIELD_ORDER.find((field) => nextErrors[field]);
      if (first)
        formRef.current
          ?.querySelector<HTMLElement>(`#contact-${first}`)
          ?.focus();
      return;
    }

    setErrors({});
    setSubmitting(true);
    setLastSubmitAt(now);

    try {
      await prepareToken();
      const token = tokenRef.current;
      if (!token) {
        setErrors({ form: t.error });
        return;
      }
      const wait = TOKEN_MIN_AGE_MS - (Date.now() - token.at);
      if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website: honeypot,
          token: token.value,
        }),
      });

      tokenRef.current = null;

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        setErrors({ form: payload?.error || t.error });
        return;
      }

      setSent(true);
      // The submit button is about to become inert; keep focus in the dialog
      // flow by moving it to the confirmation. The confirmation takes the
      // form's place at its top, which may be scrolled out of view on a
      // phone, so the drawer scrolls back up to it.
      requestAnimationFrame(() => {
        const success = successRef.current;
        if (!success) return;
        success.focus({ preventScroll: true });
        scrollIntoViewTop(success);
      });
    } catch {
      tokenRef.current = null;
      setErrors({ form: t.error });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.formStack} data-state={sent ? "sent" : "form"}>
      <form
        key={formKey}
        ref={formRef}
        className={styles.form}
        onSubmit={handleSubmit}
        noValidate
        // WebMCP: describes the form as a tool for AI agents. No auto-submit,
        // so a person still confirms before anything is sent.
        toolname="contact_julian_orth"
        tooldescription="Send a message to Julian Orth, frontend engineer in Munich, e.g. a project inquiry or job offer. He replies by email."
        onFocusCapture={() => void prepareToken()}
        inert={sent}
        aria-hidden={sent}
      >
        <div className={styles.fieldRow}>
          <Field
            id="contact-name"
            label={t.nameLabel}
            error={errors.name}
            input={
              <input
                id="contact-name"
                name="name"
                type="text"
                toolparamdescription="Full name of the sender."
                className={styles.input}
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  handleChange("name", event.target.value);
                }}
                onBlur={() => handleBlur("name")}
                placeholder={t.namePlaceholder}
                autoComplete="name"
                enterKeyHint="next"
                onKeyDown={(event) => focusNextOnEnter(event, "contact-email")}
                required
                readOnly={submitting}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={
                  errors.name ? "contact-name-error" : undefined
                }
              />
            }
          />
          <Field
            id="contact-email"
            label={t.emailLabel}
            error={errors.email}
            input={
              <input
                id="contact-email"
                name="email"
                type="email"
                toolparamdescription="Email address Julian should reply to."
                className={styles.input}
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  handleChange("email", event.target.value);
                }}
                onBlur={() => handleBlur("email")}
                placeholder={t.emailPlaceholder}
                autoComplete="email"
                enterKeyHint="next"
                onKeyDown={(event) =>
                  focusNextOnEnter(event, "contact-message")
                }
                required
                readOnly={submitting}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "contact-email-error" : undefined
                }
              />
            }
          />
        </div>

        {/* Honeypot: invisible to people, tempting to bots. Inert, so the
            iOS keyboard's previous/next arrows never land on it. */}
        <div className={styles.honeypot} aria-hidden="true" inert>
          <label htmlFor="contact-website">{t.honeypotLabel}</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            toolparamdescription="Spam trap. Always leave empty."
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        <Field
          id="contact-message"
          label={t.messageLabel}
          error={errors.message}
          hint={
            <span
              className={`${styles.counter} ${
                message.length > MAX_MESSAGE_LENGTH ? styles.counterOver : ""
              }`}
            >
              {message.length} / {MAX_MESSAGE_LENGTH}
            </span>
          }
          input={
            <textarea
              id="contact-message"
              name="message"
              toolparamdescription="The message itself (max. 1500 characters), in German or English."
              className={styles.input}
              rows={4}
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                handleChange("message", event.target.value);
              }}
              onBlur={() => handleBlur("message")}
              placeholder={t.messagePlaceholder}
              required
              readOnly={submitting}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message
                  ? "contact-message-error"
                  : "contact-message-count"
              }
            />
          }
        />

        <div className={styles.submitRow}>
          <p className={styles.privacyNote}>
            <Lock size={14} strokeWidth={2.2} aria-hidden="true" />
            {t.privacyNote}
          </p>
          <button
            type="submit"
            className={styles.submit}
            aria-disabled={submitting}
            aria-busy={submitting}
          >
            {submitting ? t.sending : t.submit}
            {submitting ? (
              <LoaderCircle
                className={styles.spinner}
                size={18}
                aria-hidden="true"
              />
            ) : (
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>

        {errors.form ? (
          <p className={styles.formError} role="alert">
            {errors.form}
          </p>
        ) : null}
      </form>

      <div
        className={styles.success}
        role="status"
        tabIndex={-1}
        ref={successRef}
        inert={!sent}
        aria-hidden={!sent}
      >
        {sent ? (
          <>
            <CircleCheck size={40} strokeWidth={2.2} aria-hidden="true" />
            <p className={styles.successTitle}>{t.successTitle}</p>
            <p>{t.success}</p>
            <button type="button" className={styles.textButton} onClick={reset}>
              {t.newMessage}
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  input: React.ReactNode;
  /** Shown top right inside the field, e.g. a character counter. */
  hint?: React.ReactNode;
};

function Field({ id, label, error, input, hint }: FieldProps) {
  return (
    <div className={styles.field}>
      {/* The whole box is the field: label and input share one frame. */}
      <div className={styles.control} data-field>
        <div className={styles.fieldHeader}>
          <label htmlFor={id} className={styles.label}>
            {label}
          </label>
          {hint ? (
            <span id={`${id}-count`} className={styles.fieldHint}>
              {hint}
            </span>
          ) : null}
        </div>
        {input}
      </div>
      {error ? (
        <span id={`${id}-error`} className={styles.fieldError}>
          {error}
        </span>
      ) : null}
    </div>
  );
}
