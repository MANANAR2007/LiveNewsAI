import CategoryTabs from './CategoryTabs.jsx';
import IconButton from './IconButton.jsx';
import SearchBar from './SearchBar.jsx';

export default function Header({
  autoRefreshMs,
  activeCategory,
  bookmarksCount,
  lastUpdated,
  onCategoryChange,
  onRefresh,
  onSearch,
  query,
  refreshing,
  showBookmarks,
  onToggleBookmarks,
}) {
  const updatedLabel = lastUpdated
    ? new Intl.DateTimeFormat('en', {
        hour: 'numeric',
        minute: '2-digit',
      }).format(lastUpdated)
    : 'Not yet';

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-zinc-950/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-300">
              Live briefing
            </p>
            <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
              Live News AI
            </h1>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <SearchBar onChange={onSearch} value={query} />
            <div className="flex items-center gap-2">
              <IconButton
                active={showBookmarks}
                label={`${bookmarksCount} saved articles`}
                onClick={onToggleBookmarks}
              >
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill={showBookmarks ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </svg>
              </IconButton>
              <IconButton
                className={refreshing ? 'animate-spin' : ''}
                label="Refresh news"
                onClick={() => onRefresh({ silent: false })}
              >
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
                  <path d="M3 21v-5h5" />
                  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                  <path d="M16 8h5V3" />
                </svg>
              </IconButton>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <CategoryTabs
            activeCategory={activeCategory}
            onChange={onCategoryChange}
          />
          <p className="text-sm text-zinc-500">
            Updated {updatedLabel}.
            {autoRefreshMs
              ? ` Auto-refreshes every ${Math.round(autoRefreshMs / 1000)} seconds.`
              : ' Auto-refresh is off.'}
          </p>
        </div>
      </div>
    </header>
  );
}
