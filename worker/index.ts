/**
 * Cloudflare Worker: serves the static site (./out via the ASSETS binding)
 * and the booking API under /api/bookings/*.
 *
 *   GET  /api/bookings/available?from=YYYY-MM-DD&to=YYYY-MM-DD
 *   POST /api/bookings                      { date, startTime, name, email, telefon, firma?, anliegen?, website? }
 *   GET  /api/bookings/cancel?id=…&sig=…    confirmation page (no side effect — mail scanners open links)
 *   POST /api/bookings/cancel               form: id, sig → cancels the booking
 *   POST /api/inquiries                     project request (budget, scope …) without a meeting
 *
 * Page loads: records where visitors come from (worker/visits.ts, no cookies).
 *
 * Scheduled: deletes bookings 90 days after the meeting, project requests
 * 90 days after receipt and visit counts after about 13 months (data minimisation).
 */
import { EmailMessage } from "cloudflare:email";
import { BOOKING_CONFIG } from "../src/lib/booking/config";
import { computeSlots, isBookable, isValidDate, addDays, wallClock } from "../src/lib/booking/slots";
import { buildIcs, zonedToUtc } from "../src/lib/booking/ics";
import { buildMime } from "./email";
import { VISIT_RETENTION_DAYS, visitFromRequest, type Visit } from "./visits";
import {
  INQUIRY_BUDGETS,
  INQUIRY_LIMITS,
  INQUIRY_LOCATIONS,
  INQUIRY_MODELS,
  INQUIRY_STARTS,
  INQUIRY_TOPICS,
  isKey,
  type InquiryError,
} from "../src/lib/inquiry";

export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  /** Cloudflare Email Routing binding — optional until Email Routing is set up. */
  NOTIFY?: SendEmail;
  NOTIFY_FROM?: string;
  NOTIFY_TO?: string;
  /** HMAC secret for cancel links: `wrangler secret put CANCEL_SECRET` */
  CANCEL_SECRET?: string;
  SITE_URL?: string;
  /** Override for tests; default MAX_BOOKINGS_PER_IP_PER_HOUR */
  RATE_LIMIT_PER_HOUR?: string;
}

const MAX_RANGE_DAYS = 31;
const MAX_BOOKINGS_PER_IP_PER_HOUR = 3;
const RETENTION_DAYS = 90;
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;

// ─── helpers ────────────────────────────────────────────────────────────────

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

function html(body: string, status = 200): Response {
  const page = `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Termin — NanaChimi Digital</title><style>body{font-family:system-ui,sans-serif;max-width:32rem;margin:4rem auto;padding:0 1.5rem;color:#111318}button{background:#FFC62C;border:0;border-radius:.75rem;padding:.75rem 1.5rem;font-weight:700;cursor:pointer}a{color:#111318}</style></head><body>${body}</body></html>`;
  return new Response(page, {
    status,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function clean(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

async function hmacHex(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function bookedSet(db: D1Database, from: string, to: string): Promise<Set<string>> {
  const { results } = await db
    .prepare("SELECT date, start_time FROM bookings WHERE status = 'confirmed' AND date BETWEEN ?1 AND ?2")
    .bind(from, to)
    .all<{ date: string; start_time: string }>();
  return new Set(results.map((r) => `${r.date} ${r.start_time}`));
}

function formatGermanDate(date: string): string {
  return new Intl.DateTimeFormat("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

// ─── handlers ───────────────────────────────────────────────────────────────

async function handleAvailable(url: URL, env: Env): Promise<Response> {
  const from = url.searchParams.get("from") ?? "";
  const to = url.searchParams.get("to") ?? "";
  if (!isValidDate(from) || !isValidDate(to) || from > to || addDays(from, MAX_RANGE_DAYS) < to) {
    return json({ error: "Ungültiger Zeitraum." }, 400);
  }
  const slots = computeSlots(from, to, await bookedSet(env.DB, from, to), new Date(), BOOKING_CONFIG);
  return json({ slots });
}

async function handleBook(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  if (!(request.headers.get("content-type") ?? "").includes("application/json")) {
    return json({ error: "Ungültige Anfrage." }, 415);
  }
  const raw = await request.text();
  if (raw.length > 5_000) return json({ error: "Anfrage zu groß." }, 413);

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: "Ungültige Anfrage." }, 400);
  }

  // Honeypot: real users never fill this hidden field. Pretend success.
  if (clean(body.website, 200)) return json({ success: true });

  const date = clean(body.date, 10);
  const startTime = clean(body.startTime, 5);
  const name = clean(body.name, 100);
  const email = clean(body.email, 254).toLowerCase();
  const telefon = clean(body.telefon, 40);
  const firma = clean(body.firma, 120);
  const anliegen = clean(body.anliegen, 1_000);

  if (name.length < 2) return json({ error: "Bitte geben Sie Ihren Namen an." }, 400);
  if (!EMAIL_RE.test(email)) return json({ error: "Bitte geben Sie eine gültige E-Mail-Adresse an." }, 400);
  if (telefon.replace(/\D/g, "").length < 6) return json({ error: "Bitte geben Sie eine gültige Telefonnummer an." }, 400);

  const now = new Date();
  const slot = isBookable(date, startTime, await bookedSet(env.DB, date, date), now, BOOKING_CONFIG);
  if (!slot) return json({ error: "Dieser Termin ist leider nicht mehr verfügbar." }, 409);

  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  const ipHash = (await hmacHex(env.CANCEL_SECRET ?? "ncd", `ip:${ip}`)).slice(0, 32);
  const since = new Date(now.getTime() - 3_600_000).toISOString();
  const recent = await env.DB
    .prepare("SELECT COUNT(*) AS n FROM bookings WHERE ip_hash = ?1 AND created_at > ?2")
    .bind(ipHash, since)
    .first<{ n: number }>();
  const limit = Number(env.RATE_LIMIT_PER_HOUR) || MAX_BOOKINGS_PER_IP_PER_HOUR;
  if ((recent?.n ?? 0) >= limit) {
    return json({ error: "Zu viele Anfragen. Bitte versuchen Sie es später erneut." }, 429);
  }

  const id = crypto.randomUUID();
  try {
    await env.DB
      .prepare(
        `INSERT INTO bookings (id, created_at, date, start_time, end_time, status, name, email, telefon, firma, anliegen, ip_hash)
         VALUES (?1, ?2, ?3, ?4, ?5, 'confirmed', ?6, ?7, ?8, ?9, ?10, ?11)`,
      )
      .bind(id, now.toISOString(), slot.date, slot.startTime, slot.endTime, name, email, telefon, firma || null, anliegen || null, ipHash)
      .run();
  } catch (err) {
    if (String(err).includes("UNIQUE")) {
      return json({ error: "Dieser Termin ist leider nicht mehr verfügbar." }, 409);
    }
    throw err;
  }

  ctx.waitUntil(
    notifyOwner(env, { id, ...slot, name, email, telefon, firma, anliegen }).catch((err) =>
      console.error("[booking] notification failed", id, String(err)),
    ),
  );

  return json({ success: true, booking: slot });
}

interface BookingInfo {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  name: string;
  email: string;
  telefon: string;
  firma: string;
  anliegen: string;
}

async function notifyOwner(env: Env, b: BookingInfo): Promise<void> {
  if (!env.NOTIFY || !env.NOTIFY_FROM || !env.NOTIFY_TO) {
    console.warn("[booking] email binding not configured — booking stored only", b.id);
    return;
  }
  const site = env.SITE_URL ?? "https://nanachimi.digital";
  const sig = env.CANCEL_SECRET ? await hmacHex(env.CANCEL_SECRET, `cancel:${b.id}`) : "";
  const cancelUrl = sig ? `${site}/api/bookings/cancel?id=${b.id}&sig=${sig}` : "";

  const tz = BOOKING_CONFIG.timeZone;
  const meetingUrl = BOOKING_CONFIG.meetingUrl;
  const ics = buildIcs({
    uid: `${b.id}@nanachimi.digital`,
    start: zonedToUtc(b.date, b.startTime, tz),
    end: zonedToUtc(b.date, b.endTime, tz),
    title: `Erstgespräch: ${b.name}${b.firma ? ` (${b.firma})` : ""}`,
    description: [
      `Name: ${b.name}`,
      b.firma ? `Firma: ${b.firma}` : "",
      `E-Mail: ${b.email}`,
      `Telefon: ${b.telefon}`,
      b.anliegen ? `Anliegen: ${b.anliegen}` : "",
      meetingUrl ? `Meeting: ${meetingUrl}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
    location: meetingUrl || undefined,
    url: meetingUrl || undefined,
  });

  const text = [
    "Neuer Termin gebucht.",
    "",
    `Wann:    ${formatGermanDate(b.date)}, ${b.startTime}–${b.endTime} Uhr`,
    `Name:    ${b.name}`,
    b.firma ? `Firma:   ${b.firma}` : "",
    `E-Mail:  ${b.email}`,
    `Telefon: ${b.telefon}`,
    b.anliegen ? `\nAnliegen:\n${b.anliegen}` : "",
    "",
    meetingUrl ? `Meeting-Link: ${meetingUrl}` : "Meeting-Link: bitte dem Kunden persönlich senden.",
    cancelUrl ? `Termin absagen und Slot freigeben:\n${cancelUrl}` : "",
  ]
    .filter((l) => l !== "")
    .join("\n");

  const raw = buildMime({
    from: { name: "NanaChimi Termine", email: env.NOTIFY_FROM },
    to: env.NOTIFY_TO,
    replyTo: b.email,
    subject: `Neuer Termin: ${b.name} — ${b.date} ${b.startTime}`,
    text,
    ics: { filename: "termin.ics", content: ics },
    messageIdDomain: "nanachimi.digital",
  });

  await env.NOTIFY.send(new EmailMessage(env.NOTIFY_FROM, env.NOTIFY_TO, raw));
}

async function verifyCancel(env: Env, id: string, sig: string): Promise<boolean> {
  if (!env.CANCEL_SECRET || !/^[0-9a-f-]{36}$/.test(id) || !/^[0-9a-f]{64}$/.test(sig)) return false;
  return timingSafeEqual(await hmacHex(env.CANCEL_SECRET, `cancel:${id}`), sig);
}

async function handleCancel(request: Request, url: URL, env: Env): Promise<Response> {
  const isPost = request.method === "POST";
  const params = isPost ? new URLSearchParams(await request.text()) : url.searchParams;
  const id = params.get("id") ?? "";
  const sig = params.get("sig") ?? "";

  if (!(await verifyCancel(env, id, sig))) {
    return html("<h1>Link ungültig</h1><p>Dieser Absage-Link ist ungültig oder abgelaufen.</p>", 400);
  }

  const booking = await env.DB
    .prepare("SELECT date, start_time, name, status FROM bookings WHERE id = ?1")
    .bind(id)
    .first<{ date: string; start_time: string; name: string; status: string }>();
  if (!booking) return html("<h1>Nicht gefunden</h1><p>Dieser Termin existiert nicht mehr.</p>", 404);

  const when = `${formatGermanDate(booking.date)}, ${booking.start_time} Uhr`;
  if (booking.status === "cancelled") {
    return html(`<h1>Bereits abgesagt</h1><p>Der Termin mit ${esc(booking.name)} am ${esc(when)} ist bereits abgesagt.</p>`);
  }

  if (!isPost) {
    return html(
      `<h1>Termin absagen?</h1><p>${esc(booking.name)} — ${esc(when)}</p>
       <form method="post" action="/api/bookings/cancel">
         <input type="hidden" name="id" value="${esc(id)}"><input type="hidden" name="sig" value="${esc(sig)}">
         <button type="submit">Ja, Termin absagen und Slot freigeben</button>
       </form>`,
    );
  }

  await env.DB.prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ?1").bind(id).run();
  return html(
    `<h1>Termin abgesagt</h1><p>Der Slot am ${esc(when)} ist wieder buchbar. Bitte informieren Sie ${esc(booking.name)} persönlich.</p>`,
  );
}


// ─── project requests ───────────────────────────────────────────────────────

function inquiryError(code: InquiryError, status: number): Response {
  return json({ error: code }, status);
}

async function ipHashOf(request: Request, env: Env): Promise<string> {
  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  return (await hmacHex(env.CANCEL_SECRET ?? "ncd", `ip:${ip}`)).slice(0, 32);
}

async function handleInquiry(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  if (!(request.headers.get("content-type") ?? "").includes("application/json")) {
    return inquiryError("invalid", 415);
  }
  const raw = await request.text();
  if (raw.length > 12_000) return inquiryError("invalid", 413);

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return inquiryError("invalid", 400);
  }

  // Bots: hidden honeypot field filled, or submitted faster than a person can type.
  const elapsed = Number(body.elapsedMs);
  if (clean(body.website, 200) || !Number.isFinite(elapsed) || elapsed < INQUIRY_LIMITS.minFillMs) {
    return json({ success: true });
  }

  const L = INQUIRY_LIMITS;
  const locale = body.locale === "fr" || body.locale === "en" ? body.locale : "de";
  const name = clean(body.name, L.name);
  const email = clean(body.email, L.email).toLowerCase();
  const company = clean(body.company, L.company);
  const phone = clean(body.phone, L.phone);
  const description = clean(body.description, L.descriptionMax);
  const topics = Array.isArray(body.topics)
    ? [...new Set(body.topics.filter((t): t is keyof typeof INQUIRY_TOPICS => isKey(INQUIRY_TOPICS, t)))]
    : [];
  const budget = body.budget;
  const start = isKey(INQUIRY_STARTS, body.start) ? body.start : null;
  const model = isKey(INQUIRY_MODELS, body.model) ? body.model : null;
  const location = isKey(INQUIRY_LOCATIONS, body.location) ? body.location : null;

  if (name.length < 2) return inquiryError("name", 400);
  if (!EMAIL_RE.test(email)) return inquiryError("email", 400);
  if (description.length < L.descriptionMin) return inquiryError("description", 400);
  if (!isKey(INQUIRY_BUDGETS, budget)) return inquiryError("budget", 400);

  const now = new Date();
  const ipHash = await ipHashOf(request, env);
  const since = new Date(now.getTime() - 3_600_000).toISOString();
  const recent = await env.DB
    .prepare("SELECT COUNT(*) AS n FROM inquiries WHERE ip_hash = ?1 AND created_at > ?2")
    .bind(ipHash, since)
    .first<{ n: number }>();
  const limit = Number(env.RATE_LIMIT_PER_HOUR) || MAX_BOOKINGS_PER_IP_PER_HOUR;
  if ((recent?.n ?? 0) >= limit) return inquiryError("rate_limited", 429);

  const id = crypto.randomUUID();
  await env.DB
    .prepare(
      `INSERT INTO inquiries (id, created_at, locale, name, email, company, phone, topics, budget, start_window, model, location, description, ip_hash)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14)`,
    )
    .bind(
      id,
      now.toISOString(),
      locale,
      name,
      email,
      company || null,
      phone || null,
      topics.join(",") || null,
      budget,
      start,
      model,
      location,
      description,
      ipHash,
    )
    .run();

  const text = [
    "Neue Projektanfrage über nanachimi.digital.",
    "",
    `Name:        ${name}`,
    company ? `Firma:       ${company}` : "",
    `E-Mail:      ${email}`,
    phone ? `Telefon:     ${phone}` : "",
    `Sprache:     ${locale}`,
    "",
    `Budget:      ${INQUIRY_BUDGETS[budget].de}`,
    start ? `Start:       ${INQUIRY_STARTS[start].de}` : "",
    model ? `Modell:      ${INQUIRY_MODELS[model].de}` : "",
    location ? `Einsatzort:  ${INQUIRY_LOCATIONS[location].de}` : "",
    topics.length ? `Themen:      ${topics.map((t) => INQUIRY_TOPICS[t].de).join(", ")}` : "",
    "",
    "Vorhaben:",
    description,
    "",
    `ID: ${id}`,
  ]
    .filter((l, i, all) => l !== "" || (all[i - 1] ?? "") !== "")
    .join("\n");

  ctx.waitUntil(
    sendOwnerMail(env, {
      replyTo: email,
      subject: `Projektanfrage: ${name}${company ? ` (${company})` : ""} — ${INQUIRY_BUDGETS[budget].de}`,
      text,
      sender: "NanaChimi Projektanfragen",
    }).catch((err) => console.error("[inquiry] notification failed", id, String(err))),
  );

  return json({ success: true });
}

async function sendOwnerMail(
  env: Env,
  m: { replyTo: string; subject: string; text: string; sender: string },
): Promise<void> {
  if (!env.NOTIFY || !env.NOTIFY_FROM || !env.NOTIFY_TO) {
    console.warn("[mail] email binding not configured — stored in D1 only:", m.subject);
    return;
  }
  const raw = buildMime({
    from: { name: m.sender, email: env.NOTIFY_FROM },
    to: env.NOTIFY_TO,
    replyTo: m.replyTo,
    subject: m.subject,
    text: m.text,
    messageIdDomain: "nanachimi.digital",
  });
  await env.NOTIFY.send(new EmailMessage(env.NOTIFY_FROM, env.NOTIFY_TO, raw));
}

// ─── visitor sources ───────────────────────────────────────────────────────

async function recordVisit(env: Env, v: Visit): Promise<void> {
  try {
    await env.DB.prepare(
      "INSERT INTO visits (day, path, source, utm_source, utm_medium, utm_campaign, country, device) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)",
    )
      .bind(v.day, v.path, v.source, v.utmSource, v.utmMedium, v.utmCampaign, v.country, v.device)
      .run();
  } catch (err) {
    // Never let measurement break the site.
    console.error("[visits] insert failed", String(err));
  }
}

// ─── entry ──────────────────────────────────────────────────────────────────

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "");

    try {
      if (path === "/api/bookings/available" && request.method === "GET") return await handleAvailable(url, env);
      if (path === "/api/bookings" && request.method === "POST") return await handleBook(request, env, ctx);
      if (path === "/api/bookings/cancel" && (request.method === "GET" || request.method === "POST")) {
        return await handleCancel(request, url, env);
      }
      if (path === "/api/inquiries" && request.method === "POST") return await handleInquiry(request, env, ctx);
      if (path.startsWith("/api/")) return json({ error: "Nicht gefunden." }, 404);
    } catch (err) {
      console.error("[api] unhandled", path, String(err));
      return json({ error: "Interner Fehler. Bitte versuchen Sie es später erneut." }, 500);
    }

    const res = await env.ASSETS.fetch(request);
    const visit = res.status === 200 ? visitFromRequest(request) : null;
    if (visit) ctx.waitUntil(recordVisit(env, visit));
    return res;
  },

  async scheduled(_event: ScheduledController, env: Env): Promise<void> {
    const cutoff = addDays(wallClock(new Date(), BOOKING_CONFIG.timeZone).date, -RETENTION_DAYS);
    const res = await env.DB.prepare("DELETE FROM bookings WHERE date < ?1").bind(cutoff).run();
    console.log("[retention] deleted", res.meta.changes, "bookings before", cutoff);
    const inquiryCutoff = new Date(Date.now() - RETENTION_DAYS * 86_400_000).toISOString();
    const inq = await env.DB.prepare("DELETE FROM inquiries WHERE created_at < ?1").bind(inquiryCutoff).run();
    console.log("[retention] deleted", inq.meta.changes, "project requests before", inquiryCutoff);
    const visitCutoff = new Date(Date.now() - VISIT_RETENTION_DAYS * 86_400_000).toISOString().slice(0, 10);
    const vis = await env.DB.prepare("DELETE FROM visits WHERE day < ?1").bind(visitCutoff).run();
    console.log("[retention] deleted", vis.meta.changes, "visit rows before", visitCutoff);
  },
} satisfies ExportedHandler<Env>;
