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
  suspended: boolean;
  onClose: () => void;
  onOpenCv: () => void;
};

export function ExperiencePanel({
  t,
  open,
  suspended,
  onClose,
  onOpenCv,
}: ExperiencePanelProps) {
  const copy = t.experience;
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <Drawer
      id="experience"
      label={t.rail.items.experience}
      open={open}
      suspended={suspended}
    >
      <div className={shared.drawerScroll}>
        <PanelHeader
          kicker={copy.kicker}
          title={copy.heading}
          closeLabel={t.rail.closePanel.replace(
            "{section}",
            t.rail.items.experience,
          )}
          onClose={onClose}
        />

        <ol
          className={`${styles.jobs} ${shared.reveal}`}
          style={revealStyle(1)}
        >
          {copy.jobs.map((job, index) => {
            const isOpen = expanded === index;
            const contentId = `job-${index}`;
            return (
              <li
                key={`${job.company}-${job.period}`}
                className={`${styles.job} ${isOpen ? styles.jobOpen : ""}`}
              >
                <h3 className={styles.jobHeading}>
                  <button
                    type="button"
                    className={styles.jobToggle}
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    onClick={() => setExpanded(isOpen ? null : index)}
                  >
                    <span className={styles.period}>{job.period}</span>
                    <span className={styles.role}>
                      {job.title}{" "}
                      <span className={styles.org}>· {job.company}</span>
                    </span>
                    <Plus
                      className={styles.toggleIcon}
                      size={22}
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div id={contentId} className={styles.jobBody} hidden={!isOpen}>
                  <p className={styles.summary}>
                    {job.location} · {job.highlightsBold.join(" · ")}
                  </p>
                  <ul className={styles.points}>
                    {job.highlightsRest.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>

        <button
          type="button"
          className={`${shared.pill} ${shared.pillSolid} ${styles.cvButton} ${shared.reveal}`}
          style={revealStyle(2)}
          onClick={onOpenCv}
        >
          {copy.openCv}
        </button>
      </div>
    </Drawer>
  );
}
