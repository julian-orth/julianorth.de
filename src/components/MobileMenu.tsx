"use client";

import { useState } from "react";
import Link from "next/link";
import { Moon, Sun, Menu, X } from "lucide-react";
import LocaleToggle from "./LocaleToggle";
import { useRouter, usePathname } from "next/navigation";
import { GermanFlag, BritishFlag, BavarianFlag } from "./FlagIcons";
import { useTheme } from "../app/[locale]/ThemeContext";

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
  const router = useRouter();
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const switchLocale = (newLocale: string) => {
    if (newLocale === locale) return;

    // Save locale preference in cookie
    document.cookie = `locale=${newLocale}; path=/; max-age=31536000`;

    // Replace current locale in pathname with new locale
    const segments = pathname.split("/");
    segments[1] = newLocale;
    const newPath = segments.join("/");

    router.push(newPath);
    closeMenu();
  };

  return (
    <>
      {/* Mobile Header - Visible on small screens */}
      <div className="lg:hidden pointer-events-auto fixed top-4 left-4 right-4 z-50 flex items-center justify-between bg-white/30 dark:bg-[#232336]/30 rounded-full px-4 py-2 shadow-lg border border-gray-200/40 dark:border-zinc-700/40 backdrop-blur-xl">
        <Link
          href={`/${locale}`}
          className="font-bold text-lg text-gray-900 dark:text-gray-100 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          aria-label="Home"
        >
          JO
        </Link>
        <button
          onClick={toggleMenu}
          className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800/50 rounded-full transition-colors"
          aria-label="Toggle menu"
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
        className={`lg:hidden fixed top-20 right-4 left-4 z-50 bg-white/40 dark:bg-[#232336]/40 rounded-2xl shadow-2xl border border-gray-200/40 dark:border-zinc-700/40 backdrop-blur-xl transition-all duration-300 ease-in-out ${
          isOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col p-4 gap-2">
          <Link
            href={`/${locale}#about`}
            className="px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 active:scale-95 transition-all text-gray-900 dark:text-gray-100 font-mono"
            onClick={closeMenu}
          >
            {t.nav.about}
          </Link>
          <Link
            href={`/${locale}#experience`}
            className="px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 active:scale-95 transition-all text-gray-900 dark:text-gray-100 font-mono"
            onClick={closeMenu}
          >
            {t.nav.experience}
          </Link>
          <Link
            href={`/${locale}#projects`}
            className="px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 active:scale-95 transition-all text-gray-900 dark:text-gray-100 font-mono"
            onClick={closeMenu}
          >
            {t.nav.projects}
          </Link>
          <Link
            href={`/${locale}#contact`}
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
                aria-label="Toggle theme"
                className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-zinc-800/50 transition-all hover:scale-105 active:scale-95 cursor-pointer relative group"
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                <span className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2 py-1 bg-white/80 dark:bg-[#232336]/80 backdrop-blur-xl border border-gray-200/40 dark:border-zinc-700/40 rounded-md text-xs font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 text-gray-900 dark:text-gray-100">
                  {t.nav.toggleTheme}
                </span>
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
                  aria-label="Deutsch"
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
                  aria-label="English"
                >
                  <BritishFlag />
                </button>
                <button
                  onClick={() => switchLocale("by")}
                  className={`rounded-full border p-1.5 transition-all hover:scale-105 active:scale-95 ${
                    locale === "by"
                      ? "border-purple-500/60 bg-purple-500/10"
                      : "border-gray-200 dark:border-zinc-700/60 hover:bg-gray-100 dark:hover:bg-zinc-800/50"
                  }`}
                  aria-label="Boarisch"
                >
                  <BavarianFlag />
                </button>
              </div>
            </div>
          </div>
        </nav>
      </div>

      {/* Desktop Navigation - Hidden on small screens */}
      <nav className="hidden lg:flex pointer-events-auto items-center gap-6 bg-white/30 dark:bg-[#232336]/30 rounded-full px-6 py-2 shadow-lg border border-gray-200/40 dark:border-zinc-700/40 text-sm font-mono text-gray-900 dark:text-gray-100 backdrop-blur-xl">
        <Link
          href={`/${locale}`}
          className="hover:text-purple-600 dark:hover:text-purple-400 focus:outline-none focus:text-purple-600 dark:focus:text-purple-400 active:scale-95 transition-all font-bold text-lg"
          aria-label="Home"
        >
          JO
        </Link>
        <div className="w-px h-6 bg-gray-200 dark:bg-zinc-700/60"></div>
        <Link
          href={`/${locale}#about`}
          className="hover:text-purple-600 dark:hover:text-purple-400 focus:outline-none focus:text-purple-600 dark:focus:text-purple-400 active:scale-95 transition-all"
        >
          {t.nav.about}
        </Link>
        <Link
          href={`/${locale}#experience`}
          className="hover:text-purple-600 dark:hover:text-purple-400 focus:outline-none focus:text-purple-600 dark:focus:text-purple-400 active:scale-95 transition-all"
        >
          {t.nav.experience}
        </Link>
        <Link
          href={`/${locale}#projects`}
          className="hover:text-purple-600 dark:hover:text-purple-400 focus:outline-none focus:text-purple-600 dark:focus:text-purple-400 active:scale-95 transition-all"
        >
          {t.nav.projects}
        </Link>
        <Link
          href={`/${locale}#contact`}
          className="hover:text-purple-600 dark:hover:text-purple-400 focus:outline-none focus:text-purple-600 dark:focus:text-purple-400 active:scale-95 transition-all ml-0"
        >
          {t.nav.contact}
        </Link>
        <div className="w-px h-6 bg-gray-200 dark:bg-zinc-700/60"></div>
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="rounded-full p-1.5 hover:bg-gray-100 dark:hover:bg-zinc-800/50 transition-all hover:scale-105 active:scale-95 cursor-pointer relative group"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          <span className="absolute left-1/2 -translate-x-1/2 top-full mt-2 px-2 py-1 bg-white/80 dark:bg-[#232336]/80 backdrop-blur-xl border border-gray-200/40 dark:border-zinc-700/40 rounded-md text-xs font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 text-gray-900 dark:text-gray-100">
            {t.nav.toggleTheme}
          </span>
        </button>
        <LocaleToggle />
      </nav>
    </>
  );
}
