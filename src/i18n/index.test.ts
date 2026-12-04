import { describe, it, expect } from "vitest";
import { projects } from "@/content/projects";
import { getTranslations } from "./index";
import de from "./de.json";
import en from "./en.json";

describe("i18n getTranslations", () => {
  describe("Valid Locales", () => {
    it('returns German translations for "de" locale', () => {
      const translations = getTranslations("de");
      expect(translations).toEqual(de);
      expect(translations.meta.title).toBe(de.meta.title);
    });

    it('returns English translations for "en" locale', () => {
      const translations = getTranslations("en");
      expect(translations).toEqual(en);
      expect(translations.meta.title).toBe(en.meta.title);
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
      const translations1 = getTranslations(null as unknown as string);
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
    const collectPaths = (value: unknown, prefix = ""): string[] => {
      if (Array.isArray(value)) {
        return [`${prefix}[${value.length}]`].concat(
          value.flatMap((item, index) =>
            collectPaths(item, `${prefix}[${index}]`),
          ),
        );
      }
      if (value && typeof value === "object") {
        return Object.entries(value).flatMap(([key, child]) =>
          collectPaths(child, prefix ? `${prefix}.${key}` : key),
        );
      }
      return [prefix];
    };

    const collectStrings = (value: unknown): string[] => {
      if (typeof value === "string") return [value];
      if (Array.isArray(value)) return value.flatMap(collectStrings);
      if (value && typeof value === "object") {
        return Object.values(value).flatMap(collectStrings);
      }
      return [];
    };

    it("keeps German and English in sync (same keys and list lengths)", () => {
      expect(collectPaths(en).sort()).toEqual(collectPaths(de).sort());
    });

    it("contains no empty strings", () => {
      [de, en].forEach((locale) => {
        collectStrings(locale).forEach((value) => {
          expect(value.trim()).not.toBe("");
        });
      });
    });

    it("provides copy for every project in both locales", () => {
      [de, en].forEach((locale) => {
        projects.forEach((project) => {
          const item = locale.projects.items[project.id];
          expect(item.title).toBeTruthy();
          expect(item.features.length).toBeGreaterThan(0);
          expect(item.technical.length).toBeGreaterThan(0);
        });
      });
    });

    it("includes the English stage copy used in the UI", () => {
      expect(en.stage.headlineLead).toMatch(/^Modern web apps/);
      expect(en.stage.headlineAccent).toBe("genuinely help.");
      expect(en.stage.ctaProjects).toBe("View projects");
      expect(en.rail.items.contact).toBe("Contact");
    });
  });

  describe("Type Safety", () => {
    it("returns object with the expected top-level sections", () => {
      const translations = getTranslations("en");

      ["meta", "common", "stage", "rail", "projects", "stack"].forEach(
        (section) => expect(translations).toHaveProperty(section),
      );
    });
  });
});
