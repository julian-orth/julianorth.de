import { ArrowDownRight, ArrowUpRight, FileHeart } from "lucide-react";
import Link from "next/link";
import { ProtectedEmail } from "../../../components/ProtectedEmail";
import styles from "../HomePage.module.css";
import { buildLocalizedPath } from "../../../i18n/routing";
import { cn } from "./utils";
import type { HomePageTranslations, HomeProject } from "./types";

type HomeSectionsProps = {
  locale: "de" | "en";
  page: HomePageTranslations;
  projects: HomeProject[];
  onOpenCvDialog: () => void;
  onOpenContactDialog: () => void;
};

export function HomeSections({
  locale,
  page,
  projects,
  onOpenCvDialog,
  onOpenContactDialog,
}: HomeSectionsProps) {
  const heroProjectsCta = page.hero.viewProjectsCta.replace(/\s*[→›»]\s*$/, "");

  return (
    <main id="top" className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.filetag}>
          <span className={styles.dot}></span>
          {page.fileTags.home}
        </div>
        <h1>
          {page.hero.headlineLine1}
          <br />
          {page.hero.headlineLine2} <em>{page.hero.headlineLine3}</em>
          <br />
          {page.hero.headlineLine4}
        </h1>
        <div className={styles.lede}>
          <p>
            <strong>{page.hero.greeting_intro}</strong> -{" "}
            {page.hero.introParagraph}
          </p>
          <div className={styles.stack}>
            <div>
              <span className={styles.k}>{page.hero.basisLabel}</span> -{" "}
              {page.hero.basisValue}
            </div>
            <div>
              <span className={styles.k}>{page.hero.focusLabel}</span> -{" "}
              {page.hero.focusValue}
            </div>
            <div>
              <span className={styles.k}>{page.hero.statusLabel}</span> -{" "}
              {page.hero.statusValue}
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
            onClick={onOpenCvDialog}
          >
            <span>{page.hero.requestCvCta}</span>
            <FileHeart size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </section>

      <section id="work">
        <div className={styles.sectionHead}>
          <div>
            <div className={styles.filetag}>
              <span className={styles.dot}></span>
              {page.fileTags.projects}
            </div>
            <h2>{page.projectsHeading}</h2>
          </div>
          <span className={styles.count}>
            {page.projects.countLabel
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
                {project.slug ? (
                  <Link
                    href={buildLocalizedPath(
                      locale,
                      `/projects/${project.slug}`,
                    )}
                  >
                    <span>{page.viewDetails}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                ) : null}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${page.projects.liveView}: ${project.title}`}
                >
                  <span>{page.projects.liveView}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${page.projects.codeView}: ${project.title}`}
                >
                  <span>{page.projects.codeView}</span>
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
              {page.fileTags.about}
            </div>
            <h2>{page.aboutHeading}</h2>
          </div>
        </div>
        <div className={styles.aboutGrid}>
          <div className={styles.aboutText}>
            <p>{page.about.paragraph}</p>
            <p className={styles.muted}>{page.about.secondary}</p>
          </div>
          <div className={styles.skills}>
            <dl>
              <dt>{page.about.skills.languages}</dt>
              <dd>{page.about.skills.languagesValue}</dd>
              <dt>{page.about.skills.frameworks}</dt>
              <dd>{page.about.skills.frameworksValue}</dd>
              <dt>{page.about.skills.styling}</dt>
              <dd>{page.about.skills.stylingValue}</dd>
              <dt>{page.about.skills.tools}</dt>
              <dd>{page.about.skills.toolsValue}</dd>
              <dt>{page.about.skills.testing}</dt>
              <dd>{page.about.skills.testingValue}</dd>
            </dl>
          </div>
        </div>
      </section>

      <section id="contact" className={styles.contact}>
        <div className={styles.filetag}>
          <span className={styles.dot}></span>
          {page.fileTags.contact}
        </div>
        <div className={styles.contactInner}>
          <div className={styles.contactLead}>
            <h2>{page.contact.heading}</h2>
            <div className={styles.contactDirectMail}>
              <span>{page.contact.form.directEmailLabel}</span>
              <ProtectedEmail
                className={styles.email}
                onClick={onOpenContactDialog}
              />
            </div>
          </div>
          <div className={styles.contactActions}>
            <div className={styles.social}>
              <a
                href="https://github.com/julian-orth"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{page.contact.github}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/julian-orth/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{page.contact.linkedin}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <button
                type="button"
                className={styles.socialButton}
                onClick={onOpenCvDialog}
              >
                <span>{page.contact.cvDownload}</span>
                <FileHeart size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
