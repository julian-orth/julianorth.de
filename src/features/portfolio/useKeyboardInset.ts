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

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const focused = document.activeElement;
        const inset = Math.round(
          window.innerHeight - viewport.height - viewport.offsetTop,
        );

        if (!isEditable(focused) || inset < MIN_KEYBOARD_PX) {
          shell.removeAttribute("data-keyboard");
          shell.style.removeProperty("--keyboard");
          return;
        }

        shell.style.setProperty("--keyboard", `${inset}px`);
        shell.setAttribute("data-keyboard", "");
        // Undo the page pan; the sheet now ends above the keyboard.
        if (window.scrollY !== 0) window.scrollTo(0, 0);
        // The whole field box (label, frame) when there is one, not just
        // the bare input inside it; scroll-margin adds some air around it.
        (
          focused.closest<HTMLElement>("[data-field]") ?? focused
        ).scrollIntoView({ block: "nearest" });
      });
    };

    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    document.addEventListener("focusin", update);
    document.addEventListener("focusout", update);
    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
      document.removeEventListener("focusin", update);
      document.removeEventListener("focusout", update);
      shell.removeAttribute("data-keyboard");
      shell.style.removeProperty("--keyboard");
    };
  }, [shellRef]);
}
