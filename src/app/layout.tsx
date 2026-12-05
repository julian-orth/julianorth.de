import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import {
  Instrument_Sans,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import { getSiteUrl } from "@/content/site";
import ServiceWorker from "@/components/ServiceWorker";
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

export const metadata: Metadata = {
  applicationName: "Julian Orth",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  appleWebApp: {
    capable: true,
    title: "Julian Orth",
    statusBarStyle: "black",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#161616",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const siteUrl = getSiteUrl();

  return (
    <html
      lang="de"
      suppressHydrationWarning
      className={`${sansFont.variable} ${serifFont.variable} ${monoFont.variable}`}
    >
      <head>
        <link rel="alternate" href={`${siteUrl}/`} hrefLang="de" />
        <link rel="alternate" href={`${siteUrl}/en/`} hrefLang="en" />
        <link rel="alternate" href={`${siteUrl}/`} hrefLang="x-default" />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Analytics />
        <ServiceWorker />
      </body>
    </html>
  );
}
