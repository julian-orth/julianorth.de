"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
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
import {
  buildHash,
  getHashSnapshot,
  getServerHashSnapshot,
  navigateToHash,
  parseHash,
  subscribeToHash,
} from "./location";
import { LEGAL_PANELS, type PanelId, type RailPanelId } from "./panels";
import { useKeyboardInset } from "./useKeyboardInset";
import { useLayoutSwitch } from "./useLayoutSwitch";
import { useScrollNudge } from "./useScrollNudge";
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

  // The open drawer (and project) is derived from the URL hash.
  const hash = useSyncExternalStore(
    subscribeToHash,
    getHashSnapshot,
    getServerHashSnapshot,
  );
  const { panel, projectId } = parseHash(hash);
  const projectIndex = projects.findIndex((p) => p.id === projectId);
  const detailIndex = projectIndex >= 0 ? projectIndex : null;

  const closeAll = useCallback(() => navigateToHash(buildHash(null)), []);
  const openPanel = (id: PanelId) => navigateToHash(buildHash(id));
  const openDetail = (index: number) => {
    const safe = Math.min(Math.max(index, 0), projects.length - 1);
    navigateToHash(buildHash("projects", projects[safe].id));
  };
  const closeDetail = () => navigateToHash(buildHash("projects"));

  const togglePanel = (id: RailPanelId) => {
    if (panel === id) closeAll();
    else openPanel(id);
  };

  const anythingOpen = panel !== null;

  // Trying to scroll the one-screen stage points people to the rail instead.
  const shellRef = useRef<HTMLDivElement>(null);
  useScrollNudge(shellRef, !anythingOpen);
  // Crossing the breakpoint swaps layouts instantly instead of animating.
  useLayoutSwitch(shellRef);
  // Sheets sit above the iOS keyboard instead of the page panning under it.
  useKeyboardInset(shellRef);

  // Escape peels off one layer at a time: project detail first, then panel.
  useEffect(() => {
    if (!anythingOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (detailIndex !== null) navigateToHash(buildHash("projects"));
      else navigateToHash(buildHash(null));
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [anythingOpen, detailIndex]);

  const isOpen = (id: PanelId) => panel === id;

  return (
    <div ref={shellRef} className={styles.shell}>
      <div className={styles.frame}>
        <Stage
          locale={locale}
          t={t.stage}
          footer={t.footer}
          legalLabel={t.legal.kicker}
          receded={anythingOpen}
          onOpenProjects={() => openPanel("projects")}
          onOpenContact={() => openPanel("contact")}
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
          t={t}
          open={isOpen("projects")}
          detailIndex={detailIndex}
          onOpenDetail={openDetail}
          onCloseDetail={closeDetail}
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
