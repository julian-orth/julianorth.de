import { describe, it, expect } from "vitest";
import { getTranslations } from "./index";
import de from "./de.json";
import en from "./en.json";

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
      const locales = [de, en];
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
      const locales = [de, en];

      locales.forEach((locale) => {
        Object.values(locale.nav).forEach((value) => {
          expect(value).toBeTruthy();
          expect(value.length).toBeGreaterThan(0);
        });
      });
    });

    it("verifies page section exists in all locales", () => {
      [de, en].forEach((locale) => {
        expect(locale.page).toBeDefined();
        expect(locale.page.aboutHeading).toBeDefined();
      });
    });

    it("includes the English home-page copy used in the UI", () => {
      expect(en.page.hero.headlineLine1).toBe("I build interfaces,");
      expect(en.page.hero.headlineLine2).toBe("that feel");
      expect(en.page.hero.headlineLine3).toBe("right.");
      expect(en.page.hero.viewProjectsCta).toBe("View projects");
      expect(en.page.hero.requestCvCta).toBe("Request CV");
      expect(en.page.aboutSecondary).toBe(
        "I enjoy working on clear product ideas, fast iteration, and the space where design, development, and business logic meet.",
      );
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
