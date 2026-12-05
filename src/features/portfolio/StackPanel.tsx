import type { Translations } from "@/i18n";
import { Drawer, revealStyle } from "./Drawer";
import { PanelHeader } from "./PanelHeader";
import shared from "./Portfolio.module.css";
import styles from "./StackPanel.module.css";

type StackPanelProps = {
  t: Translations;
  open: boolean;
  onClose: () => void;
};

export function StackPanel({ t, open, onClose }: StackPanelProps) {
  const copy = t.stack;

  return (
    <Drawer id="stack" label={t.rail.items.stack} open={open} onDismiss={onClose}>
      <PanelHeader
        kicker={copy.kicker}
        title={copy.heading}
        closeLabel={t.rail.closePanel.replace("{section}", t.rail.items.stack)}
        onClose={onClose}
      />
      <div className={shared.drawerScroll}>
        <div
          className={`${styles.table} ${shared.reveal}`}
          style={revealStyle(1)}
        >
          <div className={styles.head} aria-hidden="true">
            <span />
            <span>{copy.ruleLabel}</span>
            <span>{copy.meaningLabel}</span>
            <span>{copy.toolsLabel}</span>
          </div>
          <ol className={styles.rows}>
            {copy.rows.map((row, index) => (
              <li key={row.rule} className={styles.row}>
                <span className={styles.num} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.rule}>{row.rule}</h3>
                <p className={styles.text}>{row.text}</p>
                <ul className={styles.tools} aria-label={copy.toolsLabel}>
                  {row.tools.map((tool) => (
                    <li key={tool} className={styles.tool}>
                      {tool}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Drawer>
  );
}
