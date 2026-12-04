export const LOCALES = ["de", "en"] as const;
export type Locale = (typeof LOCALES)[number];

function normalizePathname(pathname: string): string {
  if (!pathname) return "/";
  return pathname.startsWith("/") ? pathname : `/${pathname}`;
}

export function getPathLocale(pathname: string): Locale | null {
  const normalized = normalizePathname(pathname);
  if (normalized === "/de" || normalized.startsWith("/de/")) return "de";
  if (normalized === "/en" || normalized.startsWith("/en/")) return "en";
  return null;
}

export function stripLocalePrefix(pathname: string): string {
  const normalized = normalizePathname(pathname);
  const withoutLocale = normalized.replace(/^\/(de|en)(?=\/|$)/, "");
  return withoutLocale || "/";
}

export function buildLocalizedPath(locale: Locale, pathname: string): string {
  const normalized = normalizePathname(pathname);
  const stripped = stripLocalePrefix(normalized);

  if (locale === "en") {
    return stripped === "/" ? "/en" : `/en${stripped}`;
  }

  return stripped;
}
