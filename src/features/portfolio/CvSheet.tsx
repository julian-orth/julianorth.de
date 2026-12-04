"use client";

import { useRef } from "react";
import { X } from "lucide-react";
import { ProtectedEmail } from "@/components/ProtectedEmail";
import { profileLinks } from "@/content/site";
import type { Translations } from "@/i18n";
import { useFocusScope } from "./useFocusScope";
import styles from "./CvSheet.module.css";

type CvSheetProps = {
  t: Translations;
  open: boolean;
  onClose: () => void;
};

const SKILL_KEYS = [
  ["languages", "languagesValue"],
  ["frameworks", "frameworksValue"],
  ["styling", "stylingValue"],
  ["tools", "toolsValue"],
  ["testing", "testingValue"],
] as const;

/** Full résumé as a sheet that rises from the bottom edge. */
export function CvSheet({ t, open, onClose }: CvSheetProps) {
  const ref = useRef<HTMLElement>(null);
  useFocusScope(open, ref, "[data-sheet-close]");
  const copy = t.cv;

  return (
    <section
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-title"
      className={`${styles.sheet} ${open ? styles.sheetOpen : ""}`}
      inert={!open}
    >
      <div className={styles.bar}>
        <span className={styles.barTitle}>{copy.title}</span>
        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label={copy.close}
          data-sheet-close
        >
          <X size={18} strokeWidth={2.4} aria-hidden="true" />
        </button>
      </div>

      <div className={styles.body}>
        <header className={styles.identity}>
          <h2 id="cv-title" className={styles.name}>
            Julian Orth
          </h2>
          <p className={styles.role}>{t.stage.role}</p>
          <ul className={styles.contact}>
            <li>{t.stage.location}</li>
            <li>
              <ProtectedEmail className={styles.link} />
            </li>
            <li>
              <a
                className={styles.link}
                href={profileLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                className={styles.link}
                href={profileLinks.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
          </ul>
        </header>

        <div className={styles.sections}>
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>{copy.profile}</h3>
            <p className={styles.profile}>{copy.summary}</p>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>{copy.experience}</h3>
            <ul>
              {t.experience.jobs.map((job) => (
                <li
                  key={`${job.company}-${job.period}`}
                  className={styles.entry}
                >
                  <span className={styles.period}>{job.period}</span>
                  <span className={styles.entryText}>
                    <strong>{job.title}</strong> · {job.company}, {job.location}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>{t.education.heading}</h3>
            <ul>
              {t.education.degrees.map((degree) => (
                <li
                  key={`${degree.institution}-${degree.period}`}
                  className={styles.entry}
                >
                  <span className={styles.period}>{degree.period}</span>
                  <span className={styles.entryText}>
                    <strong>{degree.degree}</strong> · {degree.institution},{" "}
                    {degree.field}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>{copy.skills}</h3>
            <dl className={styles.skills}>
              {SKILL_KEYS.map(([label, value]) => (
                <div key={label} className={styles.skill}>
                  <dt>{copy.skillGroups[label]}</dt>
                  <dd>{copy.skillGroups[value]}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </section>
  );
}
