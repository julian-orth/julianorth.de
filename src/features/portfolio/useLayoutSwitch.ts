"use client";

import { useEffect, type RefObject } from "react";

/**
 * Must match the media query in Portfolio.module.css that turns the side
 * rail into the bottom bar and the drawers into sheets.
 */
export const COMPACT_LAYOUT_QUERY = "(max-width: 760px), (max-height: 500px)";

/** How long transitions stay off after the layout has switched. */
const SETTLE_MS = 120;

/**
 * Drawers, tabs and the stage animate between their states. When the window
 * is resized across the breakpoint, closed drawers would otherwise fly from
 * their side position to their bottom position (and tabs grow and shrink) in
 * plain sight. While the layout switches, the shell gets `data-layout-switch`
 * and the CSS turns every transition off, so the new layout simply appears.
 *
 * Listens to the breakpoint only, not to every resize: mobile browsers fire
 * resize events while their toolbars collapse, which must not cut short a
 * sheet that is opening.
 */
export function useLayoutSwitch(shellRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;

    const query = window.matchMedia(COMPACT_LAYOUT_QUERY);
    let timer: number | undefined;

    const onChange = () => {
      shell.setAttribute("data-layout-switch", "");
      window.clearTimeout(timer);
      timer = window.setTimeout(
        () => shell.removeAttribute("data-layout-switch"),
        SETTLE_MS,
      );
    };

    query.addEventListener("change", onChange);
    return () => {
      query.removeEventListener("change", onChange);
      window.clearTimeout(timer);
      shell.removeAttribute("data-layout-switch");
    };
  }, [shellRef]);
}
