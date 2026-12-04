import type { Metadata } from "next";
import PageChrome from "@/components/PageChrome";
import { getTranslations } from "@/i18n";
import { buildLocalizedPath } from "@/i18n/routing";
import { PrivacyContent } from "@/features/legal/PrivacyContent";
import styles from "@/features/legal/Legal.module.css";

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
      <h1 className={styles.title}>{t.title}</h1>
      <PrivacyContent t={t} />
    </PageChrome>
  );
}
