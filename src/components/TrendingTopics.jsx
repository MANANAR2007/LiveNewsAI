export default function TrendingTopics({ topics }) {
  if (!topics.length) return null;

  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.04] p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-base font-bold text-white">Trending topics</h2>
        <span className="rounded-full bg-teal-300/10 px-3 py-1 text-xs font-semibold text-teal-200">
          Live set
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {topics.map(({ topic, count }) => (
          <span
            className="rounded-full border border-white/10 bg-zinc-900 px-3 py-2 text-sm text-zinc-300"
            key={topic}
          >
            #{topic} <span className="text-zinc-500">{count}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
