import { memo } from 'react';
import { useArticleAI } from '../hooks/useArticleAI.js';
import { formatRelativeTime, truncateText } from '../utils/article.js';
import BookmarkButton from './BookmarkButton.jsx';

const sentimentClasses = {
  Positive: 'border-emerald-300/30 bg-emerald-300/10 text-emerald-200',
  Neutral: 'border-sky-300/30 bg-sky-300/10 text-sky-200',
  Negative: 'border-rose-300/30 bg-rose-300/10 text-rose-200',
};

function AiButton({ children, loading, onClick }) {
  return (
    <button
      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-zinc-200 transition hover:border-teal-300/60 hover:bg-teal-300/10 hover:text-white disabled:cursor-wait disabled:opacity-70"
      disabled={loading}
      onClick={onClick}
      type="button"
    >
      {loading ? 'Working...' : children}
    </button>
  );
}

function NewsCard({
  article,
  isBookmarked,
  onOpenArticle,
  onToggleBookmark,
}) {
  const {
    summary,
    sentiment,
    headline,
    loading,
    error,
    summarize,
    analyze,
    rewriteHeadline,
  } = useArticleAI(article);

  const displayTitle = headline || article.title;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-zinc-900/76 shadow-glow transition duration-300 hover:-translate-y-1 hover:border-teal-300/40 hover:bg-zinc-900">
      <div className="relative h-48 overflow-hidden bg-zinc-800">
        <img
          alt=""
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
          src={article.imageUrl}
        />
        <div className="absolute left-3 top-3 rounded-full border border-black/20 bg-black/55 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          {article.source}
        </div>
        <div className="absolute bottom-3 left-3 rounded-full border border-white/10 bg-zinc-950/70 px-3 py-1 text-xs font-semibold text-zinc-200 backdrop-blur">
          {article.provider}
        </div>
        <div className="absolute right-3 top-3">
          <BookmarkButton active={isBookmarked} onToggle={onToggleBookmark} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
          <span>{formatRelativeTime(article.publishedAt)}</span>
          <span aria-hidden="true">/</span>
          {article.relatedSources?.length > 1 ? (
            <>
              <span>{article.relatedSources.length} sources</span>
              <span aria-hidden="true">/</span>
            </>
          ) : null}
          <span
            className={`rounded-full border px-2 py-1 ${
              sentimentClasses[sentiment] || sentimentClasses.Neutral
            }`}
          >
            {loading.sentiment ? 'Analyzing' : sentiment || 'Neutral'}
          </span>
        </div>

        <h2 className="text-balance text-xl font-bold leading-tight text-white">
          {displayTitle}
        </h2>

        <p className="mt-3 text-sm leading-6 text-zinc-400">
          {truncateText(article.description || 'No description available.', 220)}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <AiButton loading={loading.summary} onClick={summarize}>
            Summarize
          </AiButton>
          <AiButton loading={loading.sentiment} onClick={analyze}>
            Sentiment
          </AiButton>
          <AiButton loading={loading.headline} onClick={rewriteHeadline}>
            AI headline
          </AiButton>
        </div>

        {error ? (
          <p className="mt-4 rounded-lg border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-sm text-rose-100">
            {error}
          </p>
        ) : null}

        {summary ? (
          <div className="mt-4 rounded-lg border border-teal-300/20 bg-teal-300/10 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">
              Summary
            </p>
            <p className="mt-2 text-sm leading-6 text-zinc-100">{summary}</p>
          </div>
        ) : null}

        <div className="mt-auto pt-5">
          <a
            className="inline-flex w-full items-center justify-center rounded-full bg-teal-300 px-4 py-3 text-sm font-bold text-zinc-950 transition hover:bg-teal-200"
            href={article.url}
            onClick={() => onOpenArticle(article)}
            rel="noreferrer"
            target="_blank"
          >
            Read full article
          </a>
        </div>
      </div>
    </article>
  );
}

export default memo(NewsCard);
