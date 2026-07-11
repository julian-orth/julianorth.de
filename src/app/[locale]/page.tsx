"use client";

import {
  FormEvent,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  CheckCircle2,
  ArrowUpRight,
  LoaderCircle,
  Moon,
  Sun,
  ArrowDownRight,
  FileHeart,
  Menu,
  SendHorizontal,
  X,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { ProtectedEmail } from "../../components/ProtectedEmail";
import { LocaleContext } from "./LocaleContext";
import { useTheme } from "./ThemeContext";

const CONTACT_CLICK_INTERVAL_MS = 8000;

export default function Page() {
  const localeContext = useContext(LocaleContext);
  if (!localeContext) throw new Error("LocaleContext not found");
  const { t, locale } = localeContext;
  const pathname = usePathname();
  const { toggleTheme } = useTheme();
  const activeLocale = locale;
  const mobileMenuToggleRef = useRef<HTMLButtonElement>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
  const closeMobileMenu = () => {
    mobileMenuToggleRef.current?.focus();
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    if (!dialogOpen && !contactDialogOpen && !mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDialogOpen(false);
        setContactDialogOpen(false);
        setMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [contactDialogOpen, dialogOpen, mobileMenuOpen]);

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
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal"),
    );
    if (!elements.length) return;

    let timeoutId: number | undefined;

    const revealElements = () => {
      elements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const isVisible =
          rect.top < window.innerHeight * 0.9 && rect.bottom > 0;

        if (isVisible) {
          element.classList.add("in");
        }
      });
    };

    const handleScroll = () => {
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(revealElements, 40);
    };

    revealElements();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    const navLinks = Array.from(
      document.querySelectorAll<HTMLElement>(".navlinks a"),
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
            `.navlinks a[href="#${entry.target.id}"]`,
          );
          if (!link) return;
          if (entry.isIntersecting) {
            navLinks.forEach((item) => item.classList.remove("active"));
            link.classList.add("active");
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sectionElements.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const switchLocale = (nextLocale: string) => {
    if (!pathname || nextLocale === activeLocale) return;

    // strip any leading locale segment (de, en)
    const stripped = pathname.replace(/^\/(de|en)(?=\/|$)/, "") || "/";

    const targetPath =
      nextLocale === "de"
        ? // default locale served at root without /de prefix
          stripped === "/"
          ? "/"
          : stripped
        : // other locales should be prefixed
          `/${nextLocale}${stripped === "/" ? "" : stripped}`;

    window.location.assign(targetPath);
  };

  const heroProjectsCta = t.page.hero.viewProjectsCta.replace(
    /\s*[→›»]\s*$/,
    "",
  );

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
      <header className="site">
        <nav className="navbar">
          <a href="#top" className="brand">
            <span className="dot"></span>
            {t.page.brand}
          </a>
          <ul className="navlinks" id="site-navigation">
            <li>
              <a
                href="#work"
                className="active"
                aria-label={t.page.hero.navAriaWork}
              >
                <span className="idx">01</span>
                {t.page.hero.navWorkLabel}
              </a>
            </li>
            <li>
              <span className="sep">/</span>
            </li>
            <li>
              <a href="#about" aria-label={t.page.hero.navAriaAbout}>
                <span className="idx">02</span>
                {t.page.hero.navAboutLabel}
              </a>
            </li>
            <li>
              <span className="sep">/</span>
            </li>
            <li>
              <a href="#contact" aria-label={t.page.hero.navAriaContact}>
                <span className="idx">03</span>
                {t.page.hero.navContactLabel}
              </a>
            </li>
          </ul>
          <div className="header-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              <span className="theme-icon">
                <Moon
                  className="theme-icon-light"
                  size={16}
                  aria-hidden="true"
                />
                <Sun className="theme-icon-dark" size={16} aria-hidden="true" />
              </span>
            </button>
            <div
              className={`langtoggle locale-${activeLocale}`}
              role="group"
              aria-label="Sprache wählen"
            >
              <button
                type="button"
                aria-pressed={activeLocale === "de"}
                disabled={activeLocale === "de"}
                onClick={() => switchLocale("de")}
              >
                DE
              </button>
              <button
                type="button"
                aria-pressed={activeLocale === "en"}
                disabled={activeLocale === "en"}
                onClick={() => switchLocale("en")}
              >
                EN
              </button>
            </div>
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            ref={mobileMenuToggleRef}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-site-navigation"
            aria-label={mobileMenuOpen ? "Menue schliessen" : "Menue oeffnen"}
          >
            {mobileMenuOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </nav>

        <button
          type="button"
          className={`mobile-menu-overlay ${mobileMenuOpen ? "open" : ""}`}
          aria-hidden={!mobileMenuOpen}
          tabIndex={mobileMenuOpen ? 0 : -1}
          onClick={closeMobileMenu}
        />

        <div
          id="mobile-site-navigation"
          className={`mobile-menu-panel ${mobileMenuOpen ? "open" : ""}`}
          aria-hidden={!mobileMenuOpen}
        >
          <ul className="mobile-navlinks">
            <li>
              <a href="#work" onClick={closeMobileMenu}>
                <span className="idx">01</span>
                {t.page.hero.navWorkLabel}
              </a>
            </li>
            <li>
              <a href="#about" onClick={closeMobileMenu}>
                <span className="idx">02</span>
                {t.page.hero.navAboutLabel}
              </a>
            </li>
            <li>
              <a href="#contact" onClick={closeMobileMenu}>
                <span className="idx">03</span>
                {t.page.hero.navContactLabel}
              </a>
            </li>
          </ul>

          <div className="mobile-menu-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              <span className="theme-icon">
                <Moon
                  className="theme-icon-light"
                  size={16}
                  aria-hidden="true"
                />
                <Sun className="theme-icon-dark" size={16} aria-hidden="true" />
              </span>
            </button>

            <div
              className={`langtoggle locale-${activeLocale}`}
              role="group"
              aria-label="Sprache wählen"
            >
              <button
                type="button"
                aria-pressed={activeLocale === "de"}
                disabled={activeLocale === "de"}
                onClick={() => {
                  switchLocale("de");
                  closeMobileMenu();
                }}
              >
                DE
              </button>
              <button
                type="button"
                aria-pressed={activeLocale === "en"}
                disabled={activeLocale === "en"}
                onClick={() => {
                  switchLocale("en");
                  closeMobileMenu();
                }}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="filetag">
            <span className="dot"></span>
            {t.page.fileTags.home}
          </div>
          <h1>
            {t.page.hero.headlineLine1}
            <br />
            {t.page.hero.headlineLine2} <em>{t.page.hero.headlineLine3}</em>
            <br />
            {t.page.hero.headlineLine4}
          </h1>
          <div className="lede">
            <p>
              <strong>{t.page.hero.greeting_intro}</strong> —{" "}
              {t.page.hero.introParagraph}
            </p>
            <div className="stack">
              <div>
                <span className="k">{t.page.hero.basisLabel}</span> -{" "}
                {t.page.hero.basisValue}
              </div>
              <div>
                <span className="k">{t.page.hero.focusLabel}</span> -{" "}
                {t.page.hero.focusValue}
              </div>
              <div>
                <span className="k">{t.page.hero.statusLabel}</span> -{" "}
                {t.page.hero.statusValue}
              </div>
            </div>
          </div>
          <div className="cta-row">
            <a className="btn btn-primary" href="#work">
              <span>{heroProjectsCta}</span>
              <ArrowDownRight size={17} strokeWidth={2.15} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={openCvDialog}
            >
              <span>{t.page.hero.requestCvCta}</span>
              <FileHeart size={16} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </section>

        <section id="work">
          <div className="section-head reveal">
            <div>
              <div className="filetag">
                <span className="dot"></span>
                {t.page.fileTags.projects}
              </div>
              <h2>{t.page.projectsHeading}</h2>
            </div>
            <span className="count">
              {t.page.projects.countLabel
                .replace("{current}", String(projects.length))
                .replace("{total}", String(projects.length))}
            </span>
          </div>

          {projects.map((project, index) => (
            <div className="project reveal" key={project.title}>
              <div className="project-media">
                <span className="glyph">
                  &lt;{project.title.replace(/\s+/g, "")} /&gt;
                </span>
              </div>
              <div className="project-body">
                <span className="ptag">
                  {String(index + 1).padStart(2, "0")} · {project.kind}
                </span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tools">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-links">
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
          <div className="section-head reveal">
            <div>
              <div className="filetag">
                <span className="dot"></span>
                {t.page.fileTags.about}
              </div>
              <h2>{t.page.aboutHeading}</h2>
            </div>
          </div>
          <div className="about-grid reveal">
            <div className="about-text">
              <p>{t.page.about.paragraph}</p>
              <p className="muted">{t.page.about.secondary}</p>
            </div>
            <div className="skills">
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

        <section id="contact" className="contact">
          <div className="filetag reveal">
            <span className="dot"></span>
            {t.page.fileTags.contact}
          </div>
          <div className="contact-inner reveal">
            <div className="contact-lead">
              <h2>{t.page.contact.heading}</h2>
              <div className="contact-direct-mail">
                <span>{t.page.contact.form.directEmailLabel}</span>
                <ProtectedEmail className="email" onClick={openContactDialog} />
              </div>
            </div>
            <div className="contact-actions">
              <div className="social">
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
                  className="social-button"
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
          className="cv-dialog-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-dialog-title"
          aria-describedby="cv-dialog-copy"
          onClick={closeCvDialog}
        >
          <div
            className="cv-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="dialog-close"
              onClick={closeCvDialog}
              aria-label="Dialog schließen"
            >
              ×
            </button>
            <div className="dialog-header">
              <div className="dialog-header-meta">
                <span className="dot"></span>
                <p className="eyebrow">{t.page.cvDialog.title}</p>
              </div>
              <h2 id="cv-dialog-title">{t.page.cvDialog.heading}</h2>
            </div>
            <p className="dialog-copy" id="cv-dialog-copy">
              {t.page.cvDialog.copy}
            </p>

            <form className="cv-form" onSubmit={handleCvSubmit} noValidate>
              <div className="field">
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
                  <span className="field-error" id="name-error">
                    {requestErrors.name}
                  </span>
                ) : null}
              </div>

              <div className="field">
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
                  <span className="field-error" id="email-error">
                    {requestErrors.email}
                  </span>
                ) : null}
              </div>

              <div className="field">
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

              <div className="dialog-actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={closeCvDialog}
                >
                  {t.page.cvDialog.cancel}
                </button>
                <button type="submit" className="btn btn-primary">
                  {requestSent
                    ? t.page.cvDialog.submittedState
                    : t.page.cvDialog.submit}
                </button>
              </div>

              {requestSent ? (
                <p className="dialog-success" role="status" aria-live="polite">
                  {t.page.cvDialog.success}
                </p>
              ) : null}
            </form>
          </div>
        </div>
      ) : null}

      {contactDialogOpen ? (
        <div
          className="cv-dialog-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-dialog-title"
          aria-describedby="contact-dialog-copy"
          onClick={closeContactDialog}
        >
          <div
            className="cv-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="dialog-close"
              onClick={closeContactDialog}
              aria-label={t.page.contactDialog.closeLabel}
            >
              ×
            </button>
            <div className="dialog-header">
              <div className="dialog-header-meta">
                <span className="dot"></span>
                <p className="eyebrow">{t.page.contactDialog.title}</p>
              </div>
              <h2 id="contact-dialog-title">{t.page.contactDialog.heading}</h2>
            </div>
            <p className="dialog-copy" id="contact-dialog-copy">
              {t.page.contactDialog.copy}
            </p>

            {!contactSent ? (
              <form
                className="cv-form"
                onSubmit={handleContactSubmit}
                noValidate
              >
                <div className="field">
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
                    <span className="field-error" id="contact-name-error">
                      {contactErrors.name}
                    </span>
                  ) : null}
                </div>

                <div className="field">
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
                    <span className="field-error" id="contact-email-error">
                      {contactErrors.email}
                    </span>
                  ) : null}
                </div>

                <div className="field field-honeypot" aria-hidden="true">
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

                <div className="field">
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
                    <span className="field-error" id="contact-message-error">
                      {contactErrors.message}
                    </span>
                  ) : null}
                </div>

                <div className="dialog-actions contact-dialog-actions">
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={closeContactDialog}
                  >
                    {t.page.contactDialog.cancel}
                  </button>
                  <button
                    type="submit"
                    className={`btn btn-primary contact-submit${
                      contactSubmitting ? " is-sending" : ""
                    }`}
                    disabled={contactSubmitting}
                    aria-busy={contactSubmitting}
                  >
                    {contactSubmitting ? (
                      <>
                        <span className="contact-submit-label">
                          {t.page.contact.form.sending}
                        </span>
                        <LoaderCircle
                          className="contact-submit-spinner"
                          size={16}
                          aria-hidden="true"
                        />
                      </>
                    ) : (
                      <>
                        <span className="contact-submit-label">
                          {t.page.contact.form.submit}
                        </span>
                        <SendHorizontal
                          className="contact-submit-icon"
                          size={16}
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>
                </div>

                {contactErrors.form ? (
                  <p
                    className="contact-status contact-status-error"
                    role="alert"
                  >
                    {contactErrors.form}
                  </p>
                ) : null}
              </form>
            ) : (
              <>
                <div
                  className="contact-success-panel"
                  role="status"
                  aria-live="polite"
                >
                  <div className="contact-success-icon-wrap">
                    <CheckCircle2
                      className="contact-success-icon"
                      size={34}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="contact-success-copy">
                    <p className="contact-success-title">
                      {t.page.contact.form.successTitle}
                    </p>
                    <p className="contact-success-text">
                      {t.page.contact.form.success}
                    </p>
                  </div>
                </div>

                <div className="dialog-actions contact-dialog-actions">
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={closeContactDialog}
                  >
                    {locale === "de" ? "Schließen" : "Close"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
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
