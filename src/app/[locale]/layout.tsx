import type { Metadata } from "next";
import { getTranslations } from "@/i18n";
import { buildLocalizedPath, LOCALES } from "@/i18n/routing";
import { SITE_URL } from "@/content/site";
import HydrationFix from "@/components/HydrationFix";
import LocaleProvider from "./LocaleProvider";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = locale === "de" || locale === "en" ? locale : "de";
  const t = getTranslations(validLocale);
  const canonicalPath = buildLocalizedPath(validLocale, "/");
  const dePath = buildLocalizedPath("de", "/");
  const enPath = buildLocalizedPath("en", "/");

  return {
    metadataBase: new URL(SITE_URL),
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
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      type: "website",
      locale: validLocale,
      url: `${SITE_URL}${canonicalPath}`,
      siteName: "Julian Orth",
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
    },
  };
}

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const validLocale = locale === "de" || locale === "en" ? locale : "de";
  const t = getTranslations(validLocale);

  return (
    <LocaleProvider locale={validLocale} t={t}>
      <HydrationFix />
      <a href="#main" className="skip-link">
        {t.common.skipToContent}
      </a>
      {children}
    </LocaleProvider>
  );
}
