"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { useFocusScope } from "./useFocusScope";
import type { PanelId } from "./panels";
import styles from "./Portfolio.module.css";

type DrawerProps = {
  id: PanelId;
  label: string;
  open: boolean;
  /** Keeps the drawer unreachable while something else sits on top of it. */
  suspended?: boolean;
  children: ReactNode;
};

/** Side panel that slides over the stage. Closed drawers are fully inert. */
export function Drawer({ id, label, open, suspended, children }: DrawerProps) {
  const ref = useRef<HTMLElement>(null);
  useFocusScope(open && !suspended, ref, "[data-panel-close]");

  return (
    <section
      ref={ref}
      id={`panel-${id}`}
      data-panel={id}
      aria-label={label}
      className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`}
      inert={!open || suspended}
    >
      {children}
    </section>
  );
}

/** Position of an element in the drawer's staggered entrance. */
export function revealStyle(index: number): CSSProperties {
  return { "--i": index } as CSSProperties;
}
