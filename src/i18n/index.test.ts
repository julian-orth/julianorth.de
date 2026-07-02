import { describe, it, expect } from "vitest";
import getTranslations from "./index";
import de from "./de.json";
import en from "./en.json";
import by from "./by.json";

describe("i18n getTranslations", () => {
  describe("Valid Locales", () => {
    it('returns German translations for "de" locale', () => {
      const translations = getTranslations("de");
      expect(translations).toEqual(de);
      expect(translations.nav.about).toBe(de.nav.about);
    });

    it('returns English translations for "en" locale', () => {
      const translations = getTranslations("en");
      expect(translations).toEqual(en);
      expect(translations.nav.about).toBe(en.nav.about);
    });

    it('returns Bavarian translations for "by" locale', () => {
      const translations = getTranslations("by");
      expect(translations).toEqual(by);
      expect(translations.nav.about).toBe(by.nav.about);
    });
  });

  describe("Fallback Behavior", () => {
    it("returns German translations as default when no locale provided", () => {
      const translations = getTranslations();
      expect(translations).toEqual(de);
    });

    it("falls back to German for invalid locale", () => {
      const translations = getTranslations("fr");
      expect(translations).toEqual(de);
    });

    it("falls back to German for null/undefined values", () => {
      // @ts-expect-error Testing runtime behavior
      const translations1 = getTranslations(null);
      expect(translations1).toEqual(de);

      const translations2 = getTranslations(undefined);
      expect(translations2).toEqual(de);
    });

    it("falls back to German for empty string", () => {
      const translations = getTranslations("");
      expect(translations).toEqual(de);
    });
  });

  describe("Translation Structure", () => {
    it("ensures all locales have consistent nav structure", () => {
      const locales = [de, en, by];
      const expectedNavKeys = [
        "about",
        "experience",
        "projects",
        "contact",
        "toggleTheme",
      ];

      locales.forEach((locale) => {
        expect(locale.nav).toBeDefined();
        expectedNavKeys.forEach((key) => {
          expect(locale.nav).toHaveProperty(key);
          expect(typeof locale.nav[key as keyof typeof locale.nav]).toBe(
            "string",
          );
        });
      });
    });

    it("ensures all translations are non-empty strings", () => {
      const locales = [de, en, by];

      locales.forEach((locale) => {
        Object.values(locale.nav).forEach((value) => {
          expect(value).toBeTruthy();
          expect(value.length).toBeGreaterThan(0);
        });
      });
    });

    it("verifies page section exists in all locales", () => {
      [de, en, by].forEach((locale) => {
        expect(locale.page).toBeDefined();
        expect(locale.page.aboutHeading).toBeDefined();
      });
    });
  });

  describe("Type Safety", () => {
    it("returns object with expected properties", () => {
      const translations = getTranslations("en");

      expect(translations).toHaveProperty("nav");
      expect(translations).toHaveProperty("page");
      expect(translations).toHaveProperty("meta");
      expect(translations).toHaveProperty("site");
    });
  });
});
