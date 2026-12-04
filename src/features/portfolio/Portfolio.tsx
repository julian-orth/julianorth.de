"use client";

import { useCallback, useEffect, useState } from "react";
import { useLocaleContext } from "@/app/[locale]/LocaleContext";
import type { Locale } from "@/i18n/routing";
import { projects } from "@/content/projects";
import { ContactPanel } from "./ContactPanel";
import { ExperiencePanel } from "./ExperiencePanel";
import { LegalPanel } from "./LegalPanel";
import { ProjectsPanel } from "./ProjectsPanel";
import { Rail } from "./Rail";
import { Stage } from "./Stage";
import { StackPanel } from "./StackPanel";
import { LEGAL_PANELS, type PanelId, type RailPanelId } from "./panels";
import styles from "./Portfolio.module.css";

/**
 * Single-page portfolio: one stage plus drawers that slide over it. Four of
 * them sit on the tab rail (projects, stack, résumé, contact); imprint and
 * privacy open from links. At most one drawer is open at a time; a project's
 * detail view can sit on top of the projects drawer.
 */
export function Portfolio() {
  const { locale: rawLocale, t } = useLocaleContext();
  const locale = rawLocale as Locale;
  const [panel, setPanel] = useState<PanelId | null>(null);
  const [projectIndex, setProjectIndex] = useState<number | null>(null);

  const closeAll = useCallback(() => {
    setPanel(null);
    setProjectIndex(null);
  }, []);

  const openPanel = (id: PanelId) => {
    setPanel(id);
    setProjectIndex(null);
  };

  const togglePanel = (id: RailPanelId) => {
    if (panel === id) closeAll();
    else openPanel(id);
  };

  const anythingOpen = panel !== null;

  // Escape peels off one layer at a time: project detail first, then panel.
  useEffect(() => {
    if (!anythingOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (projectIndex !== null) setProjectIndex(null);
      else closeAll();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [anythingOpen, projectIndex, closeAll]);

  const isOpen = (id: PanelId) => panel === id;

  return (
    <div className={styles.shell}>
      <div className={styles.frame}>
        <Stage
          locale={locale}
          t={t.stage}
          footer={t.footer}
          legalLabel={t.legal.kicker}
          receded={anythingOpen}
          onOpenProjects={() => openPanel("projects")}
          onOpenExperience={() => openPanel("experience")}
          onOpenLegal={openPanel}
        />

        <button
          type="button"
          className={`${styles.scrim} ${anythingOpen ? styles.scrimActive : ""}`}
          onClick={closeAll}
          aria-label={t.common.close}
          tabIndex={-1}
        />

        <ProjectsPanel
          locale={locale}
          t={t}
          open={isOpen("projects")}
          detailIndex={projectIndex}
          onOpenDetail={(index) =>
            setProjectIndex(Math.min(Math.max(index, 0), projects.length - 1))
          }
          onCloseDetail={() => setProjectIndex(null)}
          onClose={closeAll}
        />
        <StackPanel t={t} open={isOpen("stack")} onClose={closeAll} />
        <ExperiencePanel t={t} open={isOpen("experience")} onClose={closeAll} />
        <ContactPanel
          locale={locale}
          t={t}
          open={isOpen("contact")}
          onClose={closeAll}
          onOpenExperience={() => openPanel("experience")}
          onOpenLegal={openPanel}
        />
        {LEGAL_PANELS.map((id) => (
          <LegalPanel
            key={id}
            id={id}
            t={t}
            open={isOpen(id)}
            onClose={closeAll}
          />
        ))}
      </div>

      <Rail labels={t.rail} active={panel} onToggle={togglePanel} />
    </div>
  );
}
