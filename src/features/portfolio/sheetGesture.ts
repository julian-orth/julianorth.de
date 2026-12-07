"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Touch gestures for the bottom sheets of the small-screen layout:
 * drag an open sheet down to close it, swipe a rail tab up to pull its sheet
 * open. Works like native sheets:
 *
 * - The sheet follows the finger 1:1 through `transform` only, written on
 *   every move, so dragging never re-renders React and never stutters.
 * - Inside scrolling content a downward drag only takes over when the content
 *   is scrolled to the very top; otherwise the content scrolls as usual.
 * - On release, distance and flick velocity decide; the settle starts at
 *   exactly the finger's speed and eases out, so there is no jump between
 *   drag and motion, and no slam at the end.
 * - Touch events (not pointer events) because only a non-passive touchmove can
 *   stop iOS from starting its own scroll once we have taken over.
 *
 * State is committed (open/close) the moment the finger lifts, so the stage
 * dims or brightens alongside the sheet; inline styles keep control of the
 * sheet's position until its own animation ends and are then removed, at which
 * point the CSS class already describes the same position.
 */

/** Same breakpoint as the bottom-bar layout in Portfolio.module.css. */
const SHEET_QUERY = "(max-width: 760px), (max-height: 500px)";
/** Movement before a touch counts as a drag or a scroll. */
const SLOP = 8;
/** Touches this close to a sheet's top edge always grab the sheet. */
const HANDLE_ZONE = 32;
/** Share of the sheet's height that decides on a slow release. */
const DISTANCE_THRESHOLD = 0.25;
/** Flick speed (px/ms) that decides regardless of distance. */
const FLICK_VELOCITY = 0.5;
/** Closed sheets sit at translateY(104%), see .drawer in the CSS. */
const CLOSED_OFFSET = 1.04;
/** Pull needed to close from a bottom tab, which sits at the screen edge. */
const TAB_CLOSE_DISTANCE = 36;
/** Settle length: a base plus a little per pixel still to travel. */
const SETTLE_BASE_MS = 220;
const SETTLE_PER_PX_MS = 0.35;
const SETTLE_MIN_MS = 240;
const SETTLE_MAX_MS = 440;
/** x1 of the settle curve; y1 follows from the finger's speed. */
const CURVE_X1 = 0.25;

const isSheetLayout = () => window.matchMedia(SHEET_QUERY).matches;

/** Lets a nested sheet (project detail) claim a touch before its parent. */
const claimed = new WeakSet<TouchEvent>();

/** Resistance once the sheet is pulled past its open position. */
function rubberBand(overshoot: number) {
  return 24 * (1 - 1 / (overshoot / 80 + 1));
}

type Sample = { y: number; t: number };

/**
 * Velocity in px/ms over the ~100 ms before the finger lifted; positive is
 * downwards. iOS sends no moves while a finger rests, so the release itself
 * is a sample: a drag that paused before letting go reads as slow, not as
 * the flick it was a moment earlier.
 */
function velocityOf(samples: Sample[], release: Sample) {
  const all = [...samples, release];
  const first = all.find((s) => release.t - s.t <= 100) ?? release;
  const dt = release.t - first.t;
  return dt > 0 ? (release.y - first.y) / dt : 0;
}

/** Where the finger was when it lifted. */
function releaseSample(event: TouchEvent, fallback: Sample): Sample {
  const touch = event.changedTouches[0];
  return touch ? { y: touch.clientY, t: event.timeStamp } : fallback;
}

/**
 * Duration and easing for a settle that leaves the finger at exactly the
 * speed it had and then eases out into the target: the curve's starting
 * slope is the finger's velocity, so there is neither a jump nor a surge
 * when the hand lets go. A release towards the target that is too fast for
 * the curve shortens the settle instead of exceeding the finger's speed.
 */
function settleCurve(distance: number, velocity: number) {
  let duration = Math.min(
    Math.max(SETTLE_BASE_MS + distance * SETTLE_PER_PX_MS, SETTLE_MIN_MS),
    SETTLE_MAX_MS,
  );
  // Speed along the way, as a share of the average speed (distance/duration).
  const speed = Math.max(velocity, 0);
  let slope = (speed * duration) / distance;
  if (slope > 1 / CURVE_X1) {
    duration = Math.max(distance / (speed * CURVE_X1), 120);
    slope = 1 / CURVE_X1;
  }
  const y1 = (CURVE_X1 * slope).toFixed(3);
  return {
    duration: Math.round(duration),
    easing: `cubic-bezier(${CURVE_X1}, ${y1}, 0.3, 1)`,
  };
}

type Mode = "close" | "open";

/**
 * Each drag bumps its sheet's generation, so the cleanup of an earlier settle
 * that is still running can never strip the styles of a newer drag.
 */
const generations = new WeakMap<HTMLElement, number>();

/** The settle animation a sheet is running, so a new drag can take over. */
const settles = new WeakMap<HTMLElement, Animation>();

/** Drives one sheet through a drag and its settle animation. */
class SheetDrag {
  private readonly closedY: number;
  /** Position when the finger took the sheet; drags are relative to it. */
  private readonly baseY: number;
  private y: number;
  private readonly generation: number;

  constructor(
    private readonly el: HTMLElement,
    readonly mode: Mode,
  ) {
    this.closedY = el.offsetHeight * CLOSED_OFFSET;
    this.generation = (generations.get(el) ?? 0) + 1;
    generations.set(el, this.generation);

    // Start from where the sheet really is, even mid-animation (a tap that
    // is still sliding it, or an earlier settle), so taking it never jumps.
    // Read before transitions and settles are stopped, which would snap it.
    const { transform } = getComputedStyle(el);
    const current =
      transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42;
    settles.get(el)?.cancel();
    settles.delete(el);
    this.baseY = Number.isFinite(current)
      ? Math.min(Math.max(current, 0), this.closedY)
      : mode === "close"
        ? 0
        : this.closedY;
    this.y = this.baseY;

    // Keeps the staggered content visible while the sheet is in hand.
    el.dataset.dragging = "";
    el.style.transition = "none";
    el.style.willChange = "transform";
    this.write();
  }

  /**
   * dy: finger travel since the drag began, positive is downwards. Written
   * straight away (a transform write is cheap and forces no layout), so the
   * sheet shows the newest finger position in the very next frame.
   */
  move(dy: number) {
    const raw = this.baseY + dy;
    this.y = raw < 0 ? -rubberBand(-raw) : Math.min(raw, this.closedY);
    this.write();
  }

  /**
   * Decides where the sheet goes; velocity in px/ms, positive downwards.
   * `closeDistance` overrides the travel needed to close: from a bottom tab
   * the finger only has the last few dozen pixels of the screen to go.
   */
  release(velocity: number, closeDistance?: number): "open" | "closed" {
    const height = this.closedY / CLOSED_OFFSET;
    if (this.mode === "close") {
      if (velocity > FLICK_VELOCITY) return "closed";
      if (velocity < -FLICK_VELOCITY) return "open";
      const needed = closeDistance ?? height * DISTANCE_THRESHOLD;
      return this.y - this.baseY > needed ? "closed" : "open";
    }
    if (velocity < -FLICK_VELOCITY) return "open";
    if (velocity > FLICK_VELOCITY) return "closed";
    return this.closedY - this.y > height * DISTANCE_THRESHOLD * 0.8
      ? "open"
      : "closed";
  }

  /**
   * Slides to the target, starting at the finger's speed, then cleans up.
   *
   * A Web Animation starts in the very frame the finger lifts (a CSS
   * transition needs the start position painted first) and runs on the
   * compositor, so the re-render that the open/close state triggers at the
   * same moment cannot make the sheet stall.
   */
  settle(target: "open" | "closed", velocity: number) {
    const from = this.y;
    const to = target === "open" ? 0 : this.closedY;
    const distance = Math.abs(to - from);

    const el = this.el;
    this.y = to;
    // The end position, held inline until the CSS class takes over.
    this.write();

    const finish = () => {
      if (generations.get(el) !== this.generation) return;
      settles.delete(el);
      // The CSS class now describes the same position, so this is invisible.
      el.style.removeProperty("transition");
      el.style.removeProperty("transform");
      el.style.removeProperty("will-change");
      delete el.dataset.dragging;
    };

    if (typeof el.animate !== "function" || distance < 1) {
      finish();
      return;
    }

    // Velocity is positive downwards; measured towards the target here.
    const towards = to >= from ? velocity : -velocity;
    const { duration, easing } = settleCurve(distance, towards);
    const animation = el.animate(
      [
        { transform: `translate3d(0, ${from}px, 0)` },
        { transform: `translate3d(0, ${to}px, 0)` },
      ],
      { duration, easing },
    );
    settles.set(el, animation);
    // A cancelled settle belongs to a newer drag, which cleans up itself.
    animation.finished.then(finish, () => {});
  }

  private write() {
    this.el.style.transform = `translate3d(0, ${this.y}px, 0)`;
  }
}

/** True while a sheet is still sliding (CSS transition or a settle). */
function isMoving(el: HTMLElement) {
  return (
    Boolean(el.style.transform) ||
    el.getAnimations().some((animation) => animation.playState === "running")
  );
}

/** Nearest scrollable ancestor of `target` inside `root`, if any. */
function scrollParent(target: Element, root: HTMLElement) {
  for (let el: Element | null = target; el && el !== root; el = el.parentElement) {
    const { overflowY } = getComputedStyle(el);
    if (
      (overflowY === "auto" || overflowY === "scroll") &&
      el.scrollHeight > el.clientHeight
    ) {
      return el;
    }
  }
  return null;
}

type Gesture = {
  startX: number;
  startY: number;
  dragStartY: number;
  state: "pending" | "drag" | "ignore";
  samples: Sample[];
  drag: SheetDrag | null;
};

/**
 * Drag-down-to-close for an open sheet. `onDismiss` runs when the finger lifts
 * and the sheet is on its way out.
 */
export function useSheetDismiss(
  ref: RefObject<HTMLElement | null>,
  open: boolean,
  onDismiss: () => void,
) {
  const onDismissRef = useRef(onDismiss);
  useEffect(() => {
    onDismissRef.current = onDismiss;
  });

  useEffect(() => {
    const sheet = ref.current;
    if (!sheet || !open) return;

    let gesture: Gesture | null = null;
    let scroller: Element | null = null;
    let fromHandle = false;

    const onStart = (event: TouchEvent) => {
      gesture = null;
      if (claimed.has(event) || event.touches.length !== 1) return;
      if (!isSheetLayout()) return;
      const target = event.target as Element;
      if (target.closest("input, textarea, select, [contenteditable]")) return;

      claimed.add(event);
      const touch = event.touches[0];
      scroller = scrollParent(target, sheet);
      fromHandle =
        touch.clientY - sheet.getBoundingClientRect().top < HANDLE_ZONE;
      gesture = {
        startX: touch.clientX,
        startY: touch.clientY,
        dragStartY: touch.clientY,
        state: "pending",
        samples: [{ y: touch.clientY, t: event.timeStamp }],
        // A sheet still sliding in stops under the finger right away, like a
        // native sheet; if no drag follows it simply continues (see below).
        drag: isMoving(sheet) ? new SheetDrag(sheet, "close") : null,
      };
    };

    const onMove = (event: TouchEvent) => {
      if (!gesture || gesture.state === "ignore") return;
      const touch = event.touches[0];
      const dx = touch.clientX - gesture.startX;
      const dy = touch.clientY - gesture.startY;

      if (gesture.state === "pending") {
        const atTop = !scroller || scroller.scrollTop <= 0;
        // iOS decides on the first move whether it scrolls (or bounces) the
        // content itself; once it does, later moves can no longer be
        // cancelled and the sheet and the bounce fight each other. So a
        // move that may become a drag is held back from the start.
        const mayDrag =
          Math.abs(dy) >= Math.abs(dx) && (fromHandle || (dy > 0 && atTop));
        if (mayDrag && event.cancelable) event.preventDefault();
        if (Math.abs(dx) < SLOP && Math.abs(dy) < SLOP) return;
        const vertical = Math.abs(dy) > Math.abs(dx);
        const canGrab =
          vertical && (fromHandle || !scroller || (dy > 0 && atTop));
        if (!canGrab) {
          gesture.state = "ignore";
          // Held only because it was moving: let it finish opening.
          gesture.drag?.settle("open", 0);
          gesture.drag = null;
          return;
        }
        gesture.state = "drag";
        gesture.dragStartY = touch.clientY;
        gesture.drag ??= new SheetDrag(sheet, "close");
      }

      if (event.cancelable) event.preventDefault();
      gesture.samples.push({ y: touch.clientY, t: event.timeStamp });
      if (gesture.samples.length > 12) gesture.samples.shift();
      gesture.drag?.move(touch.clientY - gesture.dragStartY);
    };

    const onEnd = (event: TouchEvent) => {
      const current = gesture;
      gesture = null;
      if (!current?.drag) return;
      // A tap on a sheet that was held mid-slide: carry on opening.
      if (current.state !== "drag") {
        current.drag.settle("open", 0);
        return;
      }
      const velocity = velocityOf(
        current.samples,
        releaseSample(event, current.samples[current.samples.length - 1]),
      );
      const target = current.drag.release(velocity);
      if (target === "closed") onDismissRef.current();
      current.drag.settle(target, velocity);
    };

    sheet.addEventListener("touchstart", onStart, { passive: true });
    sheet.addEventListener("touchmove", onMove, { passive: false });
    sheet.addEventListener("touchend", onEnd);
    sheet.addEventListener("touchcancel", onEnd);
    return () => {
      sheet.removeEventListener("touchstart", onStart);
      sheet.removeEventListener("touchmove", onMove);
      sheet.removeEventListener("touchend", onEnd);
      sheet.removeEventListener("touchcancel", onEnd);
    };
  }, [ref, open]);
}

/**
 * Swipe gestures on the rail tabs: up on a tab pulls its sheet open, down on
 * the active tab pushes its sheet closed. A plain tap still toggles via click.
 */
export function useRailSwipe(
  ref: RefObject<HTMLElement | null>,
  active: string | null,
  onToggle: (id: string) => void,
) {
  const stateRef = useRef({ active, onToggle });
  useEffect(() => {
    stateRef.current = { active, onToggle };
  });

  useEffect(() => {
    const rail = ref.current;
    if (!rail) return;

    let gesture: (Gesture & { id: string; mode: Mode }) | null = null;

    const onStart = (event: TouchEvent) => {
      gesture = null;
      if (event.touches.length !== 1 || !isSheetLayout()) return;
      const tab = (event.target as Element).closest<HTMLElement>(
        "[data-panel]",
      );
      const id = tab?.dataset.panel;
      if (!id) return;

      const { active } = stateRef.current;
      // Up opens when nothing is open; down closes the active tab's sheet.
      // Switching between sheets stays a tap.
      let mode: Mode;
      if (active === null) mode = "open";
      else if (active === id) mode = "close";
      else return;

      const touch = event.touches[0];
      gesture = {
        id,
        mode,
        startX: touch.clientX,
        startY: touch.clientY,
        dragStartY: touch.clientY,
        state: "pending",
        samples: [{ y: touch.clientY, t: event.timeStamp }],
        drag: null,
      };
    };

    const onMove = (event: TouchEvent) => {
      if (!gesture || gesture.state === "ignore") return;
      const touch = event.touches[0];
      const dx = touch.clientX - gesture.startX;
      const dy = touch.clientY - gesture.startY;

      if (gesture.state === "pending") {
        if (Math.abs(dx) < SLOP && Math.abs(dy) < SLOP) return;
        const rightWay = gesture.mode === "open" ? dy < 0 : dy > 0;
        const sheet = document.getElementById(`panel-${gesture.id}`);
        if (!sheet || Math.abs(dy) <= Math.abs(dx) || !rightWay) {
          gesture.state = "ignore";
          return;
        }
        gesture.state = "drag";
        gesture.dragStartY = touch.clientY;
        gesture.drag = new SheetDrag(sheet, gesture.mode);
      }

      if (event.cancelable) event.preventDefault();
      gesture.samples.push({ y: touch.clientY, t: event.timeStamp });
      if (gesture.samples.length > 12) gesture.samples.shift();
      gesture.drag?.move(touch.clientY - gesture.dragStartY);
    };

    const onEnd = (event: TouchEvent) => {
      const current = gesture;
      gesture = null;
      if (!current?.drag) return;

      // The finger lifted on the tab: swallow the click that may follow.
      const swallow = (event: MouseEvent) => {
        event.preventDefault();
        event.stopPropagation();
      };
      rail.addEventListener("click", swallow, { capture: true, once: true });
      window.setTimeout(
        () => rail.removeEventListener("click", swallow, { capture: true }),
        400,
      );

      const velocity = velocityOf(
        current.samples,
        releaseSample(event, current.samples[current.samples.length - 1]),
      );
      const target = current.drag.release(velocity, TAB_CLOSE_DISTANCE);
      const wasOpen = current.mode === "close";
      if ((target === "open") !== wasOpen) stateRef.current.onToggle(current.id);
      current.drag.settle(target, velocity);
    };

    rail.addEventListener("touchstart", onStart, { passive: true });
    rail.addEventListener("touchmove", onMove, { passive: false });
    rail.addEventListener("touchend", onEnd);
    rail.addEventListener("touchcancel", onEnd);
    return () => {
      rail.removeEventListener("touchstart", onStart);
      rail.removeEventListener("touchmove", onMove);
      rail.removeEventListener("touchend", onEnd);
      rail.removeEventListener("touchcancel", onEnd);
    };
  }, [ref]);
}
