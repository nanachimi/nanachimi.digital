// The App Router has one root layout (<html lang="de">). After `next build`,
// set the correct lang attribute on the French and English pages of the export.
import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "out");
let changed = 0;

function walk(dir, lang) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, lang);
    else if (entry.name.endsWith(".html")) {
      const html = fs.readFileSync(p, "utf8");
      const next = html.replace('<html lang="de"', `<html lang="${lang}"`);
      if (next !== html) {
        fs.writeFileSync(p, next);
        changed++;
      }
    }
  }
}

for (const lang of ["fr", "en"]) {
  const dir = path.join(OUT, lang);
  if (fs.existsSync(dir)) walk(dir, lang);
}
console.log(`set-html-lang: ${changed} page(s) updated`);
