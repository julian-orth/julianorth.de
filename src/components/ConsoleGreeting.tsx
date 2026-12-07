"use client";

import { useEffect } from "react";
import { profileLinks } from "@/content/site";

/** Once per page load, also under StrictMode's double effects. */
let greeted = false;

const SOURCE = "https://github.com/julian-orth/julianorth.de";

/** A small hello for people who open the dev tools. */
export default function ConsoleGreeting(): null {
  useEffect(() => {
    if (greeted) return;
    greeted = true;

    const mono = "font-family: ui-monospace, SFMono-Regular, Menlo, monospace;";
    console.log(
      "%c J. %c Hallo, Dev! 👋",
      `${mono} background:#161616; color:#ff5b23; font-size:16px; font-weight:bold; padding:4px 8px; border-radius:6px;`,
      `${mono} font-size:14px; font-weight:bold; padding:4px 0;`,
    );
    console.log(
      [
        "Schön, dass du unter die Haube schaust.",
        "Gebaut mit Next.js, React, TypeScript und CSS Modules, ohne UI-Framework.",
        "",
        `Quellcode   ${SOURCE}`,
        `GitHub      ${profileLinks.github}`,
        `LinkedIn    ${profileLinks.linkedin}`,
        "",
        "Fragen, Projekte, Austausch? Einfach den Kontakt-Tab öffnen.",
      ].join("\n"),
    );
  }, []);

  return null;
}
