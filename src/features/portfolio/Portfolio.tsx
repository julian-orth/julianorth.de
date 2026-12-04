"use client";

import { useCallback, useEffect, useState } from "react";
import { useLocaleContext } from "@/app/[locale]/LocaleContext";
import type { Locale } from "@/i18n/routing";
import { projects } from "@/content/projects";
import { ContactPanel } from "./ContactPanel";
import { CvSheet } from "./CvSheet";
import { ExperiencePanel } from "./ExperiencePanel";
import { ProjectsPanel } from "./ProjectsPanel";
import { Rail } from "./Rail";
import { Stage } from "./Stage";
import { StackPanel } from "./StackPanel";
import type { PanelId } from "./panels";
import styles from "./Portfolio.module.css";

/**
 * Single-page portfolio: one stage plus four panels (projects, stack,
 * experience, contact) and a résumé sheet. At most one panel is open at a
 * time; the résumé sheet and a project's detail view stack on top of it.
 */
export function Portfolio() {
  const { locale, t } = useLocaleContext();
  const [panel, setPanel] = useState<PanelId | null>(null);
  const [projectIndex, setProjectIndex] = useState<number | null>(null);
  const [cvOpen, setCvOpen] = useState(false);

  const closeAll = useCallback(() => {
    setPanel(null);
    setProjectIndex(null);
    setCvOpen(false);
  }, []);

  const openPanel = (id: PanelId) => {
    setPanel(id);
    setProjectIndex(null);
    setCvOpen(false);
  };

  const togglePanel = (id: PanelId) => {
    if (panel === id && !cvOpen) closeAll();
    else openPanel(id);
  };

  const anythingOpen = panel !== null || cvOpen;

  // Escape peels off one layer at a time: résumé, project detail, panel.
  useEffect(() => {
    if (!anythingOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (cvOpen) setCvOpen(false);
      else if (projectIndex !== null) setProjectIndex(null);
      else closeAll();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [anythingOpen, cvOpen, projectIndex, closeAll]);

  const isOpen = (id: PanelId) => panel === id;

  return (
    <div className={styles.shell}>
      <div className={styles.frame}>
        <Stage
          locale={locale as Locale}
          t={t.stage}
          footer={t.footer}
          receded={anythingOpen}
          onOpenProjects={() => openPanel("projects")}
          onOpenCv={() => setCvOpen(true)}
        />

        <button
          type="button"
          className={`${styles.scrim} ${anythingOpen ? styles.scrimActive : ""}`}
          onClick={closeAll}
          aria-label={t.common.close}
          tabIndex={-1}
        />

        <ProjectsPanel
          locale={locale as Locale}
          t={t}
          open={isOpen("projects")}
          suspended={cvOpen}
          detailIndex={projectIndex}
          onOpenDetail={(index) =>
            setProjectIndex(Math.min(Math.max(index, 0), projects.length - 1))
          }
          onCloseDetail={() => setProjectIndex(null)}
          onClose={closeAll}
        />
        <StackPanel
          t={t}
          open={isOpen("stack")}
          suspended={cvOpen}
          onClose={closeAll}
        />
        <ExperiencePanel
          t={t}
          open={isOpen("experience")}
          suspended={cvOpen}
          onClose={closeAll}
          onOpenCv={() => setCvOpen(true)}
        />
        <ContactPanel
          locale={locale as Locale}
          t={t}
          open={isOpen("contact")}
          suspended={cvOpen}
          onClose={closeAll}
          onOpenCv={() => setCvOpen(true)}
        />

        <CvSheet t={t} open={cvOpen} onClose={() => setCvOpen(false)} />
      </div>

      <Rail labels={t.rail} active={panel} onToggle={togglePanel} />
    </div>
  );
}
