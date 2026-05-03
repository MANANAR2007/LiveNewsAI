import EmptyState from './EmptyState.jsx';
import NewsCard from './NewsCard.jsx';
import SkeletonCard from './SkeletonCard.jsx';

export default function NewsGrid({
  articles,
  bookmarks,
  hasMore,
  loading,
  loadingMore,
  loadMoreRef,
  onLoadMore,
  onOpenArticle,
  onToggleBookmark,
  showBookmarks,
}) {
  if (loading) {
    return (
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  if (!articles.length) {
    return <EmptyState showBookmarks={showBookmarks} />;
  }

  return (
    <>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {articles.map((article) => (
          <NewsCard
            article={article}
            isBookmarked={Boolean(bookmarks[article.id])}
            key={article.id}
            onOpenArticle={onOpenArticle}
            onToggleBookmark={() => onToggleBookmark(article)}
          />
        ))}
      </div>

      <div className="flex flex-col items-center gap-3 pt-2" ref={loadMoreRef}>
        {loadingMore ? (
          <div className="grid w-full gap-5 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        ) : null}

        {hasMore && !showBookmarks ? (
          <button
            className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-bold text-zinc-200 transition hover:border-teal-300/60 hover:bg-teal-300/10 hover:text-white disabled:cursor-wait disabled:opacity-70"
            disabled={loadingMore}
            onClick={onLoadMore}
            type="button"
          >
            {loadingMore ? 'Loading more...' : 'Load more'}
          </button>
        ) : null}
      </div>
    </>
  );
}
