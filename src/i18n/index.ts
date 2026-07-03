import en from "./en.json";
import de from "./de.json";

export type Locale = "de" | "en";
export type Translations = typeof en;

const locales: Record<Locale, any> = {
  en,
  de,
};

export function getTranslations(locale: Locale | string = "de") {
  if (locale === "de" || locale === "en") return locales[locale];
  return locales.de;
}

export default getTranslations;
