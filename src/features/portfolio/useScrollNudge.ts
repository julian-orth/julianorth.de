"use client";

import { useEffect, type RefObject } from "react";

/** Minimum time between two nudges, so a long scroll gesture nudges once. */
const COOLDOWN_MS = 1000;
/** How long the nudge state stays on (matches the CSS animations). */
const NUDGE_MS = 1400;
/**
 * Quiet time after the last real scroll. Scrolling runs ahead of passive
 * listeners, so "at the bottom" alone would also fire on the very scroll that
 * reaches it; only a stage that already rested at the bottom gets nudged.
 */
const SETTLED_MS = 200;
/** Finger travel that counts as a swipe-to-scroll on touch screens. */
const SWIPE_PX = 30;

const SCROLL_KEYS = new Set(["ArrowDown", "PageDown", "End", " "]);

/**
 * The stage is one screen and does not scroll: navigation happens on the
 * rail. When someone tries to scroll down anyway (wheel, trackpad, swipe or
 * keys) and the stage has nothing more to show, the shell gets a short
 * `data-nudge` state; the CSS then highlights the hint and ripples the tabs.
 *
 * Only active while no drawer is open; drawers scroll on their own.
 */
export function useScrollNudge(
  shellRef: RefObject<HTMLElement | null>,
  active: boolean,
) {
  useEffect(() => {
    const shell = shellRef.current;
    const stage = shell?.querySelector<HTMLElement>("[data-stage-scroll]");
    if (!shell || !stage || !active) return;

    const atBottom = () =>
      stage.scrollTop + stage.clientHeight >= stage.scrollHeight - 1;

    let lastNudge = 0;
    let clearTimer = 0;
    // Since when the stage has rested at the bottom (null: it has not). A
    // stage with nothing to scroll has always been there.
    let bottomSince: number | null = atBottom() ? -Infinity : null;
    const onScroll = () => {
      if (!atBottom()) bottomSince = null;
      else bottomSince ??= performance.now();
    };

    const nudge = () => {
      const now = performance.now();
      if (now - lastNudge < COOLDOWN_MS) return;
      if (bottomSince === null || now - bottomSince < SETTLED_MS) return;
      if (!atBottom()) return;
      lastNudge = now;
      // Restart the CSS animations even if a nudge is still running.
      delete shell.dataset.nudge;
      void shell.offsetWidth;
      shell.dataset.nudge = "";
      window.clearTimeout(clearTimer);
      clearTimer = window.setTimeout(() => delete shell.dataset.nudge, NUDGE_MS);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.deltaY > 4) nudge();
    };

    let touchStartY: number | null = null;
    const onTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches.length === 1 ? event.touches[0].clientY : null;
    };
    const onTouchMove = (event: TouchEvent) => {
      if (touchStartY === null) return;
      // Finger moving up means "scroll down".
      if (touchStartY - event.touches[0].clientY > SWIPE_PX) {
        touchStartY = null;
        nudge();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!SCROLL_KEYS.has(event.key) || event.defaultPrevented) return;
      const target = event.target as HTMLElement | null;
      // Space on a button or in a field means something else.
      if (target?.closest("button, a, input, textarea, select, [contenteditable]")) {
        if (event.key === " ") return;
        if (target.closest("input, textarea, select, [contenteditable]")) return;
      }
      nudge();
    };

    stage.addEventListener("scroll", onScroll, { passive: true });
    stage.addEventListener("wheel", onWheel, { passive: true });
    stage.addEventListener("touchstart", onTouchStart, { passive: true });
    stage.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      stage.removeEventListener("scroll", onScroll);
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(clearTimer);
      delete shell.dataset.nudge;
    };
  }, [shellRef, active]);
}
