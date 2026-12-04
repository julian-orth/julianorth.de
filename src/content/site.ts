export const DEFAULT_SITE_URL = "https://julianorth.de";

/** Evaluated on every call so tests and deployments can override the env var. */
export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL;
}

export const profileLinks = {
  github: "https://github.com/julian-orth",
  linkedin: "https://www.linkedin.com/in/julian-orth/",
} as const;
