"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Moon, Sun, Menu, X } from "lucide-react";
import LocaleToggle from "./LocaleToggle";
import { useRouter, usePathname } from "next/navigation";
import { GermanFlag, BritishFlag } from "./FlagIcons";
import { useTheme } from "../app/[locale]/ThemeContext";
import { useLocaleContext } from "../app/[locale]/LocaleContext";
import { buildLocalizedPath } from "../i18n/routing";

interface MobileMenuProps {
  locale: string;
  t: {
    nav: {
      about: string;
      experience: string;
      projects: string;
      contact: string;
      toggleTheme: string;
    };
  };
}

export default function MobileMenu({ locale, t }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { t: localeText } = useLocaleContext();
  const activeLocale = locale === "en" ? "en" : "de";
  const homeHref = buildLocalizedPath(activeLocale, "/");
  const aboutHref = `${homeHref}#about`;
  const experienceHref = `${homeHref}#experience`;
  const projectsHref = `${homeHref}#projects`;
  const contactHref = `${homeHref}#contact`;

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => {
    menuToggleRef.current?.focus();
    setIsOpen(false);
  };

  const switchLocale = (newLocale: string) => {
    if (newLocale === locale) return;

    document.cookie = `locale=${newLocale}; path=/; max-age=31536000`;
    router.push(
      buildLocalizedPath(newLocale === "en" ? "en" : "de", pathname || "/"),
    );
    closeMenu();
  };

  return (
    <>
      {/* Mobile Header - Visible on small screens */}
      <div
        className={`lg:hidden pointer-events-auto fixed top-4 left-4 right-4 z-50 flex items-center justify-between rounded-2xl px-4 py-2 shadow-lg border transition-colors duration-200 ${
          isOpen
            ? "bg-white dark:bg-[#10131d] border-gray-300 dark:border-zinc-700"
            : "bg-white dark:bg-[#10131d] border-gray-200 dark:border-zinc-800"
        }`}
      >
        <Link
          href={homeHref}
          className="font-bold text-lg text-gray-900 dark:text-gray-100 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          aria-label={localeText.page.header.homeLink}
        >
          JO
        </Link>
        <button
          onClick={toggleMenu}
          ref={menuToggleRef}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-gray-900 transition-colors hover:bg-gray-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-gray-100 dark:hover:bg-zinc-800"
          aria-label={
            isOpen
              ? localeText.page.header.mobileMenu.close
              : localeText.page.header.mobileMenu.open
          }
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          onClick={closeMenu}
        />
      )}

      {/* Mobile Menu Panel */}
      <div
        className={`lg:hidden fixed top-20 right-4 left-4 z-50 bg-white dark:bg-[#10131d] rounded-2xl shadow-2xl border border-gray-200 dark:border-zinc-700 transition-all duration-300 ease-in-out ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col p-4 gap-2">
          <Link
            href={aboutHref}
            className="px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 active:scale-95 transition-all text-gray-900 dark:text-gray-100 font-mono"
            onClick={closeMenu}
          >
            {t.nav.about}
          </Link>
          <Link
            href={experienceHref}
            className="px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 active:scale-95 transition-all text-gray-900 dark:text-gray-100 font-mono"
            onClick={closeMenu}
          >
            {t.nav.experience}
          </Link>
          <Link
            href={projectsHref}
            className="px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 active:scale-95 transition-all text-gray-900 dark:text-gray-100 font-mono"
            onClick={closeMenu}
          >
            {t.nav.projects}
          </Link>
          <Link
            href={contactHref}
            className="px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 active:scale-95 transition-all text-gray-900 dark:text-gray-100 font-mono"
            onClick={closeMenu}
          >
            {t.nav.contact}
          </Link>

          <div className="h-px bg-gray-200 dark:bg-zinc-700/60 my-2"></div>

          <div className="flex items-center justify-between px-4 py-2">
            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                aria-label={localeText.page.header.themeToggle}
                data-theme={theme}
                className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-gray-200/70 bg-white/80 text-gray-700 shadow-sm backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-105 hover:bg-gray-100 active:scale-95 dark:border-zinc-700/60 dark:bg-[#232336]/80 dark:text-gray-100 dark:hover:bg-zinc-800/60"
              >
                <div className="relative flex h-5 w-5 items-center justify-center overflow-hidden">
                  <Sun
                    size={18}
                    className={`absolute transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      theme === "dark"
                        ? "translate-y-2 rotate-90 scale-0 opacity-0"
                        : "translate-y-0 rotate-0 scale-100 opacity-100"
                    }`}
                  />
                  <Moon
                    size={18}
                    className={`absolute transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      theme === "dark"
                        ? "translate-y-0 rotate-0 scale-100 opacity-100"
                        : "-translate-y-2 -rotate-90 scale-0 opacity-0"
                    }`}
                  />
                </div>
              </button>

              {/* Language selector - all 3 flags */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => switchLocale("de")}
                  className={`rounded-full border p-1.5 transition-all hover:scale-105 active:scale-95 ${
                    locale === "de"
                      ? "border-purple-500/60 bg-purple-500/10"
                      : "border-gray-200 dark:border-zinc-700/60 hover:bg-gray-100 dark:hover:bg-zinc-800/50"
                  }`}
                  aria-label={localeText.page.header.languageLabels.de}
                >
                  <GermanFlag />
                </button>
                <button
                  onClick={() => switchLocale("en")}
                  className={`rounded-full border p-1.5 transition-all hover:scale-105 active:scale-95 ${
                    locale === "en"
                      ? "border-purple-500/60 bg-purple-500/10"
                      : "border-gray-200 dark:border-zinc-700/60 hover:bg-gray-100 dark:hover:bg-zinc-800/50"
                  }`}
                  aria-label={localeText.page.header.languageLabels.en}
                >
                  <BritishFlag />
                </button>
              </div>
            </div>
          </div>
        </nav>
      </div>

      {/* Desktop Navigation - Hidden on small screens */}
      <nav className="hidden lg:flex pointer-events-auto items-center gap-6 bg-white/30 dark:bg-[#232336]/30 rounded-full px-6 py-2 shadow-lg border border-gray-200/40 dark:border-zinc-700/40 text-sm font-mono text-gray-900 dark:text-gray-100 backdrop-blur-xl">
        <Link
          href={homeHref}
          className="hover:text-purple-600 dark:hover:text-purple-400 focus:outline-none focus:text-purple-600 dark:focus:text-purple-400 active:scale-95 transition-all font-bold text-lg"
          aria-label={localeText.page.header.homeLink}
        >
          JO
        </Link>
        <div className="w-px h-6 bg-gray-200 dark:bg-zinc-700/60"></div>
        <Link
          href={aboutHref}
          className="hover:text-purple-600 dark:hover:text-purple-400 focus:outline-none focus:text-purple-600 dark:focus:text-purple-400 active:scale-95 transition-all"
        >
          {t.nav.about}
        </Link>
        <Link
          href={experienceHref}
          className="hover:text-purple-600 dark:hover:text-purple-400 focus:outline-none focus:text-purple-600 dark:focus:text-purple-400 active:scale-95 transition-all"
        >
          {t.nav.experience}
        </Link>
        <Link
          href={projectsHref}
          className="hover:text-purple-600 dark:hover:text-purple-400 focus:outline-none focus:text-purple-600 dark:focus:text-purple-400 active:scale-95 transition-all"
        >
          {t.nav.projects}
        </Link>
        <Link
          href={contactHref}
          className="hover:text-purple-600 dark:hover:text-purple-400 focus:outline-none focus:text-purple-600 dark:focus:text-purple-400 active:scale-95 transition-all ml-0"
        >
          {t.nav.contact}
        </Link>
        <div className="w-px h-6 bg-gray-200 dark:bg-zinc-700/60"></div>
        <button
          onClick={toggleTheme}
          aria-label={localeText.page.header.themeToggle}
          data-theme={theme}
          className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-gray-200/70 bg-white/80 text-gray-700 shadow-sm backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-105 hover:bg-gray-100 active:scale-95 dark:border-zinc-700/60 dark:bg-[#232336]/80 dark:text-gray-100 dark:hover:bg-zinc-800/60"
        >
          <div className="relative flex h-5 w-5 items-center justify-center overflow-hidden">
            <Sun
              size={18}
              className={`absolute transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                theme === "dark"
                  ? "translate-y-2 rotate-90 scale-0 opacity-0"
                  : "translate-y-0 rotate-0 scale-100 opacity-100"
              }`}
            />
            <Moon
              size={18}
              className={`absolute transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                theme === "dark"
                  ? "translate-y-0 rotate-0 scale-100 opacity-100"
                  : "-translate-y-2 -rotate-90 scale-0 opacity-0"
              }`}
            />
          </div>
          <span className="absolute left-1/2 -translate-x-1/2 top-full mt-2 px-2 py-1 bg-white/80 dark:bg-[#232336]/80 backdrop-blur-xl border border-gray-200/40 dark:border-zinc-700/40 rounded-md text-xs font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 text-gray-900 dark:text-gray-100">
            {t.nav.toggleTheme}
          </span>
        </button>
        <LocaleToggle />
      </nav>
    </>
  );
}
