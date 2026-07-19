"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { stripLocalePrefix } from "../i18n/routing";
import styles from "./RouteEffects.module.css";

const LOADER_SHOW_DELAY_MS = 120;
const LOADER_MIN_VISIBLE_MS = 420;
const LOADER_FORCE_RESET_MS = 8000;

export default function RouteEffects() {
  const pathname = usePathname();
  const [pendingPath, setPendingPath] = useState<string | null>(null);
  const [showLoader, setShowLoader] = useState(false);
  const showLoaderTimerRef = useRef<number | null>(null);
  const hideLoaderTimerRef = useRef<number | null>(null);
  const forceResetTimerRef = useRef<number | null>(null);
  const loaderVisibleSinceRef = useRef<number | null>(null);

  useEffect(() => {
    if (!("scrollRestoration" in window.history)) {
      return;
    }

    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash;

    if (hash.length > 1) {
      const targetId = decodeURIComponent(hash.slice(1));
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({ block: "start", behavior: "smooth" });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    });
  }, [pathname]);

  useEffect(() => {
    const clearPendingTimers = () => {
      if (showLoaderTimerRef.current !== null) {
        window.clearTimeout(showLoaderTimerRef.current);
        showLoaderTimerRef.current = null;
      }

      if (hideLoaderTimerRef.current !== null) {
        window.clearTimeout(hideLoaderTimerRef.current);
        hideLoaderTimerRef.current = null;
      }

      if (forceResetTimerRef.current !== null) {
        window.clearTimeout(forceResetTimerRef.current);
        forceResetTimerRef.current = null;
      }
    };

    const finishPendingTransition = () => {
      const visibleSince = loaderVisibleSinceRef.current;

      if (!showLoader || visibleSince === null) {
        setPendingPath(null);
        setShowLoader(false);
        loaderVisibleSinceRef.current = null;
        return;
      }

      const elapsed = Date.now() - visibleSince;
      const remaining = Math.max(0, LOADER_MIN_VISIBLE_MS - elapsed);

      if (remaining === 0) {
        setPendingPath(null);
        setShowLoader(false);
        loaderVisibleSinceRef.current = null;
        return;
      }

      hideLoaderTimerRef.current = window.setTimeout(() => {
        setPendingPath(null);
        setShowLoader(false);
        loaderVisibleSinceRef.current = null;
      }, remaining);
    };

    const onPathSettled = () => {
      if (!pendingPath) return;
      if (window.location.pathname !== pendingPath) return;

      clearPendingTimers();
      finishPendingTransition();
    };

    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;

      if (!anchor) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("mailto:") || href.startsWith("tel:"))
        return;

      let nextUrl: URL;
      try {
        nextUrl = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (nextUrl.origin !== window.location.origin) return;

      const currentPath = `${window.location.pathname}${window.location.search}`;
      const targetPath = `${nextUrl.pathname}${nextUrl.search}`;
      const onlyHashChanged =
        currentPath === targetPath &&
        nextUrl.hash &&
        nextUrl.hash !== window.location.hash;

      if (onlyHashChanged) {
        const isHomePath = stripLocalePrefix(nextUrl.pathname) === "/";

        if (!isHomePath) {
          return;
        }

        const targetId = decodeURIComponent(nextUrl.hash.slice(1));
        const targetElement = document.getElementById(targetId);

        if (!targetElement) {
          return;
        }

        event.preventDefault();
        targetElement.scrollIntoView({ block: "start", behavior: "smooth" });
        window.history.pushState({}, "", nextUrl);
        return;
      }

      if (currentPath === targetPath) return;

      clearPendingTimers();
      setPendingPath(nextUrl.pathname);
      setShowLoader(false);
      loaderVisibleSinceRef.current = null;

      showLoaderTimerRef.current = window.setTimeout(() => {
        loaderVisibleSinceRef.current = Date.now();
        setShowLoader(true);
      }, LOADER_SHOW_DELAY_MS);

      forceResetTimerRef.current = window.setTimeout(() => {
        setPendingPath(null);
        setShowLoader(false);
        loaderVisibleSinceRef.current = null;
      }, LOADER_FORCE_RESET_MS);

      // Resolve very fast client-side navigations where pathname is already updated
      // by the time this click handler runs.
      window.requestAnimationFrame(onPathSettled);
    };

    document.addEventListener("click", onDocumentClick, true);
    window.addEventListener("popstate", onPathSettled);

    onPathSettled();

    return () => {
      document.removeEventListener("click", onDocumentClick, true);
      window.removeEventListener("popstate", onPathSettled);
      clearPendingTimers();
    };
  }, [pathname, pendingPath, showLoader]);

  const isLoading = Boolean(
    pendingPath && pendingPath !== pathname && showLoader,
  );

  return (
    <div
      aria-hidden="true"
      className={`${styles.routeLoader} ${isLoading ? styles.isActive : ""}`}
    >
      <span className={styles.routeLoaderBar} />
    </div>
  );
}
