export default function StatusBanner({ fallbackReason, error }) {
  if (!fallbackReason && !error) return null;

  return (
    <div
      className={`rounded-lg border px-4 py-3 text-sm ${
        error
          ? 'border-rose-400/30 bg-rose-400/10 text-rose-100'
          : 'border-amber-300/30 bg-amber-300/10 text-amber-100'
      }`}
      role={error ? 'alert' : 'status'}
    >
      {error || fallbackReason}
    </div>
  );
}
