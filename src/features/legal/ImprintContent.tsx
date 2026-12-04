import { ProtectedEmail } from "@/components/ProtectedEmail";
import type { Translations } from "@/i18n";
import { Heading, type HeadingLevel } from "./Heading";
import styles from "./Legal.module.css";

type ImprintContentProps = {
  t: Translations["imprint"];
  /** Level of the section headings; the page title sits one level above. */
  level?: HeadingLevel;
};

export function ImprintContent({ t, level = 2 }: ImprintContentProps) {
  return (
    <div className={styles.legal}>
      <section className={styles.section}>
        <Heading level={level}>{t.infoTitle}</Heading>
        <p>
          <strong>Julian Orth</strong>
        </p>
      </section>

      <section className={styles.section}>
        <Heading level={level}>{t.contactTitle}</Heading>
        <p>
          {t.emailLabel} <ProtectedEmail className={styles.link} textOnly />
        </p>
      </section>

      <section className={styles.section}>
        <Heading level={level}>{t.responsibleTitle}</Heading>
        <p>Julian Orth</p>
      </section>

      <section className={styles.section}>
        <Heading level={level}>{t.euTitle}</Heading>
        <p>{t.euBody}</p>
        <p>
          <a
            href="https://ec.europa.eu/consumers/odr/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            https://ec.europa.eu/consumers/odr/
          </a>
        </p>
        <p>{t.euFoot}</p>
      </section>

      <section className={styles.section}>
        <Heading level={level}>{t.arbitrationTitle}</Heading>
        <p>{t.arbitrationBody}</p>
      </section>

      <section className={styles.section}>
        <Heading level={level}>{t.liabilityContentTitle}</Heading>
        <p>{t.liabilityContentP1}</p>
        <p>{t.liabilityContentP2}</p>
      </section>

      <section className={styles.section}>
        <Heading level={level}>{t.liabilityLinksTitle}</Heading>
        <p>{t.liabilityLinksP1}</p>
        <p>{t.liabilityLinksP2}</p>
      </section>

      <section className={styles.section}>
        <Heading level={level}>{t.copyrightTitle}</Heading>
        <p>{t.copyrightP1}</p>
        <p>{t.copyrightP2}</p>
      </section>
    </div>
  );
}
