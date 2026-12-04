import LocaleSwitch from "@/components/LocaleSwitch";
import type { Translations } from "@/i18n";
import { ArrowRight } from "lucide-react";
import styles from "./Portfolio.module.css";

type StageProps = {
  t: Translations["stage"];
  receded: boolean;
  onOpenProjects: () => void;
  onOpenCv: () => void;
};

const FACT_KEYS = ["stack", "focus", "experience", "status"] as const;

/** The home surface: who I am, in one screen. */
export function Stage({ t, receded, onOpenProjects, onOpenCv }: StageProps) {
  return (
    <main
      id="main"
      aria-label={t.label}
      className={`${styles.stage} ${receded ? styles.stageBack : ""}`}
      inert={receded}
    >
      <header className={styles.stageHeader}>
        <span className={styles.stageIdentity}>
          <strong>Julian Orth</strong> — {t.role}
        </span>
        <span className={styles.stageMeta}>
          <span>{t.location}</span>
          <LocaleSwitch />
        </span>
      </header>

      <div className={styles.stageBody}>
        <h1 className={styles.headline}>
          {t.headlineLead} <em>{t.headlineAccent}</em>
        </h1>

        <dl className={styles.facts}>
          {FACT_KEYS.map((key) => (
            <div key={key} className={styles.fact}>
              <dt>{t.facts[key].label}</dt>
              <dd>{t.facts[key].value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <footer className={styles.stageFooter}>
        <div className={styles.stageActions}>
          <button
            type="button"
            className={`${styles.pill} ${styles.pillSolid}`}
            onClick={onOpenProjects}
          >
            {t.ctaProjects}
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`${styles.pill} ${styles.pillOutline}`}
            onClick={onOpenCv}
          >
            {t.ctaCv}
          </button>
        </div>
        <span className={styles.hint}>{t.hint}</span>
      </footer>
    </main>
  );
}
