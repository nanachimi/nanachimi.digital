import Link from "next/link";
import { LogoIcon } from "@/components/layout/LogoIcon";
import { SITE_CONFIG } from "@/lib/constants";
import { LOCALE_LABEL, PATHS, UI, type Locale } from "@/lib/i18n";

const LEGAL: Record<Exclude<Locale, "de">, { imprint: string; privacy: string; german: string }> = {
  fr: { imprint: "Mentions légales (DE)", privacy: "Protection des données (DE)", german: "Site principal en allemand" },
  en: { imprint: "Legal notice (DE)", privacy: "Privacy policy (DE)", german: "Main site in German" },
};

/** Header of the French and English pages (FDE page and articles). */
export function IntlHeader({ locale }: { locale: Exclude<Locale, "de"> }) {
  const ui = UI[locale];
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4 md:px-6">
        <Link href={PATHS.fde[locale]} className="flex items-center gap-2">
          <LogoIcon className="h-8 w-8" />
          <span className="text-lg font-semibold tracking-tight text-foreground">
            nanachimi<span className="font-bold text-[#FFC62C]">.digital</span>
          </span>
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium sm:gap-6">
          <Link href={PATHS.fde[locale]} className="hidden text-muted-foreground hover:text-foreground sm:inline">
            {ui.fde}
          </Link>
          <Link href={PATHS.articles[locale]} className="text-muted-foreground hover:text-foreground">
            {ui.articles}
          </Link>
          <Link href="/de/" hrefLang="de" lang="de" className="rounded-full border px-3 py-1 text-xs hover:border-[#FFC62C]">
            DE
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function IntlFooter({ locale }: { locale: Exclude<Locale, "de"> }) {
  const ui = UI[locale];
  const legal = LEGAL[locale];
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto flex flex-col gap-6 px-4 py-10 text-sm text-muted-foreground md:flex-row md:items-start md:justify-between md:px-6">
        <div className="space-y-2">
          <p className="font-semibold text-foreground">{SITE_CONFIG.name}</p>
          <p>
            {SITE_CONFIG.founder} · {ui.fde}
          </p>
          <p>{SITE_CONFIG.location}</p>
        </div>
        <ul className="space-y-2">
          <li>
            <Link href={PATHS.fde[locale]} className="hover:text-foreground">{ui.fde}</Link>
          </li>
          <li>
            <Link href={PATHS.articles[locale]} className="hover:text-foreground">{ui.articles}</Link>
          </li>
          <li>
            <Link href={locale === "fr" ? PATHS.fde.en : PATHS.fde.fr} hrefLang={locale === "fr" ? "en" : "fr"} className="hover:text-foreground">
              {locale === "fr" ? LOCALE_LABEL.en : LOCALE_LABEL.fr}
            </Link>
          </li>
          <li>
            <Link href="/de/" hrefLang="de" className="hover:text-foreground">{legal.german}</Link>
          </li>
        </ul>
        <ul className="space-y-2">
          <li>
            <Link href="/de/impressum/" hrefLang="de" className="hover:text-foreground">{legal.imprint}</Link>
          </li>
          <li>
            <Link href="/de/datenschutz/" hrefLang="de" className="hover:text-foreground">{legal.privacy}</Link>
          </li>
        </ul>
      </div>
      <p className="border-t py-6 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} {SITE_CONFIG.name}
      </p>
    </footer>
  );
}
