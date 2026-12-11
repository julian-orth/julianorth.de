"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { Translations } from "@/i18n";
import { Drawer, revealStyle } from "./Drawer";
import { PanelHeader } from "./PanelHeader";
import shared from "./Portfolio.module.css";
import styles from "./ExperiencePanel.module.css";

type ExperiencePanelProps = {
  t: Translations;
  open: boolean;
  onClose: () => void;
};

/** Résumé: profile, career stations (accordion) and education. */
export function ExperiencePanel({ t, open, onClose }: ExperiencePanelProps) {
  const copy = t.experience;
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <Drawer id="experience" label={t.rail.items.experience} open={open} onDismiss={onClose}>
      <PanelHeader
        kicker={copy.kicker}
        title={copy.heading}
        closeLabel={t.rail.closePanel.replace(
          "{section}",
          t.rail.items.experience,
        )}
        onClose={onClose}
      />
      <div className={shared.drawerScroll}>
        <section
          className={`${styles.block} ${shared.reveal}`}
          style={revealStyle(1)}
          aria-labelledby="resume-profile"
        >
          <h3 id="resume-profile" className={styles.blockTitle}>
            {copy.profileLabel}
          </h3>
          {/* Phones show a shorter profile; only one version is displayed. */}
          <p className={`${styles.profile} ${styles.wide}`}>{copy.summary}</p>
          <p className={`${styles.profile} ${styles.narrow}`}>
            {copy.summaryShort}
          </p>
        </section>

        <section
          className={`${styles.block} ${shared.reveal}`}
          style={revealStyle(2)}
          aria-labelledby="resume-jobs"
        >
          <h3 id="resume-jobs" className={styles.blockTitle}>
            {copy.jobsLabel}
          </h3>
          <ol className={styles.jobs}>
            {copy.jobs.map((job, index) => {
              // A job without details (e.g. a career break) is a slim, static row.
              if (job.highlightsRest.length === 0) {
                return (
                  <li
                    key={`${job.company}-${job.period}`}
                    className={styles.pause}
                  >
                    <span className={styles.period}>{job.period}</span>
                    <span className={styles.pauseLabel}>
                      {job.title}
                      <span className={styles.sep}>·</span>
                      {job.company}
                    </span>
                  </li>
                );
              }
              const isOpen = expanded === index;
              const contentId = `job-${index}`;

              return (
                <li
                  key={`${job.company}-${job.period}`}
                  className={`${styles.job} ${isOpen ? styles.jobOpen : ""}`}
                >
                  <h4 className={styles.jobHeading}>
                    <button
                      type="button"
                      className={styles.jobToggle}
                      aria-expanded={isOpen}
                      aria-controls={contentId}
                      onClick={() => setExpanded(isOpen ? null : index)}
                    >
                      <span className={styles.period}>{job.period}</span>
                      <span className={styles.role}>
                        {job.title}
                        <span className={styles.org}>
                          {/* On phones the company gets its own line. */}
                          <span className={styles.orgDot}>·</span>
                          {job.company}
                        </span>
                      </span>
                      <Plus
                        className={styles.toggleIcon}
                        size={22}
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    </button>
                  </h4>
                  <div
                    id={contentId}
                    className={styles.jobBody}
                    hidden={!isOpen}
                  >
                    {/* Location on its own line, keywords as a comma list:
                        no separator dot can end up alone at a line break. */}
                    <p className={styles.summary}>
                      <span className={styles.location}>{job.location}</span>
                      <span className={styles.wide}>
                        {job.highlightsBold.join(", ")}
                      </span>
                    </p>
                    <ul
                      className={`${styles.points} ${
                        job.highlightsShort ? styles.wide : ""
                      }`}
                    >
                      {job.highlightsRest.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    {job.highlightsShort ? (
                      <ul className={`${styles.points} ${styles.narrow}`}>
                        {job.highlightsShort.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section
          className={`${styles.block} ${shared.reveal}`}
          style={revealStyle(3)}
          aria-labelledby="resume-education"
        >
          <h3 id="resume-education" className={styles.blockTitle}>
            {t.education.heading}
          </h3>
          <ul>
            {t.education.degrees.map((degree) => (
              <li
                key={`${degree.institution}-${degree.period}`}
                className={styles.entry}
              >
                <span className={styles.period}>{degree.period}</span>
                <span className={styles.entryText}>
                  {/* On phones the school gets its own line, without the dot. */}
                  <strong className={styles.degree}>{degree.degree}</strong>
                  <span className={styles.orgDot}> · </span>
                  {degree.institution}, {degree.location}
                  <span className={styles.entryMeta}>{degree.field}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Drawer>
  );
}
