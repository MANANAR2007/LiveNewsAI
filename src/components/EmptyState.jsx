export default function EmptyState({ showBookmarks }) {
  return (
    <div className="flex min-h-80 flex-col items-center justify-center rounded-lg border border-dashed border-white/15 bg-white/[0.03] px-6 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-300/10 text-teal-200">
        <svg
          aria-hidden="true"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M4 4v15.5A2.5 2.5 0 0 1 6.5 22H20V6a2 2 0 0 0-2-2H4z" />
        </svg>
      </div>
      <h2 className="text-lg font-semibold text-white">
        {showBookmarks ? 'No bookmarks yet' : 'No articles found'}
      </h2>
      <p className="mt-2 max-w-md text-sm text-zinc-400">
        {showBookmarks
          ? 'Save articles from the feed and they will stay here on this device.'
          : 'Try a different search term or switch categories for a fresh feed.'}
      </p>
    </div>
  );
}
