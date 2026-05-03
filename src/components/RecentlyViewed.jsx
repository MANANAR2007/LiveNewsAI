import { formatRelativeTime } from '../utils/article.js';

export default function RecentlyViewed({ articles }) {
  return (
    <aside className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
      <h2 className="text-base font-bold text-white">Recently viewed</h2>
      {articles.length ? (
        <div className="mt-4 space-y-4">
          {articles.map((article) => (
            <a
              className="block rounded-lg border border-white/10 bg-zinc-950/60 p-3 transition hover:border-teal-300/40 hover:bg-zinc-900"
              href={article.url}
              key={article.id}
              rel="noreferrer"
              target="_blank"
            >
              <p className="line-clamp-2 text-sm font-semibold leading-5 text-zinc-100">
                {article.title}
              </p>
              <p className="mt-2 text-xs text-zinc-500">
                {article.source} / {formatRelativeTime(article.viewedAt)}
              </p>
            </a>
          ))}
        </div>
      ) : (
        <p className="mt-4 text-sm leading-6 text-zinc-500">
          Open an article and it will appear here for quick return.
        </p>
      )}
    </aside>
  );
}
