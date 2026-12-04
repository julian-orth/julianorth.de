import { useEffect, type RefObject } from "react";

/**
 * Moves focus into `containerRef` when `open` becomes true and hands it back
 * to the previously focused element when it closes again.
 *
 * Focus is only restored if it is still inside the container (or was lost to
 * <body>), so switching straight from one panel to another keeps the focus the
 * newly opened panel just claimed.
 */
export function useFocusScope(
  open: boolean,
  containerRef: RefObject<HTMLElement | null>,
  initialFocusSelector: string,
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!open || !container) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    container
      .querySelector<HTMLElement>(initialFocusSelector)
      ?.focus({ preventScroll: true });

    return () => {
      const active = document.activeElement;
      const focusIsLost = !active || active === document.body;
      if (focusIsLost || container.contains(active)) {
        previouslyFocused?.focus({ preventScroll: true });
      }
    };
  }, [open, containerRef, initialFocusSelector]);
}
