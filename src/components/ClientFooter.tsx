"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Translations } from "../i18n";

export default function ClientFooter({
  t,
  locale,
}: {
  t: Translations;
  locale: "de" | "en";
}) {
  const pathname = usePathname();
  const normalizedPath =
    (pathname || "/").replace(/^\/(de|en)(?=\/|$)/, "") || "/";
  const localePrefix = locale === "de" ? "" : `/${locale}`;

  return (
    <footer className="mt-24 border-t border-gray-200 dark:border-zinc-700/40 px-6 py-10 text-center text-xs text-gray-600 dark:text-gray-400 font-mono">
      <div className="mx-auto max-w-6xl">
        {t.footer.copyright.replace("{year}", String(new Date().getFullYear()))}
        <div>{t.footer.tools}</div>
        <div className="mt-4 flex justify-center gap-4">
          <Link
            href={`${localePrefix}/impressum`}
            className={`hover:underline transition-colors ${
              normalizedPath === "/impressum"
                ? "text-purple-600 dark:text-purple-400 underline"
                : "hover:text-purple-600 dark:hover:text-purple-400"
            }`}
          >
            {t.footer.imprint}
          </Link>
          <span>·</span>
          <Link
            href={`${localePrefix}/datenschutz`}
            className={`hover:underline transition-colors ${
              normalizedPath === "/datenschutz"
                ? "text-purple-600 dark:text-purple-400 underline"
                : "hover:text-purple-600 dark:hover:text-purple-400"
            }`}
          >
            {t.footer.privacy}
          </Link>
        </div>
      </div>
    </footer>
  );
}
