import type { ReactNode } from "react";
import { X } from "lucide-react";
import { revealStyle } from "./Drawer";
import styles from "./Portfolio.module.css";

type PanelHeaderProps = {
  kicker?: string;
  title: ReactNode;
  titleClassName?: string;
  closeLabel: string;
  onClose: () => void;
};

export function PanelHeader({
  kicker,
  title,
  titleClassName,
  closeLabel,
  onClose,
}: PanelHeaderProps) {
  return (
    <div
      className={`${styles.panelHeader} ${styles.reveal}`}
      style={revealStyle(0)}
    >
      <div className={styles.panelTitles}>
        {kicker ? <span className={styles.kicker}>{kicker}</span> : null}
        <h2 className={titleClassName ?? styles.panelTitle}>{title}</h2>
      </div>
      <button
        type="button"
        className={styles.closeButton}
        onClick={onClose}
        aria-label={closeLabel}
        data-panel-close
      >
        <X size={20} strokeWidth={2.4} aria-hidden="true" />
      </button>
    </div>
  );
}
