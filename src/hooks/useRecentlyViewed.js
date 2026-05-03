import { useCallback } from 'react';
import { STORAGE_KEYS } from '../utils/constants.js';
import { useLocalStorage } from './useLocalStorage.js';

const MAX_RECENT_ARTICLES = 6;

export function useRecentlyViewed() {
  const [recentArticles, setRecentArticles] = useLocalStorage(
    STORAGE_KEYS.recent,
    [],
  );

  const addRecentArticle = useCallback(
    (article) => {
      setRecentArticles((currentArticles) => {
        const withoutDuplicate = currentArticles.filter(
          (currentArticle) => currentArticle.id !== article.id,
        );

        return [
          {
            id: article.id,
            title: article.title,
            source: article.source,
            url: article.url,
            viewedAt: new Date().toISOString(),
          },
          ...withoutDuplicate,
        ].slice(0, MAX_RECENT_ARTICLES);
      });
    },
    [setRecentArticles],
  );

  return { recentArticles, addRecentArticle };
}
