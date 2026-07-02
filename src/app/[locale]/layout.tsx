import type { Metadata } from "next";
import { getTranslations } from "../../i18n";
import HydrationFix from "../../components/HydrationFix";
import LocaleProvider from "./LocaleProvider";
import { ThemeProvider } from "./ThemeContext";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const validLocale =
    locale === "de" || locale === "en" || locale === "by" ? locale : "de";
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
  return [{ locale: "de" }, { locale: "en" }, { locale: "by" }];
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const validLocale =
    locale === "de" || locale === "en" || locale === "by" ? locale : "de";
  const t = getTranslations(validLocale);

  return (
    <LocaleProvider locale={validLocale} t={t}>
      <ThemeProvider>
        <HydrationFix />
        <main>{children}</main>
      </ThemeProvider>
    </LocaleProvider>
  );
}
