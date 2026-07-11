"use client";

import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTheme } from "../app/[locale]/ThemeContext";

export default function LegalHeader({ locale }: { locale: "de" | "en" }) {
  const pathname = usePathname();
  const { toggleTheme } = useTheme();

  const isGerman = locale === "de";
  const localePrefix = isGerman ? "" : `/${locale}`;
  const labels = isGerman
    ? {
        home: "Start",
        imprint: "Impressum",
        privacy: "Datenschutz",
      }
    : {
        home: "Home",
        imprint: "Imprint",
        privacy: "Privacy",
      };

  const normalizedPath =
    (pathname || "/").replace(/^\/(de|en)(?=\/|$)/, "") || "/";

  return (
    <header className="site legal-site-header">
      <nav className="navbar">
        <Link href={localePrefix || "/"} className="brand">
          <span className="dot" />
          julian.orth
        </Link>

        <ul className="navlinks legal-navlinks" id="legal-site-navigation">
          <li>
            <Link
              href={localePrefix || "/"}
              className={normalizedPath === "/" ? "active" : ""}
            >
              <span className="idx">01</span>
              {labels.home}
            </Link>
          </li>
          <li>
            <span className="sep">/</span>
          </li>
          <li>
            <Link
              href={`${localePrefix}/impressum`}
              className={normalizedPath === "/impressum" ? "active" : ""}
            >
              <span className="idx">02</span>
              {labels.imprint}
            </Link>
          </li>
          <li>
            <span className="sep">/</span>
          </li>
          <li>
            <Link
              href={`${localePrefix}/datenschutz`}
              className={normalizedPath === "/datenschutz" ? "active" : ""}
            >
              <span className="idx">03</span>
              {labels.privacy}
            </Link>
          </li>
        </ul>

        <div className="header-actions legal-header-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            <span className="theme-icon">
              <Moon className="theme-icon-light" size={16} aria-hidden="true" />
              <Sun className="theme-icon-dark" size={16} aria-hidden="true" />
            </span>
          </button>

          <div
            className={`langtoggle locale-${locale}`}
            role="group"
            aria-label="Sprache wählen"
          >
            <button
              type="button"
              aria-pressed={isGerman}
              disabled={isGerman}
              onClick={() => window.location.assign("/")}
            >
              DE
            </button>
            <button
              type="button"
              aria-pressed={!isGerman}
              disabled={!isGerman}
              onClick={() => window.location.assign("/en")}
            >
              EN
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
