export default function SkeletonCard() {
  return (
    <article className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]">
      <div className="h-48 animate-pulse bg-zinc-800" />
      <div className="space-y-4 p-5">
        <div className="flex items-center gap-3">
          <div className="h-3 w-24 animate-pulse rounded bg-zinc-800" />
          <div className="h-3 w-14 animate-pulse rounded bg-zinc-800" />
        </div>
        <div className="space-y-2">
          <div className="h-5 w-11/12 animate-pulse rounded bg-zinc-800" />
          <div className="h-5 w-8/12 animate-pulse rounded bg-zinc-800" />
        </div>
        <div className="space-y-2">
          <div className="h-3 w-full animate-pulse rounded bg-zinc-800" />
          <div className="h-3 w-10/12 animate-pulse rounded bg-zinc-800" />
        </div>
        <div className="flex gap-2">
          <div className="h-9 w-24 animate-pulse rounded-full bg-zinc-800" />
          <div className="h-9 w-24 animate-pulse rounded-full bg-zinc-800" />
        </div>
      </div>
    </article>
  );
}
