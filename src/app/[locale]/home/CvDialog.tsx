import { FormEvent, useEffect, useState } from "react";
import styles from "../HomePage.module.css";
import { cn } from "./utils";
import type { CvFormErrors, HomePageTranslations } from "./types";

type CvDialogProps = {
  page: HomePageTranslations;
  open: boolean;
  onClose: () => void;
};

export function CvDialog({ page, open, onClose }: CvDialogProps) {
  const [requestName, setRequestName] = useState("");
  const [requestEmail, setRequestEmail] = useState("");
  const [requestMessage, setRequestMessage] = useState("");
  const [requestErrors, setRequestErrors] = useState<CvFormErrors>({});
  const [requestSent, setRequestSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    setRequestErrors({});
    setRequestSent(false);
  }, [open]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = requestName.trim();
    const trimmedEmail = requestEmail.trim();
    const nextErrors: CvFormErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName) {
      nextErrors.name = "Bitte gib deinen Namen ein.";
    }

    if (!trimmedEmail) {
      nextErrors.email = "Bitte gib deine E-Mail-Adresse ein.";
    } else if (!emailPattern.test(trimmedEmail)) {
      nextErrors.email = "Bitte gib eine gültige E-Mail-Adresse ein.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setRequestErrors(nextErrors);
      return;
    }

    setRequestErrors({});
    setRequestSent(true);
  };

  if (!open) return null;

  return (
    <div
      className={styles.cvDialogBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-dialog-title"
      aria-describedby="cv-dialog-copy"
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
          aria-label={page.cvDialog.closeLabel}
        >
          ×
        </button>
        <div className={styles.dialogHeader}>
          <div className={styles.dialogHeaderMeta}>
            <span className={styles.dot}></span>
            <p className={styles.eyebrow}>{page.cvDialog.title}</p>
          </div>
          <h2 id="cv-dialog-title">{page.cvDialog.heading}</h2>
        </div>
        <p className={styles.dialogCopy} id="cv-dialog-copy">
          {page.cvDialog.copy}
        </p>

        <form className={styles.cvForm} onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label htmlFor="cv-name">{page.cvDialog.nameLabel}</label>
            <input
              id="cv-name"
              name="cv-name"
              type="text"
              required
              value={requestName}
              onChange={(event) => setRequestName(event.target.value)}
              placeholder={page.cvDialog.namePlaceholder}
              autoComplete="name"
              aria-invalid={Boolean(requestErrors.name)}
              aria-describedby={requestErrors.name ? "name-error" : "cv-help"}
            />
            {requestErrors.name ? (
              <span className={styles.fieldError} id="name-error">
                {requestErrors.name}
              </span>
            ) : null}
          </div>

          <div className={styles.field}>
            <label htmlFor="cv-email">{page.cvDialog.emailLabel}</label>
            <input
              id="cv-email"
              name="cv-email"
              type="email"
              required
              value={requestEmail}
              onChange={(event) => setRequestEmail(event.target.value)}
              placeholder={page.cvDialog.emailPlaceholder}
              autoComplete="email"
              aria-invalid={Boolean(requestErrors.email)}
              aria-describedby={requestErrors.email ? "email-error" : "cv-help"}
            />
            {requestErrors.email ? (
              <span className={styles.fieldError} id="email-error">
                {requestErrors.email}
              </span>
            ) : null}
          </div>

          <div className={styles.field}>
            <label htmlFor="cv-message">{page.cvDialog.messageLabel}</label>
            <textarea
              id="cv-message"
              name="cv-message"
              required
              value={requestMessage}
              onChange={(event) => setRequestMessage(event.target.value)}
              placeholder={page.cvDialog.messagePlaceholder}
              rows={4}
            />
          </div>

          <div className={styles.dialogActions}>
            <button
              type="button"
              className={cn(styles.btn, styles.btnGhost)}
              onClick={onClose}
            >
              {page.cvDialog.cancel}
            </button>
            <button type="submit" className={cn(styles.btn, styles.btnPrimary)}>
              {requestSent
                ? page.cvDialog.submittedState
                : page.cvDialog.submit}
            </button>
          </div>

          {requestSent ? (
            <p
              className={styles.dialogSuccess}
              role="status"
              aria-live="polite"
            >
              {page.cvDialog.success}
            </p>
          ) : null}
        </form>
      </div>
    </div>
  );
}
