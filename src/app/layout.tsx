import type { ReactNode } from "react";
import {
  Instrument_Sans,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./[locale]/globals.css";

const sansFont = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const serifFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://julianorth.de";

  return (
    <html
      lang="de"
      suppressHydrationWarning
      className={`${sansFont.variable} ${serifFont.variable} ${monoFont.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.svg" />
        <link rel="alternate" href={`${siteUrl}/`} hrefLang="de" />
        <link rel="alternate" href={`${siteUrl}/en/`} hrefLang="en" />
        <link rel="alternate" href={`${siteUrl}/`} hrefLang="x-default" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
