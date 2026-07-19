"use client";

import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "../app/[locale]/ThemeContext";
import { useLocaleContext } from "../app/[locale]/LocaleContext";
import { buildLocalizedPath, getPathLocale } from "../i18n/routing";
import styles from "./SiteHeader.module.css";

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
  const { t } = useLocaleContext();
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
    setMobileMenuOpen(false);
  };

  const cn = (...tokens: Array<string | false | null | undefined>) =>
    tokens.filter(Boolean).join(" ");

  return (
    <header className={styles.site} data-site-header="true">
      <nav className={styles.navbar} aria-label={`${brand} navigation`}>
        <Link href={homeHref} className={styles.brand}>
          <span className={styles.dot} />
          {brand}
        </Link>
        <ul className={styles.navlinks} id="site-navigation">
          <li>
            <Link
              href={workHref}
              className={cn(
                styles.navlink,
                pathname === homeHref && styles.active,
              )}
            >
              <span className={styles.idx}>01</span>
              {labels.work}
            </Link>
          </li>
          <li>
            <span className={styles.sep}>/</span>
          </li>
          <li>
            <Link href={aboutHref} className={styles.navlink}>
              <span className={styles.idx}>02</span>
              {labels.about}
            </Link>
          </li>
          <li>
            <span className={styles.sep}>/</span>
          </li>
          <li>
            <Link href={contactHref} className={styles.navlink}>
              <span className={styles.idx}>03</span>
              {labels.contact}
            </Link>
          </li>
        </ul>
        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.themeToggle}
            onClick={toggleTheme}
            aria-label={t.page.header.themeToggle}
            title={t.page.header.themeToggle}
          >
            <span className={styles.themeIcon}>
              <Moon
                className={styles.themeIconLight}
                size={16}
                aria-hidden="true"
              />
              <Sun
                className={styles.themeIconDark}
                size={16}
                aria-hidden="true"
              />
            </span>
          </button>
          <div
            className={styles.langtoggle}
            data-locale={activeLocale}
            role="group"
            aria-label={t.page.header.languageSelector}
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
          className={styles.mobileMenuToggle}
          ref={mobileMenuToggleRef}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-site-navigation"
          aria-label={
            mobileMenuOpen
              ? t.page.header.mobileMenu.close
              : t.page.header.mobileMenu.open
          }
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
        className={cn(styles.mobileMenuOverlay, mobileMenuOpen && styles.open)}
        aria-label={t.page.header.mobileMenu.close}
        aria-hidden={!mobileMenuOpen}
        tabIndex={mobileMenuOpen ? 0 : -1}
        onClick={closeMobileMenu}
      />

      <div
        id="mobile-site-navigation"
        className={cn(styles.mobileMenuPanel, mobileMenuOpen && styles.open)}
        aria-hidden={!mobileMenuOpen}
      >
        <ul className={styles.mobileNavlinks}>
          <li>
            <Link
              href={workHref}
              className={styles.mobileNavlink}
              onClick={closeMobileMenu}
            >
              <span className={styles.idx}>01</span>
              {labels.work}
            </Link>
          </li>
          <li>
            <Link
              href={aboutHref}
              className={styles.mobileNavlink}
              onClick={closeMobileMenu}
            >
              <span className={styles.idx}>02</span>
              {labels.about}
            </Link>
          </li>
          <li>
            <Link
              href={contactHref}
              className={styles.mobileNavlink}
              onClick={closeMobileMenu}
            >
              <span className={styles.idx}>03</span>
              {labels.contact}
            </Link>
          </li>
        </ul>

        <div className={styles.mobileMenuActions}>
          <button
            type="button"
            className={styles.themeToggle}
            onClick={toggleTheme}
            aria-label={t.page.header.themeToggle}
            title={t.page.header.themeToggle}
          >
            <span className={styles.themeIcon}>
              <Moon
                className={styles.themeIconLight}
                size={16}
                aria-hidden="true"
              />
              <Sun
                className={styles.themeIconDark}
                size={16}
                aria-hidden="true"
              />
            </span>
          </button>

          <div
            className={styles.langtoggle}
            data-locale={activeLocale}
            role="group"
            aria-label={t.page.header.languageSelector}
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
