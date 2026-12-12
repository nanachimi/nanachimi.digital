import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORY_LABEL, type Article } from "@/lib/articles";
import { UI, articlePath, formatDate } from "@/lib/i18n";

export function ArticleCard({ article }: { article: Article }) {
  const ui = UI[article.locale];
  return (
    <article className="group relative flex flex-col rounded-2xl border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
        <span className="rounded-full bg-[#FFC62C]/15 px-2.5 py-1 text-[#8a6a00]">
          {CATEGORY_LABEL[article.category][article.locale]}
        </span>
        <time dateTime={article.date} className="text-muted-foreground">
          {formatDate(article.locale, article.date)}
        </time>
        <span className="text-muted-foreground">· {ui.readingTime(article.readingMinutes)}</span>
      </div>
      <h3 className="mt-4 text-xl font-bold leading-snug">
        <Link href={articlePath(article.locale, article.slug)} className="after:absolute after:inset-0">
          {article.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{article.description}</p>
      <span className="mt-5 inline-flex items-center text-sm font-semibold text-[#393E46] group-hover:text-[#b8860b]">
        {ui.readMore}
        <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </article>
  );
}
