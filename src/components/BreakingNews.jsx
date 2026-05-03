import { formatRelativeTime, truncateText } from '../utils/article.js';

export default function BreakingNews({ articles, onOpenArticle }) {
  if (!articles.length) return null;

  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-base font-bold text-white">Breaking News</h2>
        <span className="rounded-full bg-rose-400/10 px-3 py-1 text-xs font-semibold text-rose-200">
          Latest
        </span>
      </div>
      <div className="grid gap-3 lg:grid-cols-3">
        {articles.map((article) => (
          <a
            className="group rounded-lg border border-white/10 bg-zinc-950/60 p-4 transition hover:border-teal-300/40 hover:bg-zinc-900"
            href={article.url}
            key={article.id}
            onClick={() => onOpenArticle(article)}
            rel="noreferrer"
            target="_blank"
          >
            <p className="text-xs font-semibold text-teal-200">
              {article.source} / {formatRelativeTime(article.publishedAt)}
            </p>
            <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-5 text-white group-hover:text-teal-100">
              {article.title}
            </h3>
            <p className="mt-2 line-clamp-2 text-xs leading-5 text-zinc-500">
              {truncateText(article.description, 120)}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
