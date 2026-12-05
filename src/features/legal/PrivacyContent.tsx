import { EmailCopy } from "@/components/EmailCopy";
import type { Translations } from "@/i18n";
import { Heading, deeper, type HeadingLevel } from "./Heading";
import styles from "./Legal.module.css";

type PrivacyContentProps = {
  t: Translations["privacy"];
  /** Level of the section headings; the page title sits one level above. */
  level?: HeadingLevel;
};

export function PrivacyContent({ t, level = 2 }: PrivacyContentProps) {
  const sub = deeper(level);
  const question = deeper(level, 2);

  return (
    <div className={styles.legal}>
      <section className={styles.section}>
        <Heading level={level}>{t.section1}</Heading>
        <Heading level={sub} className={styles.subsection}>
          {t.section1a}
        </Heading>
        <p>{t.section1aBody}</p>
        <Heading level={sub} className={styles.subsection}>
          {t.section1b}
        </Heading>
        <Heading level={question}>{t.q1}</Heading>
        <p>{t.a1}</p>
        <Heading level={question}>{t.q2}</Heading>
        <p>{t.a2}</p>
        <Heading level={question}>{t.q3}</Heading>
        <p>{t.a3}</p>
        <Heading level={question}>{t.q4}</Heading>
        <p>{t.a4}</p>
      </section>

      <section className={styles.section}>
        <Heading level={level}>{t.section2}</Heading>
        <Heading level={sub} className={styles.subsection}>
          {t.section2b}
        </Heading>
        <p>{t.section2p1}</p>
        <p>{t.section2p2}</p>
        <p>{t.section2p3}</p>
        <p>{t.section2p4}</p>
      </section>

      <section className={styles.section}>
        <Heading level={level}>{t.section3}</Heading>
        <Heading level={sub} className={styles.subsection}>
          {t.section3a}
        </Heading>
        <p>{t.section3aP1}</p>
        <p>{t.section3aP2}</p>

        <Heading level={sub} className={styles.subsection}>
          {t.section3b}
        </Heading>
        <p>{t.section3bP1}</p>
        <p>
          Julian Orth
          <br />
          {t.emailLabel} <EmailCopy />
        </p>
        <p>{t.section3bP2}</p>

        <Heading level={sub} className={styles.subsection}>
          {t.section3c}
        </Heading>
        <p>{t.section3cBody}</p>

        <Heading level={sub} className={styles.subsection}>
          {t.section3d}
        </Heading>
        <p>{t.section3dBody}</p>

        <Heading level={sub} className={styles.subsection}>
          {t.section3e}
        </Heading>
        <p>{t.section3eBody}</p>
      </section>

      <section className={styles.section}>
        <Heading level={level}>{t.section4}</Heading>
        <Heading level={sub} className={styles.subsection}>
          {t.section4a}
        </Heading>
        <p>{t.section4aP1}</p>
        <ul>
          {t.logItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>{t.section4aP2}</p>

        <Heading level={sub} className={styles.subsection}>
          {t.section4b}
        </Heading>
        <p>{t.section4bP1}</p>
        <p>{t.section4bP2}</p>
        <p>{t.section4bP3}</p>
      </section>

      <section className={styles.section}>
        <Heading level={level}>{t.section5}</Heading>
        <p>{t.section5p1}</p>
        <p>{t.section5p2}</p>
        <p>{t.section5p3}</p>
      </section>
    </div>
  );
}
