import { test, expect } from "@playwright/test";

const PAGES = [
  { path: "/de/", h1: /Weniger Büroarbeit/ },
  { path: "/de/leistungen/", h1: /KI-Beratung, Entwicklung & Integration/ },
  { path: "/de/leistungen/erstgespraech/", h1: /Kostenloses Erstgespräch/ },
  { path: "/de/leistungen/ki-automatisierung/", h1: /KI-Automatisierung/ },
  { path: "/de/leistungen/ki-assistent/", h1: /KI-Assistent/ },
  { path: "/de/leistungen/betrieb-und-wartung/", h1: /Betrieb/ },
  { path: "/de/region/", h1: /Frankfurt bis Freiburg/ },
  { path: "/de/kontakt/", h1: /sprechen/ },
  { path: "/de/ueber-mich/", h1: /Achille Nana Chimi/ },
  { path: "/de/portfolio/", h1: /./ },
  { path: "/de/impressum/", h1: /Impressum/ },
  { path: "/de/datenschutz/", h1: /Datenschutz/ },
  { path: "/de/agb/", h1: /Geschäftsbedingungen/ },
  { path: "/de/artikel/", h1: /Artikel/ },
  { path: "/de/artikel/was-ist-ein-forward-deployed-engineer/", h1: /Forward Deployed Engineer/ },
];

/** French and English pages (FDE page and articles). */
const INTL_PAGES = [
  { path: "/en/forward-deployed-engineer/", h1: /Forward Deployed Engineer/, lang: "en" },
  { path: "/fr/forward-deployed-engineer/", h1: /Forward Deployed Engineer/, lang: "fr" },
  { path: "/en/articles/", h1: /Articles/, lang: "en" },
  { path: "/fr/articles/", h1: /Articles/, lang: "fr" },
  { path: "/en/articles/what-is-a-forward-deployed-engineer/", h1: /Forward Deployed Engineer/, lang: "en" },
  { path: "/fr/articles/qu-est-ce-qu-un-forward-deployed-engineer/", h1: /Forward Deployed Engineer/, lang: "fr" },
];

for (const { path, h1 } of PAGES) {
  test(`${path} renders without errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });

    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1").first()).toHaveText(h1);
    await expect(page).toHaveTitle(/.+/);
    expect(errors).toEqual([]);
  });
}

for (const { path, h1, lang } of INTL_PAGES) {
  test(`${path} renders in ${lang}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator("h1").first()).toHaveText(h1);
    expect(errors).toEqual([]);
  });
}

test("all internal links point into a language folder", async ({ page }) => {
  for (const { path } of [...PAGES, ...INTL_PAGES]) {
    await page.goto(path);
    const bad = await page
      .locator(
        "a[href^='/']:not([href^='/de/']):not([href='/de']):not([href^='/en/']):not([href^='/fr/']):not([href^='/api/'])"
      )
      .count();
    expect(bad, `internal link outside /de, /en, /fr on ${path}`).toBe(0);
  }
});

test("article translations are linked with hreflang", async ({ page }) => {
  await page.goto("/de/artikel/was-ist-ein-forward-deployed-engineer/");
  for (const [lang, href] of [
    ["de", "/de/artikel/was-ist-ein-forward-deployed-engineer/"],
    ["fr", "/fr/articles/qu-est-ce-qu-un-forward-deployed-engineer/"],
    ["en", "/en/articles/what-is-a-forward-deployed-engineer/"],
  ]) {
    await expect(page.locator(`link[rel=alternate][hreflang=${lang}]`)).toHaveAttribute(
      "href",
      `https://nanachimi.digital${href}`
    );
  }
  const jsonLd = await page
    .locator("script[type='application/ld+json']")
    .evaluateAll((els) => els.map((e) => e.textContent ?? "").join("\n"));
  expect(jsonLd).toContain('"@type":"BlogPosting"');
});

test("feeds, sitemap and llms.txt are published", async ({ request }) => {
  for (const feed of ["/de/artikel/feed.xml", "/fr/articles/feed.xml", "/en/articles/feed.xml"]) {
    const res = await request.get(feed);
    expect(res.status(), feed).toBe(200);
    expect(await res.text(), feed).toContain("<rss");
  }
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/en/forward-deployed-engineer/");
  expect(sitemap).toContain("/fr/articles/qu-est-ce-qu-un-forward-deployed-engineer/");
  const llms = await request.get("/llms.txt");
  expect(llms.status()).toBe(200);
  expect(await llms.text()).toContain("Forward Deployed Engineer");
});

test("/en and /fr lead to the FDE page", async ({ request }) => {
  for (const [from, to] of [
    ["/en/", "/en/forward-deployed-engineer/"],
    ["/fr/", "/fr/forward-deployed-engineer/"],
  ]) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(302);
    expect(new URL(res.headers()["location"], "http://x").pathname, from).toBe(to);
  }
});

test("services page carries the FDE offer and its keywords", async ({ page }) => {
  await page.goto("/de/leistungen/");
  await expect(page.locator("h1")).toContainText("Forward Deployed Engineer");
  for (const id of ["beratung", "fde", "entwicklung", "integration", "qes", "digitales-postfach", "dsgvo", "ai-act", "kleingewerbe", "projekt"]) {
    await expect(page.locator(`#${id}`), id).toHaveCount(1);
  }
  const body = await page.locator("main").innerText();
  for (const kw of ["Beratung", "Integration", "Entwicklung", "LLM", "SigG", "Digitales Postfach", "DSGVO", "AI Act"]) {
    expect(body, kw).toContain(kw);
  }
  // hreflang links the merged page to the English and French FDE pages
  await expect(page.locator('link[hreflang="en"]')).toHaveAttribute("href", /\/en\/forward-deployed-engineer\/$/);
  // the hero illustrates the services (not the founder photo)
  await expect(page.getByTestId("fde-services-visual")).toBeVisible();
  await expect(page.locator('section').first().locator('img[src*="founder"]')).toHaveCount(0);
  // every "Was ich als FDE übernehme" step and every area card links to an article
  await expect(page.getByRole("link", { name: /Artikel lesen/ })).toHaveCount(14);
});

test("no prices, no 24/7 promise and no old KI-Check wording on the site", async ({ page }) => {
  const PRICE = /\b(ab|from|à partir de)\s+\d[\d.,]*\s*€|\d[\d.,]*\s*€\s*(\/|pro|im)\s*Monat|\b\d{2,}[\d.,]*\s*€(?!\s*[–-])/i;
  for (const path of [
    "/de/",
    "/de/leistungen/",
    "/de/leistungen/erstgespraech/",
    "/de/leistungen/ki-automatisierung/",
    "/de/leistungen/ki-assistent/",
    "/de/leistungen/betrieb-und-wartung/",
    "/de/region/",
    "/de/ueber-mich/",
    "/en/forward-deployed-engineer/",
    "/fr/forward-deployed-engineer/",
  ]) {
    await page.goto(path);
    // budget ranges in the project request form are the visitor's choice, not prices
    const text = await page.locator("main").evaluate((m) => {
      const clone = m.cloneNode(true) as HTMLElement;
      clone.querySelectorAll("form").forEach((f) => f.remove());
      return clone.innerText;
    });
    expect(text, path).not.toMatch(PRICE);
    expect(text, path).not.toMatch(/24\s*\/\s*7/);
    expect(text, path).not.toMatch(/KI-Check/i);
  }
});

test("about page: profile illustration in the hero, photo and LinkedIn in the profile", async ({ page }) => {
  await page.goto("/de/ueber-mich/");
  const hero = page.locator("section").first();
  await expect(hero.getByTestId("profile-visual")).toBeVisible();
  await expect(hero.locator('img[src*="founder"]')).toHaveCount(0);
  await expect(page.locator('img[src*="founder"]')).toHaveCount(1);
  await expect(page.getByRole("link", { name: /LinkedIn-Profil/ })).toHaveAttribute("href", "https://www.linkedin.com/in/nanachimi/");
});

test("years of experience are counted from 2015", async ({ page }) => {
  await page.goto("/de/ueber-mich/");
  const years = new Date().getFullYear() - 2015;
  await expect(page.getByText(`${years}+ Jahre Erfahrung`).first()).toBeVisible();
});

test("region page covers every city from Frankfurt to Freiburg", async ({ page }) => {
  await page.goto("/de/region/");
  for (const city of ["Frankfurt am Main", "Mannheim", "Stuttgart", "Karlsruhe", "Ettlingen", "Rastatt", "Baden-Baden", "Kehl", "Freiburg im Breisgau"]) {
    await expect(page.getByRole("heading", { name: `KI-Beratung & Automatisierung in ${city}` })).toBeVisible();
  }
});

test("unknown page returns 404", async ({ page }) => {
  const res = await page.goto("/de/gibt-es-nicht/");
  expect(res?.status()).toBe(404);
});

test("root redirects to the German version", async ({ page, request }) => {
  const res = await request.get("/", { maxRedirects: 0 });
  expect(res.status()).toBe(302);
  expect(new URL(res.headers()["location"], "http://x").pathname).toBe("/de/");
  await page.goto("/");
  await expect(page).toHaveURL(/\/de\/$/);
  await expect(page.locator("h1").first()).toHaveText(/Weniger Büroarbeit/);
});

test("old URLs redirect permanently into /de", async ({ request }) => {
  for (const [from, to] of [
    ["/leistungen/48h-mvp", "/de/leistungen/ki-automatisierung/"],
    ["/onboarding", "/de/kontakt/"],
    ["/affiliates", "/de/"],
    ["/leistungen", "/de/leistungen/"],
    ["/leistungen/ki-check/", "/de/leistungen/erstgespraech/"],
    ["/de/leistungen/ki-check/", "/de/leistungen/erstgespraech/"],
    ["/kontakt/", "/de/kontakt/"],
    ["/impressum", "/de/impressum/"],
    ["/portfolio/cerebra", "/de/portfolio/cerebra/"],
    ["/de/forward-deployed-engineer/", "/de/leistungen/"],
    ["/de/forward-deployed-engineer", "/de/leistungen/"],
  ]) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(301);
    expect(new URL(res.headers()["location"], "http://x").pathname, from).toBe(to);
  }
});

test("portfolio images are not redirected", async ({ request }) => {
  const res = await request.get("/portfolio/cerebra-cover.png", { maxRedirects: 0 });
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/png");
});

test("security headers are set", async ({ request }) => {
  const res = await request.get("/");
  expect(res.headers()["x-frame-options"]).toBe("DENY");
  expect(res.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");
});

test("home ROI chart cites its studies", async ({ page }) => {
  await page.goto("/de/");
  const chart = page.getByTestId("ai-roi-chart");
  await expect(chart).toBeVisible();
  await expect(chart).not.toContainText("Ihr Alltag heute");
  for (const url of [
    "https://arxiv.org/abs/2302.06590",
    "https://doi.org/10.1126/science.adh2586",
    "https://papers.ssrn.com/abstract=4573321",
    "https://doi.org/10.1093/qje/qjae044",
  ]) {
    await expect(chart.locator(`a[href="${url}"]`).first()).toHaveAttribute("rel", /noopener/);
  }
});
