import { FormEvent, useEffect, useState } from "react";
import { CheckCircle2, LoaderCircle, SendHorizontal } from "lucide-react";
import styles from "../HomePage.module.css";
import { cn } from "./utils";
import type { ContactFormErrors, HomePageTranslations } from "./types";

const CONTACT_CLICK_INTERVAL_MS = 8000;

type ContactDialogProps = {
  page: HomePageTranslations;
  open: boolean;
  onClose: () => void;
};

export function ContactDialog({ page, open, onClose }: ContactDialogProps) {
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactHoney, setContactHoney] = useState("");
  const [contactErrors, setContactErrors] = useState<ContactFormErrors>({});
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [contactFormStartedAt] = useState(() => Date.now());
  const [lastContactSubmitAt, setLastContactSubmitAt] = useState<number | null>(
    null,
  );

  useEffect(() => {
    if (!open) return;
    setContactErrors({});
    setContactSent(false);
  }, [open]);

  const restartContactForm = () => {
    setContactName("");
    setContactEmail("");
    setContactMessage("");
    setContactHoney("");
    setContactErrors({});
    setContactSent(false);
    setContactSubmitting(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = contactName.trim();
    const trimmedEmail = contactEmail.trim();
    const trimmedMessage = contactMessage.trim();
    const nextErrors: ContactFormErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const now = Date.now();

    if (
      lastContactSubmitAt &&
      now - lastContactSubmitAt < CONTACT_CLICK_INTERVAL_MS
    ) {
      nextErrors.form = page.contact.form.errors.tooFast;
    }

    if (!trimmedName) {
      nextErrors.name = page.contact.form.errors.nameRequired;
    }

    if (!trimmedEmail) {
      nextErrors.email = page.contact.form.errors.emailRequired;
    } else if (!emailPattern.test(trimmedEmail)) {
      nextErrors.email = page.contact.form.errors.invalidEmail;
    }

    if (!trimmedMessage) {
      nextErrors.message = page.contact.form.errors.messageRequired;
    } else if (trimmedMessage.length > 1500) {
      nextErrors.message = page.contact.form.errors.messageTooLong;
    }

    if (Object.keys(nextErrors).length > 0) {
      setContactErrors(nextErrors);
      return;
    }

    setContactErrors({});
    setContactSent(false);
    setContactSubmitting(true);
    setLastContactSubmitAt(now);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          website: contactHoney,
          formStartedAt: contactFormStartedAt,
          submittedAt: now,
        }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;

        setContactErrors({
          form: payload?.error || page.contact.form.error,
        });
        return;
      }

      setContactName("");
      setContactEmail("");
      setContactMessage("");
      setContactHoney("");
      setContactSent(true);
    } catch {
      setContactErrors({ form: page.contact.form.error });
    } finally {
      setContactSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className={styles.cvDialogBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-dialog-title"
      aria-describedby="contact-dialog-copy"
      onClick={onClose}
    >
      <div
        className={styles.cvDialog}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className={styles.dialogClose}
          onClick={onClose}
          aria-label={page.contactDialog.closeLabel}
        >
          ×
        </button>
        <div className={styles.dialogHeader}>
          <div className={styles.dialogHeaderMeta}>
            <span className={styles.dot}></span>
            <p className={styles.eyebrow}>{page.contactDialog.title}</p>
          </div>
          <h2 id="contact-dialog-title">{page.contactDialog.heading}</h2>
        </div>
        <p className={styles.dialogCopy} id="contact-dialog-copy">
          {page.contactDialog.copy}
        </p>

        {!contactSent ? (
          <form className={styles.cvForm} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="contact-name">
                {page.contact.form.nameLabel}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={contactName}
                onChange={(event) => setContactName(event.target.value)}
                placeholder={page.contact.form.namePlaceholder}
                autoComplete="name"
                aria-invalid={Boolean(contactErrors.name)}
                aria-describedby={
                  contactErrors.name ? "contact-name-error" : undefined
                }
              />
              {contactErrors.name ? (
                <span className={styles.fieldError} id="contact-name-error">
                  {contactErrors.name}
                </span>
              ) : null}
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-email">
                {page.contact.form.emailLabel}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={contactEmail}
                onChange={(event) => setContactEmail(event.target.value)}
                placeholder={page.contact.form.emailPlaceholder}
                autoComplete="email"
                aria-invalid={Boolean(contactErrors.email)}
                aria-describedby={
                  contactErrors.email ? "contact-email-error" : undefined
                }
              />
              {contactErrors.email ? (
                <span className={styles.fieldError} id="contact-email-error">
                  {contactErrors.email}
                </span>
              ) : null}
            </div>

            <div
              className={cn(styles.field, styles.fieldHoneypot)}
              aria-hidden="true"
            >
              <label htmlFor="contact-website">
                {page.contact.form.honeypotLabel}
              </label>
              <input
                id="contact-website"
                name="website"
                type="text"
                autoComplete="off"
                tabIndex={-1}
                value={contactHoney}
                onChange={(event) => setContactHoney(event.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-message">
                {page.contact.form.messageLabel}
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                value={contactMessage}
                onChange={(event) => setContactMessage(event.target.value)}
                placeholder={page.contact.form.messagePlaceholder}
                rows={5}
                aria-invalid={Boolean(contactErrors.message)}
                aria-describedby={
                  contactErrors.message ? "contact-message-error" : undefined
                }
              />
              {contactErrors.message ? (
                <span className={styles.fieldError} id="contact-message-error">
                  {contactErrors.message}
                </span>
              ) : null}
            </div>

            <div
              className={cn(styles.dialogActions, styles.contactDialogActions)}
            >
              <button
                type="button"
                className={cn(styles.btn, styles.btnGhost)}
                onClick={onClose}
              >
                {page.contactDialog.cancel}
              </button>
              <button
                type="submit"
                className={cn(
                  styles.btn,
                  styles.btnPrimary,
                  styles.contactSubmit,
                  contactSubmitting && styles.isSending,
                )}
                disabled={contactSubmitting}
                aria-busy={contactSubmitting}
              >
                {contactSubmitting ? (
                  <>
                    <span className={styles.contactSubmitLabel}>
                      {page.contact.form.sending}
                    </span>
                    <LoaderCircle
                      className={styles.contactSubmitSpinner}
                      size={16}
                      aria-hidden="true"
                    />
                  </>
                ) : (
                  <>
                    <span className={styles.contactSubmitLabel}>
                      {page.contact.form.submit}
                    </span>
                    <SendHorizontal
                      className={styles.contactSubmitIcon}
                      size={16}
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>
            </div>

            {contactErrors.form ? (
              <p
                className={cn(styles.contactStatus, styles.contactStatusError)}
                role="alert"
              >
                {contactErrors.form}
              </p>
            ) : null}
          </form>
        ) : (
          <>
            <div
              className={styles.contactSuccessPanel}
              role="status"
              aria-live="polite"
            >
              <div className={styles.contactSuccessIconWrap}>
                <CheckCircle2
                  className={styles.contactSuccessIcon}
                  size={34}
                  aria-hidden="true"
                />
              </div>
              <div className={styles.contactSuccessCopy}>
                <p className={styles.contactSuccessTitle}>
                  {page.contact.form.successTitle}
                </p>
                <p className={styles.contactSuccessText}>
                  {page.contact.form.success}
                </p>
              </div>
            </div>

            <div
              className={cn(styles.dialogActions, styles.contactDialogActions)}
            >
              <button
                type="button"
                className={cn(styles.btn, styles.btnGhost)}
                onClick={onClose}
              >
                {page.contactDialog.closeLabel}
              </button>
              <button
                type="button"
                className={cn(styles.btn, styles.btnPrimary)}
                onClick={restartContactForm}
              >
                {page.contact.form.newMessage}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
