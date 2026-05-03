export default function SourceStatus({ sourceSummary }) {
  const sources = [
    { id: 'newsApi', label: 'NewsAPI' },
    { id: 'mock', label: 'Mock' },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {sources.map((source) => {
        const status = sourceSummary[source.id] || 'idle';
        const isActive = status === 'fulfilled';

        return (
          <span
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${
              isActive
                ? 'border-emerald-300/30 bg-emerald-300/10 text-emerald-200'
                : 'border-white/10 bg-white/[0.03] text-zinc-500'
            }`}
            key={source.id}
          >
            {source.label}
          </span>
        );
      })}
    </div>
  );
}
