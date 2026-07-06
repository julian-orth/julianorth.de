"use client";

import { FormEvent, useContext, useEffect, useMemo, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { usePathname } from "next/navigation";
import { LocaleContext } from "./LocaleContext";
import { useTheme } from "./ThemeContext";

export default function Page() {
  const localeContext = useContext(LocaleContext);
  if (!localeContext) throw new Error("LocaleContext not found");
  const { t, locale } = localeContext;
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [activeLocale, setActiveLocale] = useState(locale);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [requestName, setRequestName] = useState("");
  const [requestEmail, setRequestEmail] = useState("");
  const [requestMessage, setRequestMessage] = useState("");
  const [requestErrors, setRequestErrors] = useState<{
    name?: string;
    email?: string;
  }>({});
  const [requestSent, setRequestSent] = useState(false);

  const openCvDialog = () => {
    setDialogOpen(true);
    setRequestErrors({});
    setRequestSent(false);
  };

  const closeCvDialog = () => setDialogOpen(false);

  useEffect(() => {
    if (!dialogOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDialogOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [dialogOpen]);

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

  useEffect(() => {
    setActiveLocale(locale);
  }, [locale]);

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

    setActiveLocale(nextLocale);
    window.location.assign(targetPath);
  };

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
        tags: ["React", "Next.js", "TypeScript", "Tailwind"],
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
          <ul className="navlinks">
            <li>
              <a
                href="#work"
                className="active"
                aria-label={t.page.hero.navAriaWork}
              >
                <span className="idx">01</span>work.tsx
              </a>
            </li>
            <li>
              <span className="sep">/</span>
            </li>
            <li>
              <a href="#about" aria-label={t.page.hero.navAriaAbout}>
                <span className="idx">02</span>about.md
              </a>
            </li>
            <li>
              <span className="sep">/</span>
            </li>
            <li>
              <a href="#contact" aria-label={t.page.hero.navAriaContact}>
                <span className="idx">03</span>contact.ts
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
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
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
        </nav>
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
              {t.page.hero.viewProjectsCta}
            </a>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={openCvDialog}
            >
              {t.page.hero.requestCvCta}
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
                    {t.page.projects.liveView}
                  </a>
                  <a href={project.github} target="_blank" rel="noreferrer">
                    {t.page.projects.codeView}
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
            <div>
              <h2>{t.page.contact.heading}</h2>
              <a className="email" href={`mailto:${t.page.contact.email}`}>
                {t.page.contact.email}
              </a>
            </div>
            <div className="social">
              <a
                href="https://github.com/julian-orth"
                target="_blank"
                rel="noreferrer"
              >
                {t.page.contact.github}
              </a>
              <a
                href="https://www.linkedin.com/in/julian-orth/"
                target="_blank"
                rel="noreferrer"
              >
                {t.page.contact.linkedin}
              </a>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={openCvDialog}
              >
                {t.page.contact.cvDownload}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span>
          {t.footer.copyright.replace(
            "{year}",
            String(new Date().getFullYear()),
          )}
        </span>
        <span>{t.footer.tools}</span>
      </footer>

      {dialogOpen ? (
        <div
          className="cv-dialog-backdrop"
          role="dialog"
          aria-modal="true"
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
              <h2>{t.page.cvDialog.heading}</h2>
            </div>
            <p className="dialog-copy">{t.page.cvDialog.copy}</p>

            <form className="cv-form" onSubmit={handleCvSubmit} noValidate>
              <div className="field">
                <label htmlFor="cv-name">{t.page.cvDialog.nameLabel}</label>
                <input
                  id="cv-name"
                  name="cv-name"
                  type="text"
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
    </>
  );
}
