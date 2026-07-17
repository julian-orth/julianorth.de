import type { ReactNode } from "react";
import { Fraunces, JetBrains_Mono, Work_Sans } from "next/font/google";
import "./[locale]/globals.css";

const displayFont = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: "variable",
  axes: ["opsz"],
  display: "swap",
  preload: false,
  variable: "--font-display",
  fallback: ["Times New Roman", "Georgia", "serif"],
});

const bodyFont = Work_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  preload: false,
  variable: "--font-body",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
  variable: "--font-mono",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://julianorth.de";

  return (
    <html
      lang="de"
      suppressHydrationWarning
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.svg" />
        <link rel="alternate" href={`${siteUrl}/`} hrefLang="de" />
        <link rel="alternate" href={`${siteUrl}/en/`} hrefLang="en" />
        <link rel="alternate" href={`${siteUrl}/`} hrefLang="x-default" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (() => {
                try {
                  const storedTheme = localStorage.getItem('theme');
                  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  const theme = storedTheme === 'dark' || storedTheme === 'light'
                    ? storedTheme
                    : systemPrefersDark
                      ? 'dark'
                      : 'light';

                  document.documentElement.classList.toggle('dark', theme === 'dark');
                  document.documentElement.style.colorScheme = theme;
                } catch (error) {}
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning className="site-body">
        {children}
      </body>
    </html>
  );
}
