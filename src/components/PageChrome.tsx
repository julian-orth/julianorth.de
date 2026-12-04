"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLocaleContext } from "@/app/[locale]/LocaleContext";
import { buildLocalizedPath, type Locale } from "@/i18n/routing";
import LocaleSwitch from "./LocaleSwitch";
import styles from "./PageChrome.module.css";

/** Frame for secondary pages (case studies, legal): back link + language. */
export default function PageChrome({ children }: { children: ReactNode }) {
  const { locale, t } = useLocaleContext();

  return (
    <div className={styles.page}>
      <div className={styles.bar}>
        <Link
          href={buildLocalizedPath(locale as Locale, "/")}
          className={styles.back}
        >
          <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
          {t.common.backHome}
        </Link>
        <LocaleSwitch />
      </div>
      <main id="main" className={styles.content}>
        {children}
      </main>
    </div>
  );
}
