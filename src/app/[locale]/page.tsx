"use client";

import { FormEvent, useContext, useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  ArrowUpRight,
  LoaderCircle,
  ArrowDownRight,
  FileHeart,
  SendHorizontal,
} from "lucide-react";
import { ProtectedEmail } from "../../components/ProtectedEmail";
import { LocaleContext } from "./LocaleContext";
import styles from "./HomePage.module.css";

const CONTACT_CLICK_INTERVAL_MS = 8000;

export default function Page() {
  const localeContext = useContext(LocaleContext);
  if (!localeContext) throw new Error("LocaleContext not found");
  const { t, locale } = localeContext;
  const [dialogOpen, setDialogOpen] = useState(false);
  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  const [requestName, setRequestName] = useState("");
  const [requestEmail, setRequestEmail] = useState("");
  const [requestMessage, setRequestMessage] = useState("");
  const [requestErrors, setRequestErrors] = useState<{
    name?: string;
    email?: string;
  }>({});
  const [requestSent, setRequestSent] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactHoney, setContactHoney] = useState("");
  const [contactErrors, setContactErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
    form?: string;
  }>({});
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [contactFormStartedAt] = useState(() => Date.now());
  const [lastContactSubmitAt, setLastContactSubmitAt] = useState<number | null>(
    null,
  );

  const openCvDialog = () => {
    setDialogOpen(true);
    setRequestErrors({});
    setRequestSent(false);
  };

  const openContactDialog = () => {
    setContactDialogOpen(true);
    setContactErrors({});
    setContactSent(false);
  };

  const restartContactForm = () => {
    setContactName("");
    setContactEmail("");
    setContactMessage("");
    setContactHoney("");
    setContactErrors({});
    setContactSent(false);
    setContactSubmitting(false);
  };

  const closeCvDialog = () => setDialogOpen(false);
  const closeContactDialog = () => setContactDialogOpen(false);

  useEffect(() => {
    if (!dialogOpen && !contactDialogOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDialogOpen(false);
        setContactDialogOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [contactDialogOpen, dialogOpen]);

  const handleCvSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = requestName.trim();
    const trimmedEmail = requestEmail.trim();
    const nextErrors: { name?: string; email?: string } = {};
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

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = contactName.trim();
    const trimmedEmail = contactEmail.trim();
    const trimmedMessage = contactMessage.trim();
    const nextErrors: {
      name?: string;
      email?: string;
      message?: string;
      form?: string;
    } = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const now = Date.now();

    if (
      lastContactSubmitAt &&
      now - lastContactSubmitAt < CONTACT_CLICK_INTERVAL_MS
    ) {
      nextErrors.form = t.page.contact.form.errors.tooFast;
    }

    if (!trimmedName) {
      nextErrors.name = t.page.contact.form.errors.nameRequired;
    }

    if (!trimmedEmail) {
      nextErrors.email = t.page.contact.form.errors.emailRequired;
    } else if (!emailPattern.test(trimmedEmail)) {
      nextErrors.email = t.page.contact.form.errors.invalidEmail;
    }

    if (!trimmedMessage) {
      nextErrors.message = t.page.contact.form.errors.messageRequired;
    } else if (trimmedMessage.length > 1500) {
      nextErrors.message = t.page.contact.form.errors.messageTooLong;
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
          form: payload?.error || t.page.contact.form.error,
        });
        return;
      }

      setContactName("");
      setContactEmail("");
      setContactMessage("");
      setContactHoney("");
      setContactSent(true);
    } catch {
      setContactErrors({ form: t.page.contact.form.error });
    } finally {
      setContactSubmitting(false);
    }
  };

  useEffect(() => {
    const navLinks = Array.from(
      document.querySelectorAll<HTMLElement>("#site-navigation a"),
    );
    const sections = ["work", "about", "contact"];
    const sectionElements = sections
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!navLinks.length || !sectionElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const link = document.querySelector<HTMLElement>(
            `#site-navigation a[href$="#${entry.target.id}"]`,
          );
          if (!link) return;
          if (entry.isIntersecting) {
            navLinks.forEach((item) => item.removeAttribute("data-active"));
            link.setAttribute("data-active", "true");
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sectionElements.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const heroProjectsCta = t.page.hero.viewProjectsCta.replace(
    /\s*[→›»]\s*$/,
    "",
  );

  const cn = (...tokens: Array<string | false | null | undefined>) =>
    tokens.filter(Boolean).join(" ");

  const projects = useMemo(
    () => [
      {
        title: t.page.projects.movieRecommender,
        kind: t.page.projects.kindProduct,
        description: t.page.projects.movieRecommenderDesc,
        tags: ["React", "TypeScript", "OpenAI", "Firebase"],
        link: "https://popcornai-ai-movie-recommender.vercel.app/",
        github: "https://github.com/julian-orth/ai-movie-recommender",
      },
      {
        title: t.page.projects.frontendToolkit,
        kind: t.page.projects.kindTool,
        description: t.page.projects.frontendToolkitDesc,
        tags: ["React", "Next.js", "TypeScript", "Custom CSS"],
        link: "https://frontend-toolkit-vercel.vercel.app/",
        github: "https://github.com/julian-orth/frontend-toolkit",
      },
      {
        title: t.page.projects.portfolioTitle,
        kind: t.page.projects.kindExperiment,
        description: t.page.projects.portfolioDescription,
        tags: ["Next.js", "TypeScript", "Framer Motion", "Sanity"],
        link: "#",
        github: "https://github.com/julian-orth/portfolio-2026-2",
      },
    ],
    [
      t.page.projects.movieRecommender,
      t.page.projects.movieRecommenderDesc,
      t.page.projects.frontendToolkit,
      t.page.projects.frontendToolkitDesc,
      t.page.projects.kindProduct,
      t.page.projects.kindTool,
      t.page.projects.kindExperiment,
      t.page.projects.portfolioTitle,
      t.page.projects.portfolioDescription,
    ],
  );

  return (
    <>
      <main id="top" className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.filetag}>
            <span className={styles.dot}></span>
            {t.page.fileTags.home}
          </div>
          <h1>
            {t.page.hero.headlineLine1}
            <br />
            {t.page.hero.headlineLine2} <em>{t.page.hero.headlineLine3}</em>
            <br />
            {t.page.hero.headlineLine4}
          </h1>
          <div className={styles.lede}>
            <p>
              <strong>{t.page.hero.greeting_intro}</strong> —{" "}
              {t.page.hero.introParagraph}
            </p>
            <div className={styles.stack}>
              <div>
                <span className={styles.k}>{t.page.hero.basisLabel}</span> -{" "}
                {t.page.hero.basisValue}
              </div>
              <div>
                <span className={styles.k}>{t.page.hero.focusLabel}</span> -{" "}
                {t.page.hero.focusValue}
              </div>
              <div>
                <span className={styles.k}>{t.page.hero.statusLabel}</span> -{" "}
                {t.page.hero.statusValue}
              </div>
            </div>
          </div>
          <div className={styles.ctaRow}>
            <a className={cn(styles.btn, styles.btnPrimary)} href="#work">
              <span>{heroProjectsCta}</span>
              <ArrowDownRight size={17} strokeWidth={2.15} aria-hidden="true" />
            </a>
            <button
              type="button"
              className={cn(styles.btn, styles.btnGhost)}
              onClick={openCvDialog}
            >
              <span>{t.page.hero.requestCvCta}</span>
              <FileHeart size={16} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </section>

        <section id="work">
          <div className={styles.sectionHead}>
            <div>
              <div className={styles.filetag}>
                <span className={styles.dot}></span>
                {t.page.fileTags.projects}
              </div>
              <h2>{t.page.projectsHeading}</h2>
            </div>
            <span className={styles.count}>
              {t.page.projects.countLabel
                .replace("{current}", String(projects.length))
                .replace("{total}", String(projects.length))}
            </span>
          </div>

          {projects.map((project, index) => (
            <div className={styles.project} key={project.title}>
              <div className={styles.projectMedia}>
                <span className={styles.glyph}>
                  &lt;{project.title.replace(/\s+/g, "")} /&gt;
                </span>
              </div>
              <div className={styles.projectBody}>
                <span className={styles.ptag}>
                  {String(index + 1).padStart(2, "0")} · {project.kind}
                </span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className={styles.projectTools}>
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className={styles.projectLinks}>
                  <a href={project.link} target="_blank" rel="noreferrer">
                    <span>{t.page.projects.liveView}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <span>{t.page.projects.codeView}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </section>

        <section id="about">
          <div className={styles.sectionHead}>
            <div>
              <div className={styles.filetag}>
                <span className={styles.dot}></span>
                {t.page.fileTags.about}
              </div>
              <h2>{t.page.aboutHeading}</h2>
            </div>
          </div>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutText}>
              <p>{t.page.about.paragraph}</p>
              <p className={styles.muted}>{t.page.about.secondary}</p>
            </div>
            <div className={styles.skills}>
              <dl>
                <dt>{t.page.about.skills.languages}</dt>
                <dd>{t.page.about.skills.languagesValue}</dd>
                <dt>{t.page.about.skills.frameworks}</dt>
                <dd>{t.page.about.skills.frameworksValue}</dd>
                <dt>{t.page.about.skills.styling}</dt>
                <dd>{t.page.about.skills.stylingValue}</dd>
                <dt>{t.page.about.skills.tools}</dt>
                <dd>{t.page.about.skills.toolsValue}</dd>
                <dt>{t.page.about.skills.testing}</dt>
                <dd>{t.page.about.skills.testingValue}</dd>
              </dl>
            </div>
          </div>
        </section>

        <section id="contact" className={styles.contact}>
          <div className={styles.filetag}>
            <span className={styles.dot}></span>
            {t.page.fileTags.contact}
          </div>
          <div className={styles.contactInner}>
            <div className={styles.contactLead}>
              <h2>{t.page.contact.heading}</h2>
              <div className={styles.contactDirectMail}>
                <span>{t.page.contact.form.directEmailLabel}</span>
                <ProtectedEmail
                  className={styles.email}
                  onClick={openContactDialog}
                />
              </div>
            </div>
            <div className={styles.contactActions}>
              <div className={styles.social}>
                <a
                  href="https://github.com/julian-orth"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{t.page.contact.github}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/julian-orth/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{t.page.contact.linkedin}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className={styles.socialButton}
                  onClick={openCvDialog}
                >
                  <span>{t.page.contact.cvDownload}</span>
                  <FileHeart size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {dialogOpen ? (
        <div
          className={styles.cvDialogBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-dialog-title"
          aria-describedby="cv-dialog-copy"
          onClick={closeCvDialog}
        >
          <div
            className={styles.cvDialog}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.dialogClose}
              onClick={closeCvDialog}
              aria-label="Dialog schließen"
            >
              ×
            </button>
            <div className={styles.dialogHeader}>
              <div className={styles.dialogHeaderMeta}>
                <span className={styles.dot}></span>
                <p className={styles.eyebrow}>{t.page.cvDialog.title}</p>
              </div>
              <h2 id="cv-dialog-title">{t.page.cvDialog.heading}</h2>
            </div>
            <p className={styles.dialogCopy} id="cv-dialog-copy">
              {t.page.cvDialog.copy}
            </p>

            <form
              className={styles.cvForm}
              onSubmit={handleCvSubmit}
              noValidate
            >
              <div className={styles.field}>
                <label htmlFor="cv-name">{t.page.cvDialog.nameLabel}</label>
                <input
                  id="cv-name"
                  name="cv-name"
                  type="text"
                  required
                  value={requestName}
                  onChange={(event) => setRequestName(event.target.value)}
                  placeholder={t.page.cvDialog.namePlaceholder}
                  autoComplete="name"
                  aria-invalid={Boolean(requestErrors.name)}
                  aria-describedby={
                    requestErrors.name ? "name-error" : "cv-help"
                  }
                />
                {requestErrors.name ? (
                  <span className={styles.fieldError} id="name-error">
                    {requestErrors.name}
                  </span>
                ) : null}
              </div>

              <div className={styles.field}>
                <label htmlFor="cv-email">{t.page.cvDialog.emailLabel}</label>
                <input
                  id="cv-email"
                  name="cv-email"
                  type="email"
                  required
                  value={requestEmail}
                  onChange={(event) => setRequestEmail(event.target.value)}
                  placeholder={t.page.cvDialog.emailPlaceholder}
                  autoComplete="email"
                  aria-invalid={Boolean(requestErrors.email)}
                  aria-describedby={
                    requestErrors.email ? "email-error" : "cv-help"
                  }
                />
                {requestErrors.email ? (
                  <span className={styles.fieldError} id="email-error">
                    {requestErrors.email}
                  </span>
                ) : null}
              </div>

              <div className={styles.field}>
                <label htmlFor="cv-message">
                  {t.page.cvDialog.messageLabel}
                </label>
                <textarea
                  id="cv-message"
                  name="cv-message"
                  required
                  value={requestMessage}
                  onChange={(event) => setRequestMessage(event.target.value)}
                  placeholder={t.page.cvDialog.messagePlaceholder}
                  rows={4}
                />
              </div>

              <div className={styles.dialogActions}>
                <button
                  type="button"
                  className={cn(styles.btn, styles.btnGhost)}
                  onClick={closeCvDialog}
                >
                  {t.page.cvDialog.cancel}
                </button>
                <button
                  type="submit"
                  className={cn(styles.btn, styles.btnPrimary)}
                >
                  {requestSent
                    ? t.page.cvDialog.submittedState
                    : t.page.cvDialog.submit}
                </button>
              </div>

              {requestSent ? (
                <p
                  className={styles.dialogSuccess}
                  role="status"
                  aria-live="polite"
                >
                  {t.page.cvDialog.success}
                </p>
              ) : null}
            </form>
          </div>
        </div>
      ) : null}

      {contactDialogOpen ? (
        <div
          className={styles.cvDialogBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-dialog-title"
          aria-describedby="contact-dialog-copy"
          onClick={closeContactDialog}
        >
          <div
            className={styles.cvDialog}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.dialogClose}
              onClick={closeContactDialog}
              aria-label={t.page.contactDialog.closeLabel}
            >
              ×
            </button>
            <div className={styles.dialogHeader}>
              <div className={styles.dialogHeaderMeta}>
                <span className={styles.dot}></span>
                <p className={styles.eyebrow}>{t.page.contactDialog.title}</p>
              </div>
              <h2 id="contact-dialog-title">{t.page.contactDialog.heading}</h2>
            </div>
            <p className={styles.dialogCopy} id="contact-dialog-copy">
              {t.page.contactDialog.copy}
            </p>

            {!contactSent ? (
              <form
                className={styles.cvForm}
                onSubmit={handleContactSubmit}
                noValidate
              >
                <div className={styles.field}>
                  <label htmlFor="contact-name">
                    {t.page.contact.form.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={contactName}
                    onChange={(event) => setContactName(event.target.value)}
                    placeholder={t.page.contact.form.namePlaceholder}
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
                    {t.page.contact.form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(event) => setContactEmail(event.target.value)}
                    placeholder={t.page.contact.form.emailPlaceholder}
                    autoComplete="email"
                    aria-invalid={Boolean(contactErrors.email)}
                    aria-describedby={
                      contactErrors.email ? "contact-email-error" : undefined
                    }
                  />
                  {contactErrors.email ? (
                    <span
                      className={styles.fieldError}
                      id="contact-email-error"
                    >
                      {contactErrors.email}
                    </span>
                  ) : null}
                </div>

                <div
                  className={cn(styles.field, styles.fieldHoneypot)}
                  aria-hidden="true"
                >
                  <label htmlFor="contact-website">
                    {t.page.contact.form.honeypotLabel}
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
                    {t.page.contact.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    value={contactMessage}
                    onChange={(event) => setContactMessage(event.target.value)}
                    placeholder={t.page.contact.form.messagePlaceholder}
                    rows={5}
                    aria-invalid={Boolean(contactErrors.message)}
                    aria-describedby={
                      contactErrors.message
                        ? "contact-message-error"
                        : undefined
                    }
                  />
                  {contactErrors.message ? (
                    <span
                      className={styles.fieldError}
                      id="contact-message-error"
                    >
                      {contactErrors.message}
                    </span>
                  ) : null}
                </div>

                <div
                  className={cn(
                    styles.dialogActions,
                    styles.contactDialogActions,
                  )}
                >
                  <button
                    type="button"
                    className={cn(styles.btn, styles.btnGhost)}
                    onClick={closeContactDialog}
                  >
                    {t.page.contactDialog.cancel}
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
                          {t.page.contact.form.sending}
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
                          {t.page.contact.form.submit}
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
                    className={cn(
                      styles.contactStatus,
                      styles.contactStatusError,
                    )}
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
                      {t.page.contact.form.successTitle}
                    </p>
                    <p className={styles.contactSuccessText}>
                      {t.page.contact.form.success}
                    </p>
                  </div>
                </div>

                <div
                  className={cn(
                    styles.dialogActions,
                    styles.contactDialogActions,
                  )}
                >
                  <button
                    type="button"
                    className={cn(styles.btn, styles.btnGhost)}
                    onClick={closeContactDialog}
                  >
                    {locale === "de" ? "Schließen" : "Close"}
                  </button>
                  <button
                    type="button"
                    className={cn(styles.btn, styles.btnPrimary)}
                    onClick={restartContactForm}
                  >
                    {locale === "de" ? "Neue Nachricht" : "New message"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
