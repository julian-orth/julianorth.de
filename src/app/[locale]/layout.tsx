import type { Metadata } from "next";
import { getTranslations } from "../../i18n";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import HydrationFix from "../../components/HydrationFix";
import LocaleProvider from "./LocaleProvider";
import { ThemeProvider } from "./ThemeContext";
import ClientFooter from "../../components/ClientFooter";
import MobileMenu from "../../components/MobileMenu";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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

  // Optionally update metadata dynamically here if needed

  return (
    <html
      lang={validLocale}
      suppressHydrationWarning={true}
      data-scroll-behavior="smooth"
      className="dark"
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme') || 'dark';
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white dark:bg-[#0a0a0f] text-gray-900 dark:text-gray-100 transition-colors duration-300`}
      >
        <LocaleProvider locale={validLocale} t={t}>
          <ThemeProvider>
            <header className="fixed top-8 left-0 right-0 z-50 flex justify-center w-full pointer-events-none">
              <MobileMenu locale={validLocale} t={t} />
            </header>
            <HydrationFix />
            <main>{children}</main>
            <ClientFooter t={t} />
          </ThemeProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
