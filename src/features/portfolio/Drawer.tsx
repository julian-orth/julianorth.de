"use client";

import {
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useFocusScope } from "./useFocusScope";
import { useSheetDismiss } from "./sheetGesture";
import type { PanelId } from "./panels";
import styles from "./Portfolio.module.css";

type DrawerProps = {
  id: PanelId;
  label: string;
  open: boolean;
  /** Closes the drawer; also run when it is swiped down on small screens. */
  onDismiss: () => void;
  children: ReactNode;
};

/**
 * Side panel that slides over the stage; a bottom sheet on small screens,
 * where it can be swiped down to close. Closed drawers are fully inert.
 */
export function Drawer({ id, label, open, onDismiss, children }: DrawerProps) {
  const ref = useRef<HTMLElement>(null);
  useFocusScope(open, ref, "[data-panel-close]");
  useSheetDismiss(ref, open, onDismiss);

  // Every opening starts at the top, wherever the drawer was left scrolled
  // last time. Runs before paint, while the drawer is still off screen.
  useLayoutEffect(() => {
    if (!open) return;
    ref.current
      // drawerScroll composes scrollArea, so the name holds two classes.
      ?.querySelectorAll<HTMLElement>(`.${styles.drawerScroll.split(" ")[0]}`)
      .forEach((scroller) => {
        scroller.scrollTop = 0;
      });
  }, [open]);

  return (
    <section
      ref={ref}
      id={`panel-${id}`}
      data-panel={id}
      aria-label={label}
      className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`}
      inert={!open}
    >
      {children}
    </section>
  );
}

/** Position of an element in the drawer's staggered entrance. */
export function revealStyle(index: number): CSSProperties {
  return { "--i": index } as CSSProperties;
}
