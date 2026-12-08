import type { Metadata } from "next";
import { getTranslations } from "@/i18n";
import { buildLocalizedPath, LOCALES } from "@/i18n/routing";
import { getSiteUrl, profileLinks } from "@/content/site";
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
  const siteUrl = getSiteUrl();
  const canonicalPath = buildLocalizedPath(validLocale, "/");
  const dePath = buildLocalizedPath("de", "/");
  const enPath = buildLocalizedPath("en", "/");
  const ogImage = {
    url: `${siteUrl}/og/og-${validLocale}.png`,
    width: 1200,
    height: 630,
    alt: t.meta.title,
  };

  return {
    metadataBase: new URL(siteUrl),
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
      url: `${siteUrl}${canonicalPath}`,
      siteName: "Julian Orth",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: [ogImage.url],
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
  const siteUrl = getSiteUrl();

  // Structured data so search engines and AI assistants can tell who the
  // site is about (name, role, location, profiles).
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Julian Orth",
        jobTitle: "Frontend Engineer",
        description: t.meta.description,
        url: siteUrl,
        image: `${siteUrl}/images/julian-orth-profile.jpg`,
        address: {
          "@type": "PostalAddress",
          addressLocality: validLocale === "de" ? "München" : "Munich",
          addressCountry: "DE",
        },
        knowsAbout: [
          "React",
          "Next.js",
          "TypeScript",
          "Frontend Architecture",
          "Web Performance",
        ],
        knowsLanguage: ["de", "en"],
        sameAs: [profileLinks.github, profileLinks.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Julian Orth",
        inLanguage: validLocale,
        publisher: { "@id": `${siteUrl}/#person` },
      },
    ],
  };

  return (
    <LocaleProvider locale={validLocale} t={t}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HydrationFix />
      <a href="#main" className="skip-link">
        {t.common.skipToContent}
      </a>
      {children}
    </LocaleProvider>
  );
}
