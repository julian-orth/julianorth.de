"use client";

import { useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { LocaleContext } from "./LocaleContext";

export default function Page() {
  const localeContext = useContext(LocaleContext);
  if (!localeContext) throw new Error("LocaleContext not found");
  const { t, locale } = localeContext;
  const pathname = usePathname();
  const [activeLocale, setActiveLocale] = useState(locale);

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
    if (!pathname) return;
    const normalizedPath = pathname.replace(
      /^\/(de|en|by)(?=\/|$)/,
      `/${nextLocale}`,
    );
    const targetPath = normalizedPath || `/${nextLocale}`;
    setActiveLocale(nextLocale);
    window.location.assign(targetPath);
  };

  const projects = useMemo(
    () => [
      {
        title: t.page.projects.movieRecommender,
        kind: "Produkt",
        description: t.page.projects.movieRecommenderDesc,
        tags: ["React", "TypeScript", "OpenAI", "Firebase"],
        link: "https://popcornai-ai-movie-recommender.vercel.app/",
        github: "https://github.com/julian-orth/ai-movie-recommender",
      },
      {
        title: t.page.projects.frontendToolkit,
        kind: "Tool",
        description: t.page.projects.frontendToolkitDesc,
        tags: ["React", "Next.js", "TypeScript", "Tailwind"],
        link: "https://frontend-toolkit-vercel.vercel.app/",
        github: "https://github.com/julian-orth/frontend-toolkit",
      },
      {
        title: "Portfolio 2026",
        kind: "Experiment",
        description:
          "Ein performantes, editorial wirkendes Portfolio mit Fokus auf Storytelling, Typografie und klarem Interface-Design.",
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
            <span className="dot"></span>julian.orth
          </a>
          <ul className="navlinks">
            <li>
              <a href="#work" className="active" aria-label="Zu den Projekten">
                <span className="idx">01</span>work.tsx
              </a>
            </li>
            <li>
              <span className="sep">/</span>
            </li>
            <li>
              <a href="#about" aria-label="Über mich">
                <span className="idx">02</span>about.md
              </a>
            </li>
            <li>
              <span className="sep">/</span>
            </li>
            <li>
              <a href="#contact" aria-label="Kontakt">
                <span className="idx">03</span>contact.ts
              </a>
            </li>
          </ul>
          <div className="langtoggle" role="group" aria-label="Sprache wählen">
            <button
              type="button"
              className={activeLocale === "de" ? "active" : ""}
              onClick={() => switchLocale("de")}
            >
              DE
            </button>
            <button
              type="button"
              className={activeLocale === "en" ? "active" : ""}
              onClick={() => switchLocale("en")}
            >
              EN
            </button>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="filetag">
            <span className="dot"></span>app/[locale]/page.tsx
          </div>
          <h1>
            Ich baue Interfaces,
            <br />
            die sich <em>richtig</em>
            <br />
            anfühlen.
          </h1>
          <div className="lede">
            <p>
              <strong>Julian Orth</strong> — Frontend Engineer mit Fokus auf
              React, Next.js und TypeScript. Ich kombiniere klare UX mit
              robuster Architektur und entwickle digitale Produkte, die sich
              sowohl schnell anfühlen als auch langfristig skalieren lassen.
            </p>
            <div className="stack">
              <div>
                <span className="k">Basis</span> — München, DE
              </div>
              <div>
                <span className="k">Fokus</span> — React · Next.js · TypeScript
              </div>
              <div>
                <span className="k">Status</span> — derzeit verfügbar für neue
                Projekte
              </div>
            </div>
          </div>
          <div className="cta-row">
            <a className="btn btn-primary" href="#work">
              Projekte ansehen →
            </a>
            <a className="btn btn-ghost" href="/lebenslauf.pdf">
              Lebenslauf (PDF)
            </a>
          </div>
        </section>

        <section id="work">
          <div className="section-head reveal">
            <div>
              <div className="filetag">
                <span className="dot"></span>work/index.tsx
              </div>
              <h2>Ausgewählte Projekte</h2>
            </div>
            <span className="count">
              {projects.length} von {projects.length}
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
                    Live ansehen ↗
                  </a>
                  <a href={project.github} target="_blank" rel="noreferrer">
                    Code ↗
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
                <span className="dot"></span>about/bio.md
              </div>
              <h2>Über mich</h2>
            </div>
          </div>
          <div className="about-grid reveal">
            <div className="about-text">
              <p>{t.page.about.paragraph}</p>
              <p className="muted">
                Ich arbeite gerne an klaren Produktideen, schnellen Iterationen
                und der Verbindung von Design, Entwickung und Business-Logik.
              </p>
            </div>
            <div className="skills">
              <dl>
                <dt>Sprachen</dt>
                <dd>TypeScript, JavaScript (ES2023)</dd>
                <dt>Frameworks</dt>
                <dd>React, Next.js</dd>
                <dt>Styling</dt>
                <dd>Tailwind CSS, CSS Modules, Design Systems</dd>
                <dt>Tools</dt>
                <dd>Vite, Git, Figma, Storybook</dd>
                <dt>Testing</dt>
                <dd>Vitest, Playwright, Testing Library</dd>
              </dl>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="filetag reveal">
            <span className="dot"></span>contact/index.tsx
          </div>
          <div className="contact-inner reveal">
            <div>
              <h2>Lass uns reden.</h2>
              <a className="email" href="mailto:hello@julianorth.dev">
                hello@julianorth.dev
              </a>
            </div>
            <div className="social">
              <a
                href="https://github.com/julian-orth"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/julian-orth/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
              <a href="/lebenslauf.pdf">CV als PDF ↓</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span>
          © <span id="year"> {String(new Date().getFullYear())} </span> Julian
          Orth
        </span>
        <span>Portfolio gebaut mit React &amp; Next.js</span>
      </footer>
    </>
  );
}
