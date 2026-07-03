import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // i18n is not supported by the App Router — handle locales in the app or middleware instead
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
