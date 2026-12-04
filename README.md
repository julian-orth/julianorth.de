# Julian Orth – Portfolio

Personal portfolio of Julian Orth, frontend engineer based in Munich.
Live at [julianorth.de](https://julianorth.de).

The site is a single page: a stage with the essentials and four colour-coded
panels (projects, stack, experience, contact) that slide in from a tab rail.
The résumé opens as a sheet from the bottom edge. It is available in German
and English.

## Tech stack

- Next.js (App Router), React 19, TypeScript
- CSS Modules with a small set of design tokens, no UI framework
- Vitest, Testing Library and axe for tests
- Resend for the contact form, deployed on Vercel

## Project structure

```
src/
├─ app/
│  ├─ [locale]/          Routes: home, case studies, imprint, privacy
│  └─ api/contact/       Contact form endpoint (Resend)
├─ features/portfolio/   Stage, rail, drawers and the individual panels
├─ components/           Shared UI: locale switch, page frame, lightbox
├─ content/              Project and profile data
├─ i18n/                 de.json, en.json and routing helpers
└─ proxy.ts              Locale routing (German unprefixed, English under /en)
```

Design tokens live in `src/app/[locale]/styles/tokens.css`. All copy lives in
`src/i18n/*.json`; both files must keep the same keys (enforced by a test).

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # unit, behaviour and accessibility tests
npm run lint
npm run build
```

### Environment variables

The contact form needs these to send mail (see `.env.example` values in your
Resend dashboard):

| Variable                   | Purpose                                    |
| -------------------------- | ------------------------------------------ |
| `RESEND_API_KEY`           | Resend API key                             |
| `CONTACT_TO_EMAIL`         | Recipient of contact requests              |
| `CONTACT_FROM_EMAIL`       | Verified sender address                    |
| `CONTACT_MIN_INTERVAL_MS`  | Optional minimum fill time (default 8000)  |
| `NEXT_PUBLIC_SITE_URL`     | Optional canonical origin for metadata     |
