import type { Metadata } from "next";
import PageChrome from "@/components/PageChrome";
import { ProtectedEmail } from "@/components/ProtectedEmail";
import { getTranslations } from "@/i18n";
import { buildLocalizedPath } from "@/i18n/routing";
import styles from "../LegalPage.module.css";

type LocaleParams = {
  locale: string;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<LocaleParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  const currentLocale = locale === "en" ? "en" : "de";
  const t = getTranslations(currentLocale).privacy;
  const canonicalPath = buildLocalizedPath(currentLocale, "/datenschutz");
  const dePath = buildLocalizedPath("de", "/datenschutz");
  const enPath = buildLocalizedPath("en", "/datenschutz");

  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        de: dePath,
        en: enPath,
        "x-default": dePath,
      },
    },
  };
}

export default async function DatenschutzPage({
  params,
}: {
  params: Promise<LocaleParams>;
}) {
  const { locale } = await params;
  const currentLocale = locale === "en" ? "en" : "de";
  const t = getTranslations(currentLocale).privacy;

  return (
    <PageChrome>
      <div className={styles.legal}>
        <h1>{t.title}</h1>

        <section className={styles.section}>
          <h2>{t.section1}</h2>
          <h3>{t.section1a}</h3>
          <p>{t.section1aBody}</p>
          <h3>{t.section1b}</h3>
          <h4>{t.q1}</h4>
          <p>{t.a1}</p>
          <h4>{t.q2}</h4>
          <p>{t.a2}</p>
          <h4>{t.q3}</h4>
          <p>{t.a3}</p>
          <h4>{t.q4}</h4>
          <p>{t.a4}</p>
        </section>

        <section className={styles.section}>
          <h2>{t.section2}</h2>
          <h3>{t.section2b}</h3>
          <p>{t.section2p1}</p>
          <p>{t.section2p2}</p>
          <p>{t.section2p3}</p>
        </section>

        <section className={styles.section}>
          <h2>{t.section3}</h2>
          <h3>{t.section3a}</h3>
          <p>{t.section3aP1}</p>
          <p>{t.section3aP2}</p>

          <h3>{t.section3b}</h3>
          <p>{t.section3bP1}</p>
          <p>
            Julian Orth
            <br />
            {t.emailLabel} <ProtectedEmail className={styles.link} textOnly />
          </p>
          <p>{t.section3bP2}</p>

          <h3>{t.section3c}</h3>
          <p>{t.section3cBody}</p>

          <h3>{t.section3d}</h3>
          <p>{t.section3dBody}</p>

          <h3>{t.section3e}</h3>
          <p>{t.section3eBody}</p>
        </section>

        <section className={styles.section}>
          <h2>{t.section4}</h2>
          <h3>{t.section4a}</h3>
          <p>{t.section4aP1}</p>
          <ul>
            {t.logItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>{t.section4aP2}</p>
        </section>

        <section className={styles.section}>
          <h2>{t.section5}</h2>
          <p>{t.section5p1}</p>
          <p>{t.section5p2}</p>
          <p>{t.section5p3}</p>
        </section>
      </div>
    </PageChrome>
  );
}
