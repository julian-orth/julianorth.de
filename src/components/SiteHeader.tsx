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

type HeaderSection = "work" | "about" | "contact";

export default function SiteHeader({ locale, brand, labels }: SiteHeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useLocaleContext();
  const { toggleTheme } = useTheme();
  const mobileMenuToggleRef = useRef<HTMLButtonElement>(null);
  const mobileMenuPanelRef = useRef<HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNavSection, setActiveNavSection] =
    useState<HeaderSection | null>(null);

  const activeLocale = getPathLocale(pathname || "") ?? locale;
  const homeHref = buildLocalizedPath(activeLocale, "/");
  const workHref = `${homeHref}#work`;
  const aboutHref = `${homeHref}#about`;
  const contactHref = `${homeHref}#contact`;
  const themeTooltip = t.page.header.themeTooltip;
  const languageTooltip = t.page.header.languageTooltip;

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
    const focusId = window.requestAnimationFrame(() => {
      const focusTarget =
        mobileMenuPanelRef.current?.querySelector<HTMLElement>("a, button");
      focusTarget?.focus();
    });

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      window.cancelAnimationFrame(focusId);
    };
  }, [mobileMenuOpen]);

  const switchLocale = (nextLocale: "de" | "en") => {
    if (nextLocale === activeLocale) return;

    const nextPath = buildLocalizedPath(nextLocale, pathname || "/");
    router.push(nextPath);
    setMobileMenuOpen(false);
  };

  const handleNavClick = (section: HeaderSection) => {
    setActiveNavSection(section);
  };

  const cn = (...tokens: Array<string | false | null | undefined>) =>
    tokens.filter(Boolean).join(" ");

  return (
    <header className={styles.site} data-site-header="true">
      <a href="#top" className={styles.skipLink}>
        {t.page.header.skipToContent}
      </a>
      <nav className={styles.navbar} aria-label={`${brand} navigation`}>
        <Link
          href={homeHref}
          className={styles.brand}
          onClick={() => setActiveNavSection(null)}
        >
          <span className={styles.dot} />
          {brand}
        </Link>
        <ul className={styles.navlinks} id="site-navigation">
          <li>
            <Link
              href={workHref}
              className={cn(
                styles.navlink,
                activeNavSection === "work" && styles.active,
              )}
              onClick={() => handleNavClick("work")}
              aria-current={
                activeNavSection === "work" ? "location" : undefined
              }
            >
              <span className={styles.idx}>01</span>
              {labels.work}
            </Link>
          </li>
          <li>
            <span className={styles.sep} aria-hidden="true">
              /
            </span>
          </li>
          <li>
            <Link
              href={aboutHref}
              className={cn(
                styles.navlink,
                activeNavSection === "about" && styles.active,
              )}
              onClick={() => handleNavClick("about")}
              aria-current={
                activeNavSection === "about" ? "location" : undefined
              }
            >
              <span className={styles.idx}>02</span>
              {labels.about}
            </Link>
          </li>
          <li>
            <span className={styles.sep} aria-hidden="true">
              /
            </span>
          </li>
          <li>
            <Link
              href={contactHref}
              className={cn(
                styles.navlink,
                activeNavSection === "contact" && styles.active,
              )}
              onClick={() => handleNavClick("contact")}
              aria-current={
                activeNavSection === "contact" ? "location" : undefined
              }
            >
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
            title={themeTooltip}
          >
            <span className={styles.themeIcon}>
              <Moon
                className={styles.themeIconLight}
                size={14}
                aria-hidden="true"
              />
              <Sun
                className={styles.themeIconDark}
                size={14}
                aria-hidden="true"
              />
            </span>
          </button>
          <div
            className={styles.langtoggle}
            data-locale={activeLocale}
            role="group"
            aria-label={t.page.header.languageSelector}
            title={languageTooltip}
          >
            <button
              type="button"
              aria-pressed={activeLocale === "de"}
              disabled={activeLocale === "de"}
              onClick={() => switchLocale("de")}
              title={t.page.header.languageLabels.de}
            >
              DE
            </button>
            <button
              type="button"
              aria-pressed={activeLocale === "en"}
              disabled={activeLocale === "en"}
              onClick={() => switchLocale("en")}
              title={t.page.header.languageLabels.en}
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

      <nav
        id="mobile-site-navigation"
        ref={mobileMenuPanelRef}
        className={cn(styles.mobileMenuPanel, mobileMenuOpen && styles.open)}
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
        aria-label={`${brand} mobile navigation`}
      >
        <ul className={styles.mobileNavlinks}>
          <li>
            <Link
              href={workHref}
              className={styles.mobileNavlink}
              onClick={() => {
                handleNavClick("work");
                closeMobileMenu();
              }}
            >
              <span className={styles.idx}>01</span>
              {labels.work}
            </Link>
          </li>
          <li>
            <Link
              href={aboutHref}
              className={styles.mobileNavlink}
              onClick={() => {
                handleNavClick("about");
                closeMobileMenu();
              }}
            >
              <span className={styles.idx}>02</span>
              {labels.about}
            </Link>
          </li>
          <li>
            <Link
              href={contactHref}
              className={styles.mobileNavlink}
              onClick={() => {
                handleNavClick("contact");
                closeMobileMenu();
              }}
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
            title={themeTooltip}
          >
            <span className={styles.themeIcon}>
              <Moon
                className={styles.themeIconLight}
                size={14}
                aria-hidden="true"
              />
              <Sun
                className={styles.themeIconDark}
                size={14}
                aria-hidden="true"
              />
            </span>
          </button>

          <div
            className={styles.langtoggle}
            data-locale={activeLocale}
            role="group"
            aria-label={t.page.header.languageSelector}
            title={languageTooltip}
          >
            <button
              type="button"
              aria-pressed={activeLocale === "de"}
              disabled={activeLocale === "de"}
              onClick={() => switchLocale("de")}
              title={t.page.header.languageLabels.de}
            >
              DE
            </button>
            <button
              type="button"
              aria-pressed={activeLocale === "en"}
              disabled={activeLocale === "en"}
              onClick={() => switchLocale("en")}
              title={t.page.header.languageLabels.en}
            >
              EN
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
