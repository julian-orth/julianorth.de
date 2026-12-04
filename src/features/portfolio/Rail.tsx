import {
  PANEL_NUMBER,
  RAIL_PANELS,
  type PanelId,
  type RailPanelId,
} from "./panels";
import type { Translations } from "@/i18n";
import styles from "./Portfolio.module.css";

type RailProps = {
  labels: Translations["rail"];
  active: PanelId | null;
  onToggle: (id: RailPanelId) => void;
};

/** Vertical tab navigation; becomes a bottom bar on small screens. */
export function Rail({ labels, active, onToggle }: RailProps) {
  return (
    <nav className={styles.rail} aria-label={labels.label}>
      {RAIL_PANELS.map((id) => (
        <button
          key={id}
          type="button"
          data-panel={id}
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
