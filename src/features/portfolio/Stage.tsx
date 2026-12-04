import LocaleSwitch from "@/components/LocaleSwitch";
import type { Translations } from "@/i18n";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { LegalLinks } from "./LegalLinks";
import type { LegalPanelId } from "./panels";
import styles from "./Portfolio.module.css";

type StageProps = {
  locale: Locale;
  t: Translations["stage"];
  footer: Translations["footer"];
  legalLabel: string;
  receded: boolean;
  onOpenProjects: () => void;
  onOpenExperience: () => void;
  onOpenLegal: (id: LegalPanelId) => void;
};

const FACT_KEYS = ["stack", "focus", "experience", "status"] as const;

/** The home surface: who I am, in one screen. */
export function Stage({
  locale,
  t,
  footer,
  legalLabel,
  receded,
  onOpenProjects,
  onOpenExperience,
  onOpenLegal,
}: StageProps) {
  return (
    <main
      id="main"
      aria-label={t.label}
      className={`${styles.stage} ${receded ? styles.stageBack : ""}`}
      inert={receded}
    >
      <div className={styles.stageContent}>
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
                <dd>
                  {t.facts[key].value.map((line) => (
                    <span key={line} className={styles.factLine}>
                      {line}
                    </span>
                  ))}
                </dd>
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
              onClick={onOpenExperience}
            >
              {t.ctaCv}
            </button>
          </div>
          <span className={styles.hint}>{t.hint}</span>
        </footer>

        <LegalLinks
          locale={locale}
          labels={footer}
          label={legalLabel}
          className={styles.legalLinks}
          onOpen={onOpenLegal}
        />
      </div>
    </main>
  );
}
