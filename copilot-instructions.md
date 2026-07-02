Copilot / Assistant Instructions

- Extract all user-visible strings into `src/i18n/<locale>.json` files.
- Use the `src/i18n/index.ts` helper: `getTranslations(locale)` to access translations.
- Default locale: `de`. Layouts and pages detect current locale from the `locale` cookie (fallback `de`). Use `cookies()` from `next/headers` in server components to read it.
- When adding new UI text, add appropriate keys to each locale JSON and use them
  from the nearest server or client component instead of hardcoding strings.
- Keep keys descriptive and nested (eg. `page.hero.cta`).

Note: This project currently ships `de` and `en` locales. If you add more,
update `src/i18n/index.ts` and include translations for all keys.
