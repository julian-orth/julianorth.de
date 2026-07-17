"use client";

import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "../app/[locale]/ThemeContext";
import { buildLocalizedPath, getPathLocale } from "../i18n/routing";

type SiteHeaderProps = {
  locale: "de" | "en";
  brand: string;
  labels: {
    work: string;
    about: string;
    contact: string;
  };
};

export default function SiteHeader({ locale, brand, labels }: SiteHeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { toggleTheme } = useTheme();
  const mobileMenuToggleRef = useRef<HTMLButtonElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeLocale = getPathLocale(pathname || "") ?? locale;
  const homeHref = buildLocalizedPath(activeLocale, "/");
  const workHref = `${homeHref}#work`;
  const aboutHref = `${homeHref}#about`;
  const contactHref = `${homeHref}#contact`;

  const closeMobileMenu = () => {
    mobileMenuToggleRef.current?.focus();
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  const switchLocale = (nextLocale: "de" | "en") => {
    if (nextLocale === activeLocale) return;

    const nextPath = buildLocalizedPath(nextLocale, pathname || "/");
    router.push(nextPath);
  };

  return (
    <header className="site">
      <nav className="navbar">
        <Link href={homeHref} className="brand">
          <span className="dot" />
          {brand}
        </Link>
        <ul className="navlinks" id="site-navigation">
          <li>
            <Link
              href={workHref}
              className={pathname === homeHref ? "active" : ""}
            >
              <span className="idx">01</span>
              {labels.work}
            </Link>
          </li>
          <li>
            <span className="sep">/</span>
          </li>
          <li>
            <Link href={aboutHref}>
              <span className="idx">02</span>
              {labels.about}
            </Link>
          </li>
          <li>
            <span className="sep">/</span>
          </li>
          <li>
            <Link href={contactHref}>
              <span className="idx">03</span>
              {labels.contact}
            </Link>
          </li>
        </ul>
        <div className="header-actions">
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
            className={`langtoggle locale-${activeLocale}`}
            role="group"
            aria-label="Sprache wählen"
          >
            <button
              type="button"
              aria-pressed={activeLocale === "de"}
              disabled={activeLocale === "de"}
              onClick={() => switchLocale("de")}
            >
              DE
            </button>
            <button
              type="button"
              aria-pressed={activeLocale === "en"}
              disabled={activeLocale === "en"}
              onClick={() => switchLocale("en")}
            >
              EN
            </button>
          </div>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          ref={mobileMenuToggleRef}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-site-navigation"
          aria-label={mobileMenuOpen ? "Menue schliessen" : "Menue oeffnen"}
        >
          {mobileMenuOpen ? (
            <X size={18} aria-hidden="true" />
          ) : (
            <Menu size={18} aria-hidden="true" />
          )}
        </button>
      </nav>

      <button
        type="button"
        className={`mobile-menu-overlay ${mobileMenuOpen ? "open" : ""}`}
        aria-hidden={!mobileMenuOpen}
        tabIndex={mobileMenuOpen ? 0 : -1}
        onClick={closeMobileMenu}
      />

      <div
        id="mobile-site-navigation"
        className={`mobile-menu-panel ${mobileMenuOpen ? "open" : ""}`}
        aria-hidden={!mobileMenuOpen}
      >
        <ul className="mobile-navlinks">
          <li>
            <Link href={workHref} onClick={closeMobileMenu}>
              <span className="idx">01</span>
              {labels.work}
            </Link>
          </li>
          <li>
            <Link href={aboutHref} onClick={closeMobileMenu}>
              <span className="idx">02</span>
              {labels.about}
            </Link>
          </li>
          <li>
            <Link href={contactHref} onClick={closeMobileMenu}>
              <span className="idx">03</span>
              {labels.contact}
            </Link>
          </li>
        </ul>

        <div className="mobile-menu-actions">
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
            className={`langtoggle locale-${activeLocale}`}
            role="group"
            aria-label="Sprache wählen"
          >
            <button
              type="button"
              aria-pressed={activeLocale === "de"}
              disabled={activeLocale === "de"}
              onClick={() => switchLocale("de")}
            >
              DE
            </button>
            <button
              type="button"
              aria-pressed={activeLocale === "en"}
              disabled={activeLocale === "en"}
              onClick={() => switchLocale("en")}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
