import { test, expect } from "@playwright/test";

test.describe("WhatsApp CTAs", () => {
  test("every WhatsApp CTA opens wa.me with a pre-filled German message", async ({ page }) => {
    for (const path of ["/de/", "/de/leistungen/ki-automatisierung/", "/de/kontakt/", "/de/ueber-mich/"]) {
      await page.goto(path);
      const ctas = page.locator("a[data-cta='whatsapp']");
      expect(await ctas.count(), path).toBeGreaterThan(0);
      const hrefs = await ctas.evaluateAll((els) => els.map((e) => (e as HTMLAnchorElement).href));
      for (const href of hrefs) {
        const url = new URL(href);
        expect(url.hostname).toBe("wa.me");
        expect(url.searchParams.get("text")).toMatch(/Hallo/);
      }
      await expect(ctas.first()).toHaveAttribute("target", "_blank");
    }
  });

  test("header 'Projekt starten' is a WhatsApp link", async ({ page }) => {
    await page.goto("/de/");
    await expect(page.locator("header a", { hasText: "Projekt starten" }).first()).toHaveAttribute(
      "href",
      /^https:\/\/wa\.me\//,
    );
  });
});

test.describe("Meeting booking", () => {
  test.describe.configure({ mode: "serial" });

  test("customer books an Erstgespräch and the slot disappears", async ({ page, request }) => {
    await page.goto("/de/kontakt/#termin");
    const booking = page.locator("#termin");

    // Pick the first available time on the pre-selected day
    const slot = booking.getByRole("button", { name: /^\d{2}:\d{2}$/ }).first();
    await expect(slot).toBeVisible();
    const time = (await slot.textContent())!.trim();
    await slot.click();
    await booking.getByRole("button", { name: /Weiter/ }).click();

    await booking.getByLabel("Name *").fill("E2E Kunde");
    await booking.getByLabel("E-Mail *").fill("e2e@example.com");
    await booking.getByLabel("Telefon *").fill("+49 721 123456");
    await booking.getByLabel(/Betrieb/).fill("E2E Betrieb, Ettlingen");
    await booking.getByLabel(/Welche Aufgabe/).fill("Angebote schreiben");
    await booking.getByRole("button", { name: "Weiter zur Bestätigung" }).click();

    const [res] = await Promise.all([
      page.waitForResponse((r) => r.url().includes("/api/bookings") && r.request().method() === "POST"),
      booking.getByRole("button", { name: "Termin verbindlich buchen" }).click(),
    ]);
    expect(res.status()).toBe(200);
    const booked = res.request().postDataJSON() as { date: string; startTime: string };
    expect(booked.startTime).toBe(time);

    await expect(booking.getByText("Termin gebucht!")).toBeVisible();

    // Calendar download works
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      booking.getByRole("button", { name: "Zum Kalender hinzufügen" }).click(),
    ]);
    expect(download.suggestedFilename()).toBe("erstgespraech-termin.ics");

    // The booked slot is no longer offered
    const avail = await request.get(`/api/bookings/available?from=${booked.date}&to=${booked.date}`);
    const { slots } = await avail.json();
    expect(slots.map((s: { startTime: string }) => s.startTime)).not.toContain(time);
  });

  test("contact step validates required fields", async ({ page }) => {
    await page.goto("/de/kontakt/#termin");
    const booking = page.locator("#termin");
    await booking.getByRole("button", { name: /^\d{2}:\d{2}$/ }).first().click();
    await booking.getByRole("button", { name: /Weiter/ }).click();
    await booking.getByRole("button", { name: "Weiter zur Bestätigung" }).click();
    await expect(booking.getByText("Bitte füllen Sie alle Pflichtfelder aus.")).toBeVisible();
  });

  test("API rejects double booking and invalid input", async ({ request }) => {
    const day = (offset: number) => new Date(Date.now() + offset * 864e5).toISOString().slice(0, 10);
    const avail = await request.get(`/api/bookings/available?from=${day(0)}&to=${day(13)}`);
    const { slots } = await avail.json();
    const s = slots[slots.length - 1];
    const body = { date: s.date, startTime: s.startTime, name: "API Test", email: "api@example.com", telefon: "0721123456" };

    expect((await request.post("/api/bookings", { data: body })).status()).toBe(200);
    expect((await request.post("/api/bookings", { data: body })).status()).toBe(409);
    expect((await request.post("/api/bookings", { data: { ...body, email: "kaputt" } })).status()).toBe(400);
    expect((await request.get("/api/bookings/available?from=2026-01-01&to=2026-12-31")).status()).toBe(400);
  });
});

test.describe("Project request", () => {
  test("visitor sends a project request with budget, without a meeting", async ({ page }) => {
    await page.goto("/de/leistungen/#projekt");
    const form = page.locator("#projekt form");
    await form.getByText("Integration", { exact: true }).click();
    await form.getByText("Qualifizierte Signatur", { exact: true }).click();
    await form.getByLabel("Ihr Vorhaben *").fill("Wir möchten eingehende Post mit KI klassifizieren und an SAP anbinden.");
    await form.getByLabel("Budget *").selectOption("15k-50k");
    await form.getByLabel(/Einsatzmodell/).selectOption("embedded");
    await form.getByLabel("Name *").fill("E2E Konzern");
    await form.getByLabel("E-Mail *").fill("e2e-anfrage@example.com");
    await form.getByLabel(/Unternehmen/).fill("Beispiel AG");
    // the API treats instant submissions as bots
    await page.waitForTimeout(3_100);

    const [res] = await Promise.all([
      page.waitForResponse((r) => r.url().includes("/api/inquiries")),
      form.getByRole("button", { name: "Projektanfrage senden" }).click(),
    ]);
    expect(res.status()).toBe(200);
    const sent = res.request().postDataJSON() as Record<string, unknown>;
    expect(sent).toMatchObject({ budget: "15k-50k", model: "embedded", topics: ["integration", "qes"], locale: "de" });
    await expect(page.getByText("Danke — Ihre Anfrage ist angekommen.")).toBeVisible();
  });

  test("form shows a validation error without a budget", async ({ page }) => {
    await page.goto("/en/forward-deployed-engineer/#projekt");
    const form = page.locator("#projekt form");
    await form.getByLabel("Your project *").fill("We need an LLM assistant integrated with our ticket system.");
    await form.getByLabel("Name *").fill("E2E");
    await form.getByLabel("Email *").fill("e2e@example.com");
    await form.getByRole("button", { name: "Send project request" }).click();
    await expect(form.getByRole("alert")).toHaveText("Please choose a budget range.");
  });

  test("API validates input and ignores bots", async ({ request }) => {
    const base = {
      locale: "de",
      name: "E2E",
      email: "e2e@example.com",
      description: "Ein ausreichend langer Projekttext für den Test.",
      budget: "open",
      elapsedMs: 10_000,
    };
    const post = (data: Record<string, unknown>) => request.post("/api/inquiries", { data });

    expect((await post(base)).status()).toBe(200);
    for (const [patch, code] of [
      [{ budget: "1-million" }, "budget"],
      [{ email: "kein-email" }, "email"],
      [{ description: "zu kurz" }, "description"],
      [{ name: "" }, "name"],
    ] as const) {
      const res = await post({ ...base, ...patch });
      expect(res.status(), code).toBe(400);
      expect(await res.json()).toEqual({ error: code });
    }
    // honeypot and too-fast submissions look successful but are dropped
    expect((await post({ ...base, website: "spam" })).status()).toBe(200);
    expect((await post({ ...base, elapsedMs: 200 })).status()).toBe(200);
  });
});
