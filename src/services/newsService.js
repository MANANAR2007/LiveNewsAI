import { API_PAGE_SIZE, DEFAULT_PAGE_SIZE } from '../utils/constants.js';
import { normalizeArticle } from '../utils/article.js';
import { mergeAndRankArticles } from '../utils/newsAggregation.js';
import { MOCK_ARTICLES } from '../utils/mockNews.js';

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const NEWS_COUNTRY = import.meta.env.VITE_NEWS_COUNTRY || 'us';
const NEWS_API_URL = 'https://newsapi.org/v2/top-headlines';

const CATEGORY_CONFIG = {
  technology: {
    newsApiCategory: 'technology',
    keyword: 'technology',
  },
  business: {
    newsApiCategory: 'business',
    keyword: 'business',
  },
  sports: {
    newsApiCategory: 'sports',
    keyword: 'sports',
  },
  ai: {
    newsApiCategory: '',
    keyword: 'artificial intelligence OR AI',
  },
  world: {
    newsApiCategory: '',
    keyword: 'world international',
  },
};

function buildNewsApiUrl({ category, query, page, pageSize }) {
  const config = CATEGORY_CONFIG[category] || CATEGORY_CONFIG.technology;
  const params = new URLSearchParams({
    country: NEWS_COUNTRY,
    page: String(page),
    pageSize: String(pageSize),
  });

  if (config.newsApiCategory) params.set('category', config.newsApiCategory);
  if (query) params.set('q', query);
  if (!query && config.keyword && !config.newsApiCategory) {
    params.set('q', config.keyword);
  }

  return `${NEWS_API_URL}?${params.toString()}`;
}

function normalizeNewsApiArticle(article, category) {
  return normalizeArticle({
    ...article,
    provider: 'NewsAPI',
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

async function fetchNewsApi({ category, query, page, pageSize, signal }) {
  if (!NEWS_API_KEY) {
    throw new Error('NewsAPI key is not configured.');
  }

  const response = await fetch(
    buildNewsApiUrl({ category, query, page, pageSize }),
    {
      headers: {
        'X-Api-Key': NEWS_API_KEY,
      },
      signal,
    },
  );

  const payload = await response.json();

  if (!response.ok || payload.status === 'error') {
    throw new Error(payload.message || 'NewsAPI request failed.');
  }

  return (payload.articles || [])
    .filter((article) => article.title && article.title !== '[Removed]')
    .map((article) => normalizeNewsApiArticle(article, category));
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
    liveArticles = await fetchNewsApi({
      category,
      query: normalizedQuery,
      page,
      pageSize,
      signal,
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    sourceIssue = error.message;
  }

  const mergedArticles = mergeAndRankArticles(liveArticles, normalizedQuery);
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
      : sourceIssue || 'NewsAPI was unavailable, so curated mock articles are shown.',
    sourceSummary: {
      newsApi: hasLiveArticles ? 'fulfilled' : 'rejected',
      mock: hasLiveArticles ? 'idle' : 'fulfilled',
    },
    hasMore:
      hasLiveArticles ? liveArticles.length >= pageSize : articles.length >= pageSize,
  };
}
