/**
 * Guards public/_redirects: every rule must target a page under /de, /en or /fr,
 * and no rule may shadow a real static asset in public/.
 */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(__dirname, "..");
const rules = fs
  .readFileSync(path.join(root, "public/_redirects"), "utf8")
  .split("\n")
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith("#"))
  .map((l) => {
    const [from, to, status] = l.split(/\s+/);
    return { from, to, status: Number(status) };
  });

function listPublic(dir = path.join(root, "public"), base = ""): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? listPublic(path.join(dir, e.name), `${base}/${e.name}`) : [`${base}/${e.name}`],
  );
}

function matches(pattern: string, url: string): boolean {
  const re = new RegExp("^" + pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$");
  return re.test(url);
}

describe("_redirects", () => {
  it("only uses 301/302 and targets a language folder", () => {
    for (const r of rules) {
      expect([301, 302], r.from).toContain(r.status);
      expect(/^\/(de|en|fr)\//.test(r.to), r.from).toBe(true);
    }
  });

  it("targets pages that exist in the static export", () => {
    const out = path.join(root, "out");
    if (!fs.existsSync(out)) return; // unit tests may run before the build
    for (const r of rules) {
      const target = r.to.replace(/:splat$/, "");
      if (target !== r.to) continue;
      expect(fs.existsSync(path.join(out, target, "index.html")), `${r.from} → ${r.to}`).toBe(true);
    }
  });

  it("redirects the root to /de/ temporarily", () => {
    expect(rules.find((r) => r.from === "/")).toEqual({ from: "/", to: "/de/", status: 302 });
  });

  it("never shadows a static asset in public/", () => {
    for (const file of listPublic()) {
      if (file.startsWith("/_")) continue;
      const hit = rules.find((r) => matches(r.from, file));
      expect(hit, `${file} would be redirected by ${hit?.from}`).toBeUndefined();
    }
  });
});
