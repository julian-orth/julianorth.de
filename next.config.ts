import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Content Security Policy. Next.js inlines its bootstrap scripts and styles,
 * so 'unsafe-inline' stays for those (nonces would force dynamic rendering);
 * everything else, including Vercel Analytics, is same-origin only.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "worker-src 'self'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  // Dev needs eval and websockets for hot reload, so the CSP is production-only.
  ...(isDev
    ? []
    : [{ key: "Content-Security-Policy", value: contentSecurityPolicy }]),
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // The whole stylesheet is ~12 KB: shipping it inside the HTML saves the
    // render-blocking CSS requests on a first visit.
    inlineCss: true,
  },
  // i18n is not supported by the App Router — handle locales in the app or middleware instead
  // Phones and tablets on the home network open the dev server by its LAN
  // address; without an entry Next blocks the scripts and nothing hydrates.
  allowedDevOrigins: ["127.0.0.1", "192.168.*.*"],
  // The former case-study pages now live as detail views in the projects drawer.
  async redirects() {
    return [
      {
        source: "/en/projects/:slug",
        destination: "/en#projekte/:slug",
        permanent: true,
      },
      {
        source: "/projects/:slug",
        destination: "/#projekte/:slug",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // The service worker must always be revalidated so updates roll out.
        source: "/sw.js",
        headers: [
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          {
            key: "Content-Type",
            value: "application/javascript; charset=utf-8",
          },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
      {
        source: "/manifest.webmanifest",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600" }],
      },
      {
        source: "/llms.txt",
        headers: [
          // Plain text with an explicit charset so "–" and "₂" render everywhere.
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
        ],
      },
    ];
  },
};

export default nextConfig;
