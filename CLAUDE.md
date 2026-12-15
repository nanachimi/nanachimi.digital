# Project: nanachimi.digital

## Founder
- Ex-Accenture Consultant
- Ex-SAP Engineer
- ISTQB Automation Test Engineer certified
- Certified Kubernetes Application Developer (CKAD)
- Professional experience since 2015 (distributed web systems); shown as YEARS_OF_EXPERIENCE

## Positioning
About 80 % of clients are larger companies giving freelance contracts; Kleingewerbe is the smaller part.
1. Freelance **Forward Deployed Engineer (FDE)**: AI consulting, development and integration inside the
   client team, from use case to production. Freelance missions only (no job search).
   Merged into the services page /de/leistungen/ (2026-12-11; /de/forward-deployed-engineer/ → 301).
   English/French: /en|/fr/forward-deployed-engineer/ (hreflang cluster with /de/leistungen/).
   Keywords to keep prominent: Beratung, FDE, Integration, AI, Entwicklung, LLM, qualifizierte
   Signatur (SigG → today eIDAS + VDG), digitales Postfach, DSGVO, AI Act. Legal topics are
   offered as technical implementation, never as legal advice.
   The six "Was ich als FDE übernehme" steps each link to an article (see `scope.items[].article`).
2. KI-Automatisierung für Kleingewerbe, on site from Frankfurt to Freiburg (home page, Region, section
   #kleingewerbe on /de/leistungen/ and /de/leistungen/<slug>/ detail pages).

## Target Clients
- Kleingewerbe, Handwerksbetriebe, Praxen, Büros, Dienstleister, Gastronomie/Hotellerie
- Region (widened 2026-12-12): on site from Frankfurt to Freiburg — Frankfurt am Main, Mannheim, Stuttgart, Karlsruhe,
  Ettlingen, Rastatt, Baden-Baden, Kehl, Freiburg im Breisgau (`REGION_CITIES`/`REGION_LABEL` in constants.ts,
  city texts in src/data/region.ts — keep them specific to avoid doorway pages); remote everywhere
- Want to optimize everyday processes with AI; non-technical, time-poor, careful with money

## Offers
**No prices anywhere on the site** (decided 2026-12-11). No "24/7" support promise either (a freelancer cannot keep it). An e2e test guards both.
Visitors state their budget in the project request form instead.
1. FDE engagement / AI consulting / development / integration — project or days per week
2. Kostenloses Erstgespräch (30 min call; formerly "KI-Check", renamed 2026-12-12) for Kleingewerbe → honest assessment + next steps
3. KI-Automatisierung, KI-Assistent, Betrieb & Betreuung for Kleingewerbe — clear quote after the check

## Conversion
- Primary CTA: WhatsApp (`wa.me` link with pre-filled message) — `src/lib/constants.ts`
- Secondary CTA: book the free Erstgespräch at `/kontakt#termin` (internal booking, no third-party tools)
- Project request without a meeting (`#projekt` on /de/leistungen/, /de/kontakt/ and the en/fr FDE pages):
  topics, description, budget range, start, model, location → `POST /api/inquiries` → D1 `inquiries`,
  e-mail to the owner, deleted after 90 days. Options in `src/lib/inquiry.ts`. `npm run anfragen` lists them.
- Visitor sources (2026-12-15): first-party, server-side, no cookies/script. The Worker records each landing
  page load (`worker/visits.ts` → D1 `visits`: day, path, referrer host, utm_*, country, device; no IP), deleted
  after ~13 months. `npm run besucher` (sources, 30 days) and `npm run besucher:seiten`. For partner links use
  `?utm_source=<site>&utm_medium=referral&utm_campaign=<name>`. No Google Analytics or other third-party tracker.

## Tech Stack
- Next.js (static export), TypeScript, Tailwind CSS, shadcn/ui
- Cloudflare Worker (`worker/`) for the booking API, Cloudflare D1 (SQLite) for bookings
- Booking notifications via Cloudflare Email Routing (`send_email` binding)

## Articles (SEO / AI discoverability)
- Markdown in `content/articles/<id>/<de|fr|en>.md`, guide in `content/articles/README.md`
- Rendered at build time (`src/lib/articles.ts`); invalid front matter fails the build
- Generated automatically: sitemap with hreflang, RSS per language, `/llms.txt`, BlogPosting JSON-LD
- Categories: technologie, digitalisierung, bildung, unternehmertum

## Deployment
- Cloudflare Workers (free plan) — static assets + Worker, configured in `wrangler.jsonc`
- GitHub Actions: lint → types → unit → build → e2e → D1 migrations → deploy → smoke test (auto-rollback)
- Budget: max. 5 €/month total hosting cost
- Every change goes through the git repo (rule, 2026-12-13): commit, push, PR to `master`; the pipeline deploys.
  No manual `npm run deploy` / `wrangler deploy`.

## Architecture Rules
- Keep the site static; only booking needs server code
- Do not add third-party SaaS (Cal.com, Brevo, etc.) for features we can build simply ourselves
- Personal data: minimal, EU storage location, deleted 90 days after the meeting
- Keep V1 simple and production-ready; avoid overengineering
- Previous full platform (AI onboarding, backoffice, affiliates, Stripe, Hetzner) is archived at tag `v1-platform-final`

## UX Rules
- Fast, minimal friction, clear value proposition, direct conversion
- Plain language: problems and outcomes, not technology

## Charts & Illustrations (rule, 2026-12-12)
- Every chart or figure shows real, sourced data: peer-reviewed studies or official statistics
  (e.g. Destatis, Eurostat). Never invent, round up or "estimate" numbers for a visual.
- Each figure links to its publication (DOI/arXiv/official page). Use the published version's numbers
  and keep the exact wording of what was measured (e.g. "schneller erledigt", "mehr gelöste Anfragen pro Stunde").
- Show the limits next to the gains (e.g. the −19 pp caveat) and the note "Studienergebnisse, keine Garantie".
- Tie the conclusion to the founder's expertise: testing and human review, ISTQB certification and
  experience (`YEARS_OF_EXPERIENCE`, never hard-coded).
- Service pages are illustrated with what is delivered (e.g. the FDE pipeline), not with the founder photo;
  the photo belongs on Über mich and article bylines.
- Data lives in `src/data/` (example: `src/data/ai-roi.ts`); an e2e test checks that the sources are linked.

## Tone
- Premium, clear, credible, direct, modern
- No hype; honest about what AI can and cannot do

## Language
- Kleingewerbe offer, booking, legal pages and e-mails: German only (under /de)
- FDE page and articles: German, French and English (/de, /fr, /en), linked with hreflang;
  shared texts in `src/lib/i18n.ts`, FDE copy in `src/data/fde.ts`
- Years of experience are never hard-coded: use `YEARS_OF_EXPERIENCE` (build year − 2015)
- Use "Kleingewerbe" instead of "KMU"; prefer "Betrieb", "Abläufe", "Alltag"

## Non-goals
- No backoffice, no AI onboarding questionnaire, no payment flow on the website (for now)
- No servers to maintain, no unnecessary services

## Quality Standard
- No critical bug should reach deployment
- Tests must be integrated into CI/CD
- Booking logic (slots, time zones, double-booking), pages, CTAs and redirects are validated before release
- Launch-readiness test blocks deploy while owner placeholders (WhatsApp number, address) remain
