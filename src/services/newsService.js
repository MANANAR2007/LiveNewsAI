import { API_PAGE_SIZE, DEFAULT_PAGE_SIZE } from '../utils/constants.js';
import { normalizeArticle } from '../utils/article.js';
import { mergeAndRankArticles } from '../utils/newsAggregation.js';
import { MOCK_ARTICLES } from '../utils/mockNews.js';

const GNEWS_API_KEY = import.meta.env.VITE_GNEWS_API_KEY;
const GNEWS_API_URL = 'https://gnews.io/api/v4/top-headlines';

const CATEGORY_MAP = {
  technology: 'technology',
  business: 'business',
  sports: 'sports',
  ai: 'technology',   // mapped
  world: 'world',
};

function buildGNewsUrl({ category, query, pageSize }) {
  const params = new URLSearchParams({
    lang: 'en',
    max: String(pageSize),
    apikey: GNEWS_API_KEY,
  });

  const mappedCategory = CATEGORY_MAP[category] || 'technology';

  if (mappedCategory) params.set('topic', mappedCategory);
  if (query) params.set('q', query);

  return `${GNEWS_API_URL}?${params.toString()}`;
}

function normalizeGNewsArticle(article, category) {
  return normalizeArticle({
    title: article.title,
    description: article.description,
    url: article.url,
    urlToImage: article.image,
    publishedAt: article.publishedAt,
    source: { name: article.source?.name || 'GNews' },
    provider: 'GNews',
    category,
  });
}

function getMockArticles({ category, query, page, pageSize }) {
  const start = (page - 1) * pageSize;

  const filtered = mergeAndRankArticles(
    MOCK_ARTICLES.map((article) =>
      normalizeArticle({ ...article, provider: 'Mock' }),
    ).filter((article) => !category || article.category === category),
    query,
  );

  return filtered.slice(start, start + pageSize);
}

async function fetchGNews({ category, query, pageSize, signal }) {
  if (!GNEWS_API_KEY) {
    throw new Error('GNews API key is not configured.');
  }

  const response = await fetch(
    buildGNewsUrl({ category, query, pageSize }),
    { signal }
  );

  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.message || 'GNews request failed.');
  }

  return (payload.articles || [])
    .filter((article) => article.title && article.title !== '[Removed]')
    .map((article) => normalizeGNewsArticle(article, category));
}

export async function fetchNews({
  category = 'technology',
  query = '',
  page = 1,
  pageSize = API_PAGE_SIZE,
  signal,
} = {}) {
  const normalizedQuery = query.trim();

  let liveArticles = [];
  let sourceIssue = '';

  try {
    liveArticles = await fetchGNews({
      category,
      query: normalizedQuery,
      pageSize,
      signal,
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    sourceIssue = error.message;
  }

  const mergedArticles = mergeAndRankArticles(
    liveArticles,
    normalizedQuery,
  );

  const hasLiveArticles = mergedArticles.length > 0;

  const articles = hasLiveArticles
    ? mergedArticles.slice(0, DEFAULT_PAGE_SIZE)
    : getMockArticles({
        category,
        query: normalizedQuery,
        page,
        pageSize: DEFAULT_PAGE_SIZE,
      });

  return {
    articles,
    isFallback: !hasLiveArticles,
    fallbackReason: hasLiveArticles
      ? ''
      : sourceIssue || 'Live news unavailable, showing curated mock data.',
    sourceSummary: {
      gnews: hasLiveArticles ? 'fulfilled' : 'rejected',
      mock: hasLiveArticles ? 'idle' : 'fulfilled',
    },
    hasMore:
      hasLiveArticles
        ? liveArticles.length >= pageSize
        : articles.length >= pageSize,
  };
}