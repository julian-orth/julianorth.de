Copilot / Assistant Instructions

- Extract all user-visible strings into `src/i18n/<locale>.json` files and keep
  the key structure identical in `de.json` and `en.json` (a test enforces it).
- Use the `src/i18n/index.ts` helper `getTranslations(locale)` on the server and
  `useLocaleContext()` inside client components.
- Default locale: `de` (unprefixed URLs). English lives under `/en`. Routing is
  handled in `src/proxy.ts` and `src/i18n/routing.ts`.
- The home page is a single-page experience in `src/features/portfolio/`. New
  sections should follow the existing panel pattern (`Drawer` + `PanelHeader`)
  and keep closed layers `inert`.
- Project data lives in `src/content/projects.ts`; their copy lives under
  `projects.items.<id>` in the i18n files.
- Styling: CSS Modules plus the tokens in `src/app/[locale]/styles/tokens.css`.
  No utility-class framework.
- Keep keys descriptive and nested (e.g. `stage.facts.stack.label`).

This project ships `de` and `en`. If you add a locale, update
`src/i18n/index.ts`, `src/i18n/routing.ts` and provide every key.
