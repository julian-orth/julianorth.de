"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck, LoaderCircle } from "lucide-react";
import type { Translations } from "@/i18n";
import styles from "./ContactPanel.module.css";

const MIN_SUBMIT_INTERVAL_MS = 8000;
const MAX_MESSAGE_LENGTH = 1500;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
  form?: string;
};

type ContactFormProps = {
  t: Translations["contact"]["form"];
};

export function ContactForm({ t }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [startedAt] = useState(() => Date.now());
  const [lastSubmitAt, setLastSubmitAt] = useState<number | null>(null);

  const reset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setHoneypot("");
    setErrors({});
    setSent(false);
  };

  const validate = (now: number): FieldErrors => {
    const next: FieldErrors = {};

    if (lastSubmitAt && now - lastSubmitAt < MIN_SUBMIT_INTERVAL_MS) {
      next.form = t.errors.tooFast;
    }
    if (!name.trim()) next.name = t.errors.nameRequired;

    if (!email.trim()) next.email = t.errors.emailRequired;
    else if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = t.errors.invalidEmail;
    }

    if (!message.trim()) next.message = t.errors.messageRequired;
    else if (message.trim().length > MAX_MESSAGE_LENGTH) {
      next.message = t.errors.messageTooLong;
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const now = Date.now();
    const nextErrors = validate(now);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    setLastSubmitAt(now);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website: honeypot,
          formStartedAt: startedAt,
          submittedAt: now,
        }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        setErrors({ form: payload?.error || t.error });
        return;
      }

      setSent(true);
    } catch {
      setErrors({ form: t.error });
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className={styles.success} role="status">
        <CircleCheck size={40} strokeWidth={2.2} aria-hidden="true" />
        <p className={styles.successTitle}>{t.successTitle}</p>
        <p>{t.success}</p>
        <button type="button" className={styles.textButton} onClick={reset}>
          {t.newMessage}
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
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
              className={styles.input}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={t.namePlaceholder}
              autoComplete="name"
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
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
              className={styles.input}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={t.emailPlaceholder}
              autoComplete="email"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "contact-email-error" : undefined
              }
            />
          }
        />
      </div>

      {/* Honeypot: invisible to people, tempting to bots. */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="contact-website">{t.honeypotLabel}</label>
        <input
          id="contact-website"
          name="website"
          type="text"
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
        input={
          <textarea
            id="contact-message"
            name="message"
            className={styles.input}
            rows={5}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={t.messagePlaceholder}
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
          />
        }
      />

      <button
        type="submit"
        className={styles.submit}
        disabled={submitting}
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

      {errors.form ? (
        <p className={styles.formError} role="alert">
          {errors.form}
        </p>
      ) : null}
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  input: React.ReactNode;
};

function Field({ id, label, error, input }: FieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {input}
      {error ? (
        <span id={`${id}-error`} className={styles.fieldError}>
          {error}
        </span>
      ) : null}
    </div>
  );
}
