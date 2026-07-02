"use client";
import { useEffect } from "react";

export default function HydrationFix(): null {
  useEffect(() => {
    if (typeof document === "undefined") return;

    // Remove specific known extension-injected attributes
    const attrsToRemove = [
      "cz-shortcut-listen",
      "data-gramm",
      "data-gramm_id",
      "data-gramm_editor",
    ];
    attrsToRemove.forEach((a) => document.body.removeAttribute(a));

    // Remove any attributes starting with common extension prefixes
    for (const attr of Array.from(document.body.attributes)) {
      if (attr.name.startsWith("cz-") || /gramm/i.test(attr.name)) {
        document.body.removeAttribute(attr.name);
      }
    }
  }, []);

  return null;
}
