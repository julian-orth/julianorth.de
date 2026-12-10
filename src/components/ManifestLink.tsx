"use client";

import { useEffect } from "react";

/** Phones and tablets: a touch screen as the main input, no hover. */
const MOBILE_QUERY = "(pointer: coarse) and (hover: none)";

/**
 * Links the web app manifest on mobile devices only. With the manifest,
 * "Add to Home Screen" opens the site as a standalone app; on desktop it
 * would make Chrome and Edge offer to install the site, which is not wanted.
 */
export default function ManifestLink(): null {
  useEffect(() => {
    if (!window.matchMedia(MOBILE_QUERY).matches) return;
    if (document.querySelector('link[rel="manifest"]')) return;

    const link = document.createElement("link");
    link.rel = "manifest";
    link.href = "/manifest.webmanifest";
    document.head.appendChild(link);
  }, []);

  return null;
}
