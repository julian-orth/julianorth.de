"use client";

import { useRef, type CSSProperties } from "react";
import {
  PANEL_NUMBER,
  RAIL_PANELS,
  type PanelId,
  type RailPanelId,
} from "./panels";
import type { Translations } from "@/i18n";
import { useRailSwipe } from "./sheetGesture";
import styles from "./Portfolio.module.css";

type RailProps = {
  labels: Translations["rail"];
  active: PanelId | null;
  onToggle: (id: RailPanelId) => void;
};

/**
 * Vertical tab navigation; becomes a bottom bar on small screens, where a tab
 * can also be swiped up to pull its sheet open (and down to close it).
 */
export function Rail({ labels, active, onToggle }: RailProps) {
  const ref = useRef<HTMLElement>(null);
  useRailSwipe(ref, active, (id) => onToggle(id as RailPanelId));

  return (
    <nav ref={ref} className={styles.rail} aria-label={labels.label}>
      {RAIL_PANELS.map((id, index) => (
        <button
          key={id}
          type="button"
          data-panel={id}
          // Position in the nudge ripple (see useScrollNudge).
          style={{ "--n": index } as CSSProperties}
          className={`${styles.tab} ${active === id ? styles.tabActive : ""}`}
          aria-expanded={active === id}
          aria-controls={`panel-${id}`}
          onClick={() => onToggle(id)}
        >
          <span className={styles.tabNumber} aria-hidden="true">
            {PANEL_NUMBER[id]}
          </span>
          {labels.items[id]}
        </button>
      ))}
    </nav>
  );
}
