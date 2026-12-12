import Link from "next/link";
import { Globe } from "lucide-react";
import { LOCALES, LOCALE_LABEL, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  current: Locale;
  /** Path of this page in each language that exists. */
  paths: Partial<Record<Locale, string>>;
  label?: string;
  className?: string;
  dark?: boolean;
}

/** Links to the other language versions of the current page (rendered only if there are any). */
export function LanguageSwitcher({ current, paths, label, className, dark }: LanguageSwitcherProps) {
  const others = LOCALES.filter((l) => l !== current && paths[l]);
  if (others.length === 0) return null;

  return (
    <nav
      aria-label={label ?? "Language"}
      className={cn("flex flex-wrap items-center gap-2 text-sm", className)}
    >
      <Globe className={cn("h-4 w-4", dark ? "text-[#FFC62C]" : "text-muted-foreground")} aria-hidden="true" />
      {label && <span className={dark ? "text-[#8B8F97]" : "text-muted-foreground"}>{label}</span>}
      {others.map((l) => (
        <Link
          key={l}
          href={paths[l]!}
          hrefLang={l}
          lang={l}
          className={cn(
            "rounded-full border px-3 py-1 font-medium transition-colors",
            dark
              ? "border-white/15 text-white/80 hover:border-[#FFC62C]/50 hover:text-white"
              : "hover:border-[#FFC62C] hover:text-foreground"
          )}
        >
          {LOCALE_LABEL[l]}
        </Link>
      ))}
    </nav>
  );
}
