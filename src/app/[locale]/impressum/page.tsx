import type { Metadata } from "next";
import { ProtectedEmail } from "../../../components/ProtectedEmail";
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
  const t = getTranslations(currentLocale).page.imprint;
  const canonicalPath = buildLocalizedPath(currentLocale, "/impressum");
  const dePath = buildLocalizedPath("de", "/impressum");
  const enPath = buildLocalizedPath("en", "/impressum");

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

export default async function ImpressumPage({
  params,
}: {
  params: Promise<LocaleParams>;
}) {
  const { locale } = await params;
  const currentLocale = locale === "en" ? "en" : "de";
  const t = getTranslations(currentLocale).page.imprint;

  return (
    <>
      <div className={styles.legalPage}>
        <div className={styles.legalContainer}>
          <h1>{t.title}</h1>

          <section className={styles.legalSection}>
            <h2>{t.infoTitle}</h2>
            <p>
              <strong>Julian Orth</strong>
            </p>
          </section>

          <section className={styles.legalSection}>
            <h2>{t.contactTitle}</h2>
            <p>
              {t.emailLabel}{" "}
              <ProtectedEmail className={styles.legalLink} textOnly />
            </p>
          </section>

          <section className={styles.legalSection}>
            <h2>{t.responsibleTitle}</h2>
            <p>Julian Orth</p>
          </section>

          <section className={styles.legalSection}>
            <h2>{t.euTitle}</h2>
            <p>{t.euBody}</p>
            <p>
              <a
                href="https://ec.europa.eu/consumers/odr/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.legalLink}
              >
                https://ec.europa.eu/consumers/odr/
              </a>
            </p>
            <p>{t.euFoot}</p>
          </section>

          <section className={styles.legalSection}>
            <h2>{t.arbitrationTitle}</h2>
            <p>{t.arbitrationBody}</p>
          </section>

          <section className={styles.legalSection}>
            <h2>{t.liabilityContentTitle}</h2>
            <p>{t.liabilityContentP1}</p>
            <p>{t.liabilityContentP2}</p>
          </section>

          <section className={styles.legalSection}>
            <h2>{t.liabilityLinksTitle}</h2>
            <p>{t.liabilityLinksP1}</p>
            <p>{t.liabilityLinksP2}</p>
          </section>

          <section className={styles.legalSection}>
            <h2>{t.copyrightTitle}</h2>
            <p>{t.copyrightP1}</p>
            <p>{t.copyrightP2}</p>
          </section>
        </div>
      </div>
    </>
  );
}
