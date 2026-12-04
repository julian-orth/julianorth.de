"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocaleContext } from "@/app/[locale]/LocaleContext";
import { LOCALES, buildLocalizedPath, type Locale } from "@/i18n/routing";
import styles from "./LocaleSwitch.module.css";

/** Language switcher rendered as plain links so it works without JavaScript. */
export default function LocaleSwitch() {
  const { locale, t } = useLocaleContext();
  const pathname = usePathname() || "/";
  const { language } = t.common;

  return (
    <nav className={styles.switch} aria-label={language.label}>
      {LOCALES.map((target: Locale) => {
        const isCurrent = target === locale;
        const name = language.names[target];

        return (
          <Link
            key={target}
            href={buildLocalizedPath(target, pathname)}
            className={styles.link}
            lang={target}
            hrefLang={target}
            aria-current={isCurrent ? "true" : undefined}
            aria-label={
              isCurrent ? name : language.switchTo.replace("{language}", name)
            }
          >
            {target.toUpperCase()}
          </Link>
        );
      })}
    </nav>
  );
}
