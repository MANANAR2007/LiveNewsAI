import { useCallback, useState } from 'react';
import { summarizeCluster } from '../services/aiService.js';
import { formatRelativeTime } from '../utils/article.js';

export default function TopStories({ clusters }) {
  const [summaries, setSummaries] = useState({});
  const [loading, setLoading] = useState({});
  const [errors, setErrors] = useState({});

  const summarize = useCallback(
    async (cluster) => {
      if (summaries[cluster.id]) return;

      setLoading((current) => ({ ...current, [cluster.id]: true }));
      setErrors((current) => ({ ...current, [cluster.id]: '' }));

      try {
        const summary = await summarizeCluster(cluster.articles);
        setSummaries((current) => ({ ...current, [cluster.id]: summary }));
      } catch (error) {
        setErrors((current) => ({
          ...current,
          [cluster.id]: error.message || 'Unable to summarize this story.',
        }));
      } finally {
        setLoading((current) => ({ ...current, [cluster.id]: false }));
      }
    },
    [summaries],
  );

  if (!clusters.length) return null;

  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-base font-bold text-white">Top Stories</h2>
        <span className="rounded-full bg-teal-300/10 px-3 py-1 text-xs font-semibold text-teal-200">
          Cross-source
        </span>
      </div>

      <div className="space-y-4">
        {clusters.map((cluster, index) => (
          <article
            className="rounded-lg border border-white/10 bg-zinc-950/60 p-4"
            key={cluster.id}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200">
                  #{index + 1} / {cluster.sources.length} sources /{' '}
                  {cluster.articles.length} reports
                </p>
                <h3 className="mt-2 text-sm font-bold leading-5 text-white">
                  {cluster.title}
                </h3>
                <p className="mt-2 text-xs text-zinc-500">
                  Updated {formatRelativeTime(cluster.updatedAt)}
                </p>
              </div>
              <button
                className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-zinc-200 transition hover:border-teal-300/60 hover:bg-teal-300/10 hover:text-white disabled:cursor-wait disabled:opacity-70"
                disabled={loading[cluster.id]}
                onClick={() => summarize(cluster)}
                type="button"
              >
                {loading[cluster.id] ? 'Working...' : 'Summarize'}
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {cluster.sources.map((source) => (
                <span
                  className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-1 text-xs text-zinc-400"
                  key={`${cluster.id}-${source.name}`}
                >
                  {source.name}
                </span>
              ))}
            </div>

            {summaries[cluster.id] ? (
              <p className="mt-3 rounded-lg border border-teal-300/20 bg-teal-300/10 p-3 text-sm leading-6 text-zinc-100">
                {summaries[cluster.id]}
              </p>
            ) : null}

            {errors[cluster.id] ? (
              <p className="mt-3 rounded-lg border border-rose-400/30 bg-rose-400/10 p-3 text-sm text-rose-100">
                {errors[cluster.id]}
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
