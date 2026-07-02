import en from "./en.json";
import de from "./de.json";
import by from "./by.json";

export type Locale = "de" | "en" | "by";
export type Translations = typeof en;

const locales: Record<Locale, any> = {
  en,
  de,
  by,
};

export function getTranslations(locale: Locale | string = "de") {
  if (locale === "de" || locale === "en" || locale === "by")
    return locales[locale];
  return locales.de;
}

export default getTranslations;
