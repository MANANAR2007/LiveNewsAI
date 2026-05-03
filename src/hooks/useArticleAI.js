import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  analyzeSentiment,
  generateHeadline,
  summarizeArticle,
} from '../services/aiService.js';
import { getArticleText } from '../utils/article.js';
import { STORAGE_KEYS } from '../utils/constants.js';
import { readStorage, writeStorage } from '../utils/storage.js';

function readAiCache() {
  return readStorage(STORAGE_KEYS.aiCache, {});
}

function setCachedArticle(articleId, value) {
  const cache = readAiCache();
  const nextCache = {
    ...cache,
    [articleId]: {
      ...(cache[articleId] || {}),
      ...value,
      updatedAt: new Date().toISOString(),
    },
  };

  writeStorage(STORAGE_KEYS.aiCache, nextCache);
}

export function useArticleAI(article) {
  const articleText = useMemo(() => getArticleText(article), [article]);
  const [summary, setSummary] = useState('');
  const [sentiment, setSentiment] = useState('');
  const [headline, setHeadline] = useState('');
  const [loading, setLoading] = useState({
    summary: false,
    sentiment: false,
    headline: false,
  });
  const [error, setError] = useState('');
  const inFlightRef = useRef(false);

  const isBusy = loading.summary || loading.sentiment || loading.headline;

  useEffect(() => {
    const cached = readAiCache()[article.id] || {};
    setSummary(cached.summary || '');
    setSentiment(cached.sentiment || '');
    setHeadline(cached.headline || '');
    setError('');
  }, [article.id]);

  const runAction = useCallback(
    async (key, action, setter) => {
      if (!articleText || isBusy || inFlightRef.current) return;

      inFlightRef.current = true;
      setLoading((current) => ({ ...current, [key]: true }));
      setError('');

      try {
        const result = await action(articleText);
        setter(result);
        setCachedArticle(article.id, { [key]: result });
      } catch (actionError) {
        setError(actionError.message || 'AI action failed. Please try again.');
      } finally {
        inFlightRef.current = false;
        setLoading((current) => ({ ...current, [key]: false }));
      }
    },
    [article.id, articleText, isBusy],
  );

  const summarize = useCallback(() => {
    if (!summary) runAction('summary', summarizeArticle, setSummary);
  }, [runAction, summary]);

  const analyze = useCallback(() => {
    if (!sentiment) runAction('sentiment', analyzeSentiment, setSentiment);
  }, [runAction, sentiment]);

  const rewriteHeadline = useCallback(() => {
    if (!headline) runAction('headline', generateHeadline, setHeadline);
  }, [headline, runAction]);

  return {
    summary,
    sentiment,
    headline,
    loading,
    error,
    summarize,
    analyze,
    rewriteHeadline,
  };
}
