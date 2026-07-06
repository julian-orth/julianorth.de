"use client";
import { useLocaleContext } from "../app/[locale]/LocaleContext";
import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { GermanFlag, BritishFlag } from "./FlagIcons";

const LOCALES = ["de", "en"] as const;
type Locale = (typeof LOCALES)[number];

const localeLabels: Record<Locale, string> = {
  de: "Deutsch",
  en: "English",
};

const LocaleFlag = ({
  locale,
  size = 22,
}: {
  locale: Locale;
  size?: number;
}) => {
  switch (locale) {
    case "de":
      return <GermanFlag size={size} />;
    case "en":
      return <BritishFlag size={size} />;
  }
};

export default function LocaleToggle() {
  const { locale } = useLocaleContext();
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Filter out current locale for the radial options
  const otherLocales = LOCALES.filter((loc) => loc !== locale);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function switchLocale(newLocale: Locale) {
    if (newLocale === locale) {
      setIsOpen(false);
      return;
    }

    // Save locale preference in cookie
    document.cookie = `locale=${newLocale}; path=/; max-age=31536000`;

    // Replace current locale in pathname with new locale
    const segments = pathname.split("/");
    segments[1] = newLocale; // Replace locale segment
    const newPath = segments.join("/");

    // Navigate to new URL
    router.push(newPath);
    setIsOpen(false);
  }

  // Calculate vertical position for dropdown expansion
  const getVerticalPosition = (index: number) => {
    const spacing = 40; // Vertical spacing between flags
    return {
      x: 0,
      y: (index + 1) * spacing,
    };
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        aria-label="Toggle language"
        onClick={() => setIsOpen(!isOpen)}
        className="group flex h-11 w-11 items-center justify-center rounded-full border border-gray-200/80 bg-white/80 p-2 shadow-sm backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-105 hover:bg-gray-100 dark:border-zinc-700/60 dark:bg-[#232336]/80 dark:hover:bg-zinc-800/60"
        style={{ transformOrigin: "center" }}
      >
        <LocaleFlag locale={locale as Locale} size={22} />
        {/* Hover label for current locale */}
        <span className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2 py-1 bg-white/80 dark:bg-[#232336]/80 backdrop-blur-xl border border-gray-200/40 dark:border-zinc-700/40 rounded-md text-xs font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
          {localeLabels[locale as Locale]}
        </span>
      </button>

      {/* Vertical dropdown options */}
      {otherLocales.map((loc, index) => {
        const pos = getVerticalPosition(index);
        return (
          <div
            key={loc}
            className="absolute top-0 left-0 z-50"
            style={{
              transform: isOpen
                ? `translate(${pos.x}px, ${pos.y}px)`
                : `translate(0px, 0px)`,
              opacity: isOpen ? 1 : 0,
              transition: `all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) ${
                index * 0.08
              }s`,
              pointerEvents: isOpen ? "auto" : "none",
            }}
          >
            <button
              onClick={() => switchLocale(loc)}
              aria-label={`Switch to ${localeLabels[loc]}`}
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-gray-200/60 bg-white/85 p-2 shadow-lg backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-110 hover:bg-gray-100 active:scale-95 dark:border-zinc-700/50 dark:bg-[#232336]/85 dark:hover:bg-zinc-800/60"
              style={{
                transformOrigin: "center",
                transform: isOpen ? "scale(1)" : "scale(0)",
              }}
            >
              <LocaleFlag locale={loc} size={22} />
              {/* Hover label */}
              <span className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2 py-1 bg-white/80 dark:bg-[#232336]/80 backdrop-blur-xl border border-gray-200/40 dark:border-zinc-700/40 rounded-md text-xs font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {localeLabels[loc]}
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
