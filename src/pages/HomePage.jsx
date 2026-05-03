import { useCallback, useMemo, useState } from 'react';
import BreakingNews from '../components/BreakingNews.jsx';
import Header from '../components/Header.jsx';
import NewsGrid from '../components/NewsGrid.jsx';
import RecentlyViewed from '../components/RecentlyViewed.jsx';
import SourceStatus from '../components/SourceStatus.jsx';
import StatusBanner from '../components/StatusBanner.jsx';
import TopStories from '../components/TopStories.jsx';
import TrendingTopics from '../components/TrendingTopics.jsx';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { useNews } from '../hooks/useNews.js';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed.js';
import { STORAGE_KEYS } from '../utils/constants.js';
import {
  getBreakingNews,
  getTopStoryClusters,
} from '../utils/newsAggregation.js';
import { extractTrendingTopics } from '../utils/trends.js';

const AUTO_REFRESH_MS = Number(import.meta.env.VITE_AUTO_REFRESH_MS || 60_000);

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('technology');
  const [query, setQuery] = useState('');
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [bookmarks, setBookmarks] = useLocalStorage(STORAGE_KEYS.bookmarks, {});
  const { recentArticles, addRecentArticle } = useRecentlyViewed();
  const {
    articles,
    hasMore,
    loading,
    loadingMore,
    refreshing,
    error,
    fallbackReason,
    sourceSummary,
    lastUpdated,
    refresh,
    loadMore,
  } = useNews({ category: activeCategory, query });

  const visibleArticles = useMemo(() => {
    if (!showBookmarks) return articles;
    return articles.filter((article) => bookmarks[article.id]);
  }, [articles, bookmarks, showBookmarks]);

  const topics = useMemo(
    () => extractTrendingTopics(visibleArticles),
    [visibleArticles],
  );

  const breakingNews = useMemo(
    () => getBreakingNews(visibleArticles),
    [visibleArticles],
  );

  const topStoryClusters = useMemo(
    () => getTopStoryClusters(visibleArticles),
    [visibleArticles],
  );

  const loadMoreRef = useInfiniteScroll({
    enabled: !showBookmarks && hasMore,
    loading: loading || loadingMore,
    onLoadMore: loadMore,
  });

  const bookmarksCount = useMemo(
    () => Object.keys(bookmarks).length,
    [bookmarks],
  );

  const toggleBookmark = useCallback(
    (article) => {
      setBookmarks((currentBookmarks) => {
        const nextBookmarks = { ...currentBookmarks };

        if (nextBookmarks[article.id]) {
          delete nextBookmarks[article.id];
        } else {
          nextBookmarks[article.id] = {
            id: article.id,
            title: article.title,
            source: article.source,
            url: article.url,
            savedAt: new Date().toISOString(),
          };
        }

        return nextBookmarks;
      });
    },
    [setBookmarks],
  );

  return (
    <div className="min-h-screen bg-zinc-950">
      <Header
        activeCategory={activeCategory}
        autoRefreshMs={AUTO_REFRESH_MS}
        bookmarksCount={bookmarksCount}
        lastUpdated={lastUpdated}
        onCategoryChange={setActiveCategory}
        onRefresh={refresh}
        onSearch={setQuery}
        onToggleBookmarks={() => setShowBookmarks((current) => !current)}
        query={query}
        refreshing={refreshing}
        showBookmarks={showBookmarks}
      />

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8">
        <section className="space-y-5">
          <StatusBanner error={error} fallbackReason={fallbackReason} />
          <BreakingNews
            articles={breakingNews}
            onOpenArticle={addRecentArticle}
          />
          <div>
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
                  Category-wise feed
                </p>
                <h2 className="mt-1 text-xl font-bold text-white">
                  {showBookmarks ? 'Saved articles' : 'Latest coverage'}
                </h2>
              </div>
              <SourceStatus sourceSummary={sourceSummary} />
            </div>
            <NewsGrid
              articles={visibleArticles}
              bookmarks={bookmarks}
              hasMore={hasMore}
              loading={loading}
              loadingMore={loadingMore}
              loadMoreRef={loadMoreRef}
              onLoadMore={loadMore}
              onOpenArticle={addRecentArticle}
              onToggleBookmark={toggleBookmark}
              showBookmarks={showBookmarks}
            />
          </div>
        </section>

        <div className="space-y-5">
          <TopStories clusters={topStoryClusters} />
          <TrendingTopics topics={topics} />
          <RecentlyViewed articles={recentArticles} />
        </div>
      </main>
    </div>
  );
}
