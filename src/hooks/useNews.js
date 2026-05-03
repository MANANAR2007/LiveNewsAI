import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { fetchNews } from '../services/newsService.js';
import { API_PAGE_SIZE } from '../utils/constants.js';
import { dedupeArticles, sortByPublishedDate } from '../utils/newsAggregation.js';

const AUTO_REFRESH_MS = Number(import.meta.env.VITE_AUTO_REFRESH_MS || 60_000);

export function useNews({ category, query }) {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [fallbackReason, setFallbackReason] = useState('');
  const [sourceSummary, setSourceSummary] = useState({});
  const [lastUpdated, setLastUpdated] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const controllerRef = useRef(null);

  const requestParams = useMemo(
    () => ({
      category,
      query: query.trim(),
      pageSize: API_PAGE_SIZE,
    }),
    [category, query],
  );

  const mergeArticles = useCallback((currentArticles, nextArticles) => {
    return sortByPublishedDate(dedupeArticles([...currentArticles, ...nextArticles]));
  }, []);

  const loadNews = useCallback(
    async ({ nextPage = 1, append = false, silent = false } = {}) => {
      controllerRef.current?.abort();
      const controller = new AbortController();
      controllerRef.current = controller;

      if (append) {
        setLoadingMore(true);
      } else if (silent) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError('');

      try {
        const result = await fetchNews({
          ...requestParams,
          page: nextPage,
          signal: controller.signal,
        });

        setArticles((currentArticles) =>
          append ? mergeArticles(currentArticles, result.articles) : result.articles,
        );
        setPage(nextPage);
        setHasMore(result.hasMore);
        setFallbackReason(result.fallbackReason || '');
        setSourceSummary(result.sourceSummary || {});
        setLastUpdated(new Date());
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message || 'Unable to load news right now.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
          setLoadingMore(false);
          setRefreshing(false);
        }
      }
    },
    [mergeArticles, requestParams],
  );

  const refresh = useCallback(
    ({ silent = false } = {}) => {
      return loadNews({ nextPage: 1, append: false, silent });
    },
    [loadNews],
  );

  const loadMore = useCallback(() => {
    if (loading || loadingMore || !hasMore) return Promise.resolve();
    return loadNews({ nextPage: page + 1, append: true });
  }, [hasMore, loadNews, loading, loadingMore, page]);

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    loadNews({ nextPage: 1 });

    return () => {
      controllerRef.current?.abort();
    };
  }, [loadNews]);

  useEffect(() => {
    if (!AUTO_REFRESH_MS || AUTO_REFRESH_MS < 10_000) return undefined;

    const intervalId = window.setInterval(() => {
      refresh({ silent: true });
    }, AUTO_REFRESH_MS);

    return () => window.clearInterval(intervalId);
  }, [refresh]);

  return {
    articles,
    loading,
    loadingMore,
    refreshing,
    error,
    fallbackReason,
    sourceSummary,
    lastUpdated,
    hasMore,
    refresh,
    loadMore,
  };
}
