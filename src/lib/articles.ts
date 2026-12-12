import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked, type Tokens } from "marked";
import { LOCALES, type Locale } from "@/lib/i18n";

/**
 * Articles are Markdown files in content/articles/<id>/<locale>.md (see
 * content/articles/README.md). They are read at build time only: the site
 * stays a static export. An invalid file fails the build on purpose.
 */
const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

export const CATEGORIES = ["unternehmertum", "technologie", "digitalisierung", "bildung"] as const;
export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABEL: Record<Category, Record<Locale, string>> = {
  unternehmertum: { de: "Unternehmertum", fr: "Entrepreneuriat", en: "Entrepreneurship" },
  technologie: { de: "Technologie", fr: "Technologie", en: "Technology" },
  digitalisierung: { de: "Digitalisierung", fr: "Digitalisation", en: "Digital transformation" },
  bildung: { de: "Wissen & Lernen", fr: "Savoir & formation", en: "Learning" },
};

export interface Heading {
  id: string;
  text: string;
}

export interface Article {
  /** Folder name: shared by the translations of one article. */
  id: string;
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  updated?: string;
  category: Category;
  tags: string[];
  html: string;
  headings: Heading[];
  readingMinutes: number;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toIsoDate(value: unknown, field: string, file: string): string {
  const iso =
    value instanceof Date ? value.toISOString().slice(0, 10) : typeof value === "string" ? value : "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    throw new Error(`${file}: "${field}" must be a date like 2026-12-11`);
  }
  return iso;
}

function requireString(data: Record<string, unknown>, field: string, file: string): string {
  const value = data[field];
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${file}: "${field}" is required`);
  }
  return value.trim();
}

function render(markdown: string): { html: string; headings: Heading[] } {
  const headings: Heading[] = [];
  const used = new Set<string>();
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Heading) {
        const inner = this.parser.parseInline(token.tokens);
        // h1 is the page title: demote any # heading in the body to h2.
        const depth = Math.max(2, token.depth);
        let id = slugify(token.text) || "abschnitt";
        while (used.has(id)) id = `${id}-2`;
        used.add(id);
        if (depth === 2) headings.push({ id, text: token.text.replace(/[*_`]/g, "") });
        return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
      },
      link(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Link) {
        const inner = this.parser.parseInline(token.tokens);
        const external = /^https?:\/\//.test(token.href) && !token.href.startsWith("https://nanachimi.digital");
        const title = token.title ? ` title="${token.title}"` : "";
        const rel = external ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `<a href="${token.href}"${title}${rel}>${inner}</a>`;
      },
    },
  });
  const html = marked.parse(markdown, { async: false }) as string;
  return { html, headings };
}

function loadAll(): Article[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const articles: Article[] = [];

  for (const id of fs.readdirSync(ARTICLES_DIR)) {
    if (id.startsWith("_") || id.startsWith(".")) continue; // templates
    const dir = path.join(ARTICLES_DIR, id);
    if (!fs.statSync(dir).isDirectory()) continue;

    for (const locale of LOCALES) {
      const file = path.join(dir, `${locale}.md`);
      if (!fs.existsSync(file)) continue;
      const rel = path.relative(process.cwd(), file);
      const { data, content } = matter(fs.readFileSync(file, "utf8"));
      if (data.draft === true) continue;

      const slug = requireString(data, "slug", rel);
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
        throw new Error(`${rel}: "slug" may only contain a-z, 0-9 and hyphens`);
      }
      const category = requireString(data, "category", rel) as Category;
      if (!CATEGORIES.includes(category)) {
        throw new Error(`${rel}: "category" must be one of ${CATEGORIES.join(", ")}`);
      }
      const { html, headings } = render(content);
      const words = content.split(/\s+/).filter(Boolean).length;

      articles.push({
        id,
        locale,
        slug,
        title: requireString(data, "title", rel),
        description: requireString(data, "description", rel),
        date: toIsoDate(data.date, "date", rel),
        updated: data.updated ? toIsoDate(data.updated, "updated", rel) : undefined,
        category,
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        html,
        headings,
        readingMinutes: Math.max(1, Math.round(words / 220)),
      });
    }
  }

  for (const locale of LOCALES) {
    const slugs = articles.filter((a) => a.locale === locale).map((a) => a.slug);
    const dup = slugs.find((s, i) => slugs.indexOf(s) !== i);
    if (dup) throw new Error(`Duplicate article slug "${dup}" in ${locale}`);
  }

  return articles.sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
}

let cache: Article[] | null = null;
function all(): Article[] {
  if (!cache) cache = loadAll();
  return cache;
}

export function getArticles(locale: Locale): Article[] {
  return all().filter((a) => a.locale === locale);
}

export function getArticle(locale: Locale, slug: string): Article | undefined {
  return all().find((a) => a.locale === locale && a.slug === slug);
}

/** All language versions of one article, keyed by locale. */
export function getTranslations(id: string): Partial<Record<Locale, Article>> {
  const out: Partial<Record<Locale, Article>> = {};
  for (const a of all()) if (a.id === id) out[a.locale] = a;
  return out;
}
