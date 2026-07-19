import type { Metadata } from "next";
import { getTranslations } from "../../i18n";
import { LOCALES } from "../../i18n/routing";
import HydrationFix from "../../components/HydrationFix";
import ClientFooter from "../../components/ClientFooter";
import RouteEffects from "../../components/RouteEffects";
import SiteHeader from "../../components/SiteHeader";
import LocaleProvider from "./LocaleProvider";
import { ThemeProvider } from "./ThemeContext";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale = locale === "de" || locale === "en" ? locale : "de";
  const t = getTranslations(validLocale);

  return {
    title: t.meta.title,
    description: t.meta.description,
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      type: "website",
      locale: validLocale,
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
      <ThemeProvider>
        <HydrationFix />
        <RouteEffects />
        <SiteHeader
          locale={validLocale}
          brand={t.page.brand}
          labels={{
            work: t.page.hero.navWorkLabel,
            about: t.page.hero.navAboutLabel,
            contact: t.page.hero.navContactLabel,
          }}
        />
        <div>{children}</div>
        <ClientFooter t={t} locale={validLocale} />
      </ThemeProvider>
    </LocaleProvider>
  );
}
