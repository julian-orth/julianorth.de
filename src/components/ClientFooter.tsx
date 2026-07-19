"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Translations } from "../i18n";
import styles from "./ClientFooter.module.css";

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
  const cn = (...tokens: Array<string | false | null | undefined>) =>
    tokens.filter(Boolean).join(" ");

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        {t.footer.copyright.replace("{year}", String(new Date().getFullYear()))}
        <div>{t.footer.tools}</div>
        <div className={styles.links}>
          <Link
            href={`${localePrefix}/impressum`}
            className={cn(
              styles.link,
              normalizedPath === "/impressum" && styles.activeLink,
            )}
          >
            {t.footer.imprint}
          </Link>
          <span>·</span>
          <Link
            href={`${localePrefix}/datenschutz`}
            className={cn(
              styles.link,
              normalizedPath === "/datenschutz" && styles.activeLink,
            )}
          >
            {t.footer.privacy}
          </Link>
        </div>
      </div>
    </footer>
  );
}
