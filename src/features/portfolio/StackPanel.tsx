"use client";

import { useState } from "react";
import type { Translations } from "@/i18n";
import { Drawer, revealStyle } from "./Drawer";
import { PanelHeader } from "./PanelHeader";
import shared from "./Portfolio.module.css";
import styles from "./StackPanel.module.css";

type StackPanelProps = {
  t: Translations;
  open: boolean;
  suspended: boolean;
  onClose: () => void;
};

export function StackPanel({ t, open, suspended, onClose }: StackPanelProps) {
  const copy = t.stack;
  const [selected, setSelected] = useState(0);
  const group = copy.groups[selected];

  return (
    <Drawer
      id="stack"
      label={t.rail.items.stack}
      open={open}
      suspended={suspended}
    >
      <div className={shared.drawerScroll}>
        <PanelHeader
          kicker={copy.kicker}
          title={copy.heading}
          closeLabel={t.rail.closePanel.replace(
            "{section}",
            t.rail.items.stack,
          )}
          onClose={onClose}
        />

        <div
          role="group"
          aria-label={copy.groupsLabel}
          className={`${styles.chips} ${shared.reveal}`}
          style={revealStyle(1)}
        >
          {copy.groups.map((item, index) => (
            <button
              key={item.title}
              type="button"
              className={styles.chip}
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
            >
              <span className={styles.chipNumber} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.title}
            </button>
          ))}
        </div>

        <div
          className={`${styles.content} ${shared.reveal}`}
          style={revealStyle(2)}
        >
          <div key={selected} className={styles.group} aria-live="polite">
            <p className={styles.core}>
              {group.core} <span className={styles.more}>{group.more}</span>
            </p>
            <p className={styles.detail}>{group.detail}</p>
          </div>
          <p className={styles.legend}>
            <span>{copy.legendDaily}</span>
            <span className={styles.more}>{copy.legendComfortable}</span>
          </p>
        </div>
      </div>
    </Drawer>
  );
}
