# Julian Orth – Portfolio

Personal portfolio of Julian Orth, frontend engineer based in Munich.
Live at [julianorth.de](https://julianorth.de).

The site is a single page: a stage with the essentials and four colour-coded
drawers (projects, stack, CV, contact) that slide in from a tab rail. Each
project opens as a detail view inside the projects drawer, with its own deep
link (`/#projekte/<slug>`). On phones the drawers become bottom sheets with a
floating tab bar. Everything is available in German and English.

## Tech stack

- Next.js (App Router), React 19, TypeScript
- CSS Modules with a small set of design tokens, no UI framework
- Vitest, Testing Library and axe for tests
- Resend for the contact form
- Installable as a web app (manifest and service worker)
- Hosted on Vercel, with cookieless Vercel Web Analytics

## Project structure

```
src/
├─ app/
│  ├─ [locale]/          Routes: home, imprint, privacy
│  └─ api/contact/       Contact form endpoint (Resend)
├─ features/portfolio/   Stage, rail, drawers and the individual panels
├─ components/           Shared UI: locale switch, page frame, lightbox, service worker
├─ content/              Project data, profile links and site URL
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

The contact form needs these to send mail:

| Variable               | Purpose                                                       |
| ---------------------- | ------------------------------------------------------------- |
| `RESEND_API_KEY`       | Resend API key                                                |
| `CONTACT_TO_EMAIL`     | Recipient of contact requests                                 |
| `CONTACT_FROM_EMAIL`   | Sender address on a domain verified in Resend                 |
| `CONTACT_TOKEN_SECRET` | Signs the form token (falls back to `RESEND_API_KEY`)         |
| `NEXT_PUBLIC_SITE_URL` | Optional canonical origin (defaults to https://julianorth.de) |

## Deployment

A push to `main` does not deploy. Production goes live with the Vercel CLI
from the repo root:

```bash
vercel deploy --prod
```

Link previews (Open Graph) use `public/og/og-de.png` and `og-en.png`.
