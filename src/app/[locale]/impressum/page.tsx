import type { Metadata } from "next";
import PageChrome from "@/components/PageChrome";
import { getTranslations } from "@/i18n";
import { buildLocalizedPath } from "@/i18n/routing";
import { getSiteUrl } from "@/content/site";
import { ImprintContent } from "@/features/legal/ImprintContent";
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
  const t = getTranslations(currentLocale).imprint;
  const canonicalPath = buildLocalizedPath(currentLocale, "/impressum");
  const dePath = buildLocalizedPath("de", "/impressum");
  const enPath = buildLocalizedPath("en", "/impressum");

  return {
    title: t.meta.title,
    description: t.meta.description,
    // Legal pages stay reachable but out of search results.
    robots: { index: false, follow: true },
    alternates: {
      canonical: canonicalPath,
      languages: {
        de: dePath,
        en: enPath,
        "x-default": dePath,
      },
    },
    // Child metadata replaces the parent's openGraph block, so it is repeated here.
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      type: "website",
      locale: currentLocale,
      url: `${getSiteUrl()}${canonicalPath}`,
      siteName: "Julian Orth",
      images: [
        {
          url: `${getSiteUrl()}/og/og-${currentLocale}.png`,
          width: 1200,
          height: 630,
        },
      ],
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
  const t = getTranslations(currentLocale).imprint;

  return (
    <PageChrome>
      <h1 className={styles.title}>{t.title}</h1>
      <ImprintContent t={t} />
    </PageChrome>
  );
}
