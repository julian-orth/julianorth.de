import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import {
  Instrument_Sans,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import ConsoleGreeting from "@/components/ConsoleGreeting";
import ManifestLink from "@/components/ManifestLink";
import ServiceWorker from "@/components/ServiceWorker";
import "./[locale]/globals.css";
// Part of the layout's stylesheet: imported only by not-found.tsx, Next
// preloads it on every page and the browser warns that it went unused.
import "@/features/not-found/NotFound.module.css";

// The whole home screen is text, and the fallback fonts set it at other
// widths: with "swap" the headline first appears in Arial and then visibly
// rewraps. "block" waits for the preloaded fonts instead (a few hundred
// milliseconds at most on a first visit, nothing once cached) and shows the
// fallback only if they take longer than about three seconds.
const sansFont = Instrument_Sans({
  subsets: ["latin"],
  display: "block",
  variable: "--font-sans",
});

const serifFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  // Only ever used in italic; the upright cut would be preloaded for nothing.
  style: "italic",
  display: "block",
  variable: "--font-serif",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "block",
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
  // Draw under notch and home indicator; the shell pads itself with
  // env(safe-area-inset-*), so the dark margin fills those areas.
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="de"
      suppressHydrationWarning
      className={`${sansFont.variable} ${serifFont.variable} ${monoFont.variable}`}
    >
      <body suppressHydrationWarning>
        {children}
        {/* The analytics script only exists on Vercel deployments. */}
        {process.env.VERCEL && <Analytics />}
        <ManifestLink />
        <ServiceWorker />
        <ConsoleGreeting />
      </body>
    </html>
  );
}
