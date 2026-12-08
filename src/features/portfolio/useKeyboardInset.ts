"use client";

import { useEffect, type RefObject } from "react";

/** Below this the difference is browser chrome, not an on-screen keyboard. */
const MIN_KEYBOARD_PX = 80;

function isEditable(element: Element | null): element is HTMLElement {
  return (
    element instanceof HTMLElement &&
    (element.matches("input, textarea, select") || element.isContentEditable)
  );
}

/**
 * iOS lays its keyboard over the page instead of shrinking it, then pans the
 * whole page up to keep the focused field visible. Whenever the keyboard
 * changes height (autofill bar appearing or going away, switching fields),
 * it pans again and the sheet visibly jumps.
 *
 * While a field has focus and a keyboard covers the screen, the shell gets
 * `data-keyboard` and `--keyboard` (its height). The CSS lifts the open
 * sheet to sit right above the keyboard, so nothing needs panning; the field
 * is scrolled into view inside the sheet instead.
 */
export function useKeyboardInset(shellRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const shell = shellRef.current;
    const viewport = window.visualViewport;
    if (!shell || !viewport) return;

    let frame = 0;
    let lastInset = 0;
    let lastFocused: Element | null = null;

    const clear = () => {
      shell.removeAttribute("data-keyboard");
      shell.style.removeProperty("--keyboard");
      lastInset = 0;
      lastFocused = null;
    };

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const inset = Math.round(
          window.innerHeight - viewport.height - viewport.offsetTop,
        );
        // Only a keyboard that has actually closed resets the layout. Moving
        // between fields (the keyboard's up/down arrows) briefly leaves no
        // field focused; collapsing the sheet in that moment would make it
        // jump and could throw off iOS's own field navigation.
        if (inset < MIN_KEYBOARD_PX) {
          clear();
          return;
        }

        const focused = document.activeElement;
        if (!isEditable(focused)) return;

        if (inset !== lastInset) {
          shell.style.setProperty("--keyboard", `${inset}px`);
          shell.setAttribute("data-keyboard", "");
          // Undo the page pan; the sheet now ends above the keyboard.
          if (window.scrollY !== 0) window.scrollTo(0, 0);
        }

        // Scroll only when the field or the keyboard changed, not on every
        // viewport event, so it never fights scrolling iOS already does.
        if (focused !== lastFocused || inset !== lastInset) {
          // The whole field box (label, frame) when there is one, not just
          // the bare input inside it; scroll-margin adds some air around it.
          (
            focused.closest<HTMLElement>("[data-field]") ?? focused
          ).scrollIntoView({ block: "nearest" });
        }

        lastInset = inset;
        lastFocused = focused;
      });
    };

    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    document.addEventListener("focusin", update);
    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
      document.removeEventListener("focusin", update);
      clear();
    };
  }, [shellRef]);
}
