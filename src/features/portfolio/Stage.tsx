import { Fragment } from "react";
import LocaleSwitch from "@/components/LocaleSwitch";
import type { Translations } from "@/i18n";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { LegalLinks } from "./LegalLinks";
import type { LegalPanelId } from "./panels";
import styles from "./Portfolio.module.css";
import { ProfilePhoto } from "./ProfilePhoto";

type StageProps = {
  locale: Locale;
  t: Translations["stage"];
  footer: Translations["footer"];
  legalLabel: string;
  receded: boolean;
  onOpenProjects: () => void;
  onOpenContact: () => void;
  onOpenLegal: (id: LegalPanelId) => void;
};

const FACT_KEYS = ["stack", "focus", "experience", "languages"] as const;

/** The home surface: who I am, in one screen. */
export function Stage({
  locale,
  t,
  footer,
  legalLabel,
  receded,
  onOpenProjects,
  onOpenContact,
  onOpenLegal,
}: StageProps) {
  return (
    <main
      id="main"
      aria-label={t.label}
      className={`${styles.stage} ${receded ? styles.stageBack : ""}`}
      inert={receded}
    >
      <div className={styles.stageContent} data-stage-scroll>
        <header className={styles.stageHeader}>
          <div className={styles.stageBrand}>
            <ProfilePhoto label={t.photoLabel} />
            <span className={styles.stageIdentity}>
              <strong>Julian Orth</strong>
              <span className={styles.stageDash}> · </span>
              <span className={styles.stageRole}>{t.role}</span>
            </span>
          </div>
          <LocaleSwitch />
        </header>

        <div className={styles.stageBody}>
          {/* Phones get a shorter line; only one version is ever displayed. */}
          <h1 className={styles.headline}>
            <span className={styles.headlineLong}>
              {t.headlineLead} <em>{t.headlineAccent}</em>
            </span>
            <span className={styles.headlineShort}>
              {t.headlineShortLead} <em>{t.headlineShortAccent}</em>
            </span>
          </h1>

          <dl className={styles.facts}>
            {FACT_KEYS.map((key) => (
              <div key={key} className={styles.fact}>
                <dt>{t.facts[key].label}</dt>
                <dd>
                  {/* The space between items is where phones wrap a list
                      that runs together on one line. */}
                  {t.facts[key].value.map((line, index) => (
                    <Fragment key={line}>
                      {index > 0 ? " " : null}
                      <span className={styles.factLine}>{line}</span>
                    </Fragment>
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
              className={styles.cta}
              onClick={onOpenProjects}
              data-intent="projects"
            >
              {t.ctaProjects}
              {/* Two arrows: on hover one leaves and the next follows. */}
              <span className={styles.ctaCircle} aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </button>
            <button
              type="button"
              className={`${styles.pill} ${styles.pillLink}`}
              onClick={onOpenContact}
              data-intent="contact"
            >
              {t.ctaContact}
            </button>
          </div>
        </footer>

        {/* Base line: legal links left, a quiet pointer to the rail right. */}
        <div className={styles.stageBase}>
          <LegalLinks
            locale={locale}
            labels={footer}
            label={legalLabel}
            className={styles.legalLinks}
            onOpen={onOpenLegal}
          />
          <p className={styles.hint}>
            {t.hint}
            <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </p>
        </div>
      </div>
    </main>
  );
}
