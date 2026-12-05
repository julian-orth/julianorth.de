import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "@/features/not-found/NotFound.module.css";

export const metadata: Metadata = {
  title: "404 — Seite nicht gefunden / Page not found | Julian Orth",
  robots: { index: false },
};

/**
 * Unknown URLs never reach a locale segment, so this page speaks both
 * languages and links to both home pages.
 */
export default function NotFound() {
  return (
    <main id="main" className={styles.page}>
      <div className={styles.card}>
        <p className={styles.code} aria-hidden="true">
          404
        </p>

        <div className={styles.columns}>
          <section lang="de" className={styles.column}>
            <h1 className={styles.heading}>
              Diese Seite gibt es <em>nicht.</em>
            </h1>
            <p className={styles.text}>
              Vielleicht ein Tippfehler oder ein alter Link. Auf der Startseite
              geht&apos;s weiter.
            </p>
            <Link href="/" className={styles.pill}>
              Zur Startseite
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </Link>
          </section>

          <section lang="en" className={styles.column}>
            <h2 className={styles.heading}>
              This page doesn&apos;t <em>exist.</em>
            </h2>
            <p className={styles.text}>
              Maybe a typo or an old link. The home page is a good place to
              continue.
            </p>
            <Link href="/en" className={`${styles.pill} ${styles.pillLink}`}>
              Go to the home page
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
