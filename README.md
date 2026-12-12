# Nile Institute of Languages & Education — nileblr.com

Source recovered from Vercel for the production deployment of **https://nileblr.com**.

Monorepo (npm workspaces): a Next.js frontend, an Express/MongoDB CMS API, and a shared types package.

```
apps/
  web/                 Next.js 15 App Router site + admin panel  (Vercel project: nile-institute)
  api/                 Express + Mongoose CMS API               (Vercel project: nile-institute-api)
    dist/index.js      the deployed esbuild bundle
    recovered/src/     backend modules carved out of that bundle (see caveat below)
    public/uploads/    all 596 media files from the CMS
packages/
  shared/              TypeScript domain types (@nile/shared)
```

## Where this came from

There is **no Git repository connected** to either Vercel project, so the source was pulled from the deployment file trees via the Vercel REST API rather than cloned:

| Project | Deployment | Root dir |
| --- | --- | --- |
| `nile-institute` (web) | `dpl_BQo9Ubr16TJtxmwJ6j4X6hyZXFdC` | `apps/web` |
| `nile-institute-api` (api) | `dpl_BG9YSwDE4VqX4GG9yB5sQs11ARg2` | — |

## What is complete

- **`apps/web`** — full original TypeScript/TSX source (68 files): pages, admin CMS UI, section renderers, animations, API clients, middleware, Next config. Buildable as-is.
- **`packages/shared`** — complete original source plus its compiled `dist`.
- **Media** — all 596 images under `apps/api/public/uploads` (≈70 MB).

## Caveat: the API is a bundle, not original source

The API project deploys a single esbuild output (`apps/api/dist/index.js`, 4.6 MB, unminified). Vercel never received the backend's TypeScript, so unlike the web app it cannot be restored exactly. No other deployment of that project contains source either — all three historical deployments ship the same bundle.

What was done instead: the bundle is unminified and annotates every module with its original path, so it was split into `apps/api/recovered/src/**` (35 modules — models, routes, middleware, config, bootstrap seed data). These files hold the **complete, readable application logic** (schemas, route handlers, auth, rate limiting, seed defaults) but are Babel-transpiled JS with bundler import aliases (`import_mongoose`, `__toESM`, …), not compilable TypeScript. Treat them as authoritative reference, not a working source tree.

If the original backend TypeScript exists elsewhere, drop it into `apps/api/src` and delete `recovered/`. `apps/api/package.json` here is a **reconstruction** inferred from the bundle's dependency list — not the project's real manifest.

## Configuration

Both apps are driven by environment variables that live only in Vercel (encrypted, never recoverable). `.env.example` in each app documents every variable the code reads, with the defaults baked into the source.

Key vars: `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL`, `API_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, plus optional media/cloud storage and analytics settings.

On first API boot, `bootstrap.ts` seeds a `SUPER_ADMIN` user, site/SEO/analytics settings, and the header/footer menus.

## Enquiry email notifications

Website enquiries are stored in MongoDB and also emailed as a branded HTML message
(`apps/api/src/utils/mailer.ts`). Sending is skipped silently when SMTP is unset, and a
mail failure never blocks the visitor's submission.

SMTP settings (`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`,
`SMTP_FROM`) and the recipient list `ENQUIRY_NOTIFY_EMAIL` live in `apps/api/.env`.

```bash
cd apps/api && npm run smtp:test   # sends a sample enquiry email
```

Missing env vars for these must also be added in the Vercel project before the
deployed API can send mail.

## Local development

```bash
npm install

# API  (http://localhost:4000)
cd apps/api && cp .env.example .env && npm run dev

# Web  (http://localhost:3000)
cd apps/web && cp .env.example .env.local && npm run dev
```

Requires Node ≥ 20 and a MongoDB instance (`MONGODB_URI`).

## Admin panel

Available at `/admin` — log in with the seeded `ADMIN_EMAIL` / `ADMIN_PASSWORD`. Manages pages, menus, media, enquiries, redirects, and site settings.
