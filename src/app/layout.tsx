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
        <link rel="alternate" href={`${siteUrl}/`} hrefLang="de" />
        <link rel="alternate" href={`${siteUrl}/en/`} hrefLang="en" />
        <link rel="alternate" href={`${siteUrl}/`} hrefLang="x-default" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme') || 'light';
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
      <body suppressHydrationWarning className="site-body">
        {children}
      </body>
    </html>
  );
}
