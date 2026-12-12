# nanachimi.digital

KI-Automatisierung für Kleingewerbe in Karlsruhe, Rastatt, Ettlingen, Baden-Baden und Kehl.

Static Next.js site served by a Cloudflare Worker, plus a small booking API on Cloudflare D1.
Runs on Cloudflare's **free plan** — no server, no database to maintain.

> The previous full platform (AI onboarding, backoffice, affiliates, Stripe, Hetzner deploy)
> is archived at tag `v1-platform-final` / branch `archive/v1-platform`.

## Architecture

```
Browser ──► Cloudflare Worker (worker/index.ts)
              ├─ /api/bookings/*  → D1 (bookings) + email notification (Email Routing)
              └─ everything else  → static assets from ./out (next build, output: "export")
```

| Path | Purpose |
|---|---|
| `src/app/(public)/` | Pages (all statically exported) |
| `src/data/` | Content: services, FAQ, region/cities, portfolio |
| `src/lib/constants.ts` | Site config: WhatsApp number, address, navigation |
| `src/lib/booking/` | Availability config, slot logic, `.ics` builder (shared by Worker + browser) |
| `worker/` | Worker entry, MIME builder, D1 migrations |
| `public/_headers`, `public/_redirects` | Security headers, 301s from old v1 URLs |

**Conversion paths:** every "Projekt starten" CTA opens WhatsApp (`wa.me`) with a pre-filled
message; `/kontakt#termin` books a free 30-min Erstgespräch.

## Develop

```bash
npm ci
npm run dev                      # Next.js dev server (pages only, no booking API)
cp .dev.vars.example .dev.vars
npm run db:migrate:local
npm run preview                  # build + wrangler dev on :8787 (full site incl. booking)
```

## Test

```bash
npm run lint && npm run typecheck
npm test                         # unit: slot logic, DST, .ics, MIME, launch readiness
npm run build && npm run test:e2e   # Playwright against wrangler dev + isolated local D1
```

`tests/launch-readiness.test.ts` fails while the WhatsApp number or Impressum street address
are placeholders — this intentionally blocks deployment.

## Change availability

Edit `src/lib/booking/config.ts` (weekly hours, duration, buffer, blocked dates, meeting link)
and push. Cancel a booking via the link in the notification email.

## Deploy (first time)

1. Cloudflare account (free) → add zone `nanachimi.digital` (move DNS to Cloudflare).
2. `npx wrangler login`
3. `npx wrangler d1 create nanachimi-bookings --location=weur` → paste `database_id` into `wrangler.jsonc`.
4. Email Routing for the zone → verify your notification address as a destination →
   set `NOTIFY_TO` in `wrangler.jsonc` and uncomment the `send_email` binding.
5. `npx wrangler secret put CANCEL_SECRET` (e.g. `openssl rand -hex 32`).
6. Set `whatsappNumber` and `address.street` in `src/lib/constants.ts`, `meetingUrl` in `src/lib/booking/config.ts`.
7. GitHub repo secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
8. Push to `master` → CI runs all tests → migrates D1 → deploys → smoke test (auto-rollback on failure).

**Current state:** live on https://nanachimi.digital (Worker custom domains for the apex and
`www`; DNS zone on Cloudflare; D1 `nanachimi-bookings` in WEUR; `CANCEL_SECRET` set).
The `*.workers.dev` URL is disabled (`workers_dev: false`).

Optional: enable Cloudflare Web Analytics (cookieless) for the zone.

## Data protection

Bookings store name, email, phone, optional company/request and a hashed IP. A daily cron
(`worker/index.ts › scheduled`) deletes bookings 90 days after the meeting.
