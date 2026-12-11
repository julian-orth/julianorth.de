<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project conventions

- All user-visible strings live in `src/i18n/de.json` and `src/i18n/en.json`. Both files keep identical keys and list lengths (a test enforces it). Use descriptive, nested keys (e.g. `stage.facts.stack.label`).
- Read copy with `getTranslations(locale)` from `src/i18n/index.ts` on the server and `useLocaleContext()` in client components.
- Default locale is `de` (unprefixed URLs); English lives under `/en`. Routing is handled in `src/proxy.ts` and `src/i18n/routing.ts`. A new locale needs updates there, in `src/i18n/index.ts`, and every key.
- The home page is a single-page experience in `src/features/portfolio/`. New sections follow the panel pattern (`Drawer` + `PanelHeader`) and keep closed layers `inert`.
- Project data lives in `src/content/projects.ts`; its copy lives under `projects.items.<id>` in the i18n files.
- Styling: CSS Modules plus the tokens in `src/app/[locale]/styles/tokens.css`. No utility-class framework.
