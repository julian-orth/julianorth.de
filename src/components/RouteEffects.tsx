"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function RouteEffects() {
  const pathname = usePathname();
  const [pendingPath, setPendingPath] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  useEffect(() => {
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

      if (onlyHashChanged || currentPath === targetPath) return;

      setPendingPath(targetPath);

      window.setTimeout(() => {
        setPendingPath((current) => (current === targetPath ? null : current));
      }, 5000);
    };

    document.addEventListener("click", onDocumentClick, true);
    return () => document.removeEventListener("click", onDocumentClick, true);
  }, []);

  const isLoading = Boolean(pendingPath && pendingPath !== pathname);

  return (
    <div
      aria-hidden="true"
      className={`route-loader ${isLoading ? "is-active" : ""}`}
    >
      <span className="route-loader-bar" />
    </div>
  );
}
