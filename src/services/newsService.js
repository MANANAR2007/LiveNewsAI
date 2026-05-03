import { API_PAGE_SIZE, DEFAULT_PAGE_SIZE } from '../utils/constants.js';
import { normalizeArticle } from '../utils/article.js';
import { mergeAndRankArticles } from '../utils/newsAggregation.js';
import { MOCK_ARTICLES } from '../utils/mockNews.js';

const API_KEY = import.meta.env.VITE_NEWSAPI_AI_KEY;
const API_URL = "https://eventregistry.org/api/v1/article/getArticles";

const CATEGORY_KEYWORDS = {
  technology: "technology",
  business: "business",
  sports: "sports",
  ai: "artificial intelligence",
  world: "world",
};

function buildRequestBody({ category, query, pageSize }) {
  const keyword = query || CATEGORY_KEYWORDS[category] || "technology";

  return {
    query: {
      $query: {
        $and: [
          {
            keyword: keyword,
            keywordLoc: "titleAndBody",
          },
          {
            lang: "eng",
          },
        ],
      },
    },
    resultType: "articles",
    articlesSortBy: "date",
    articlesCount: pageSize,
    articlesArticleBodyLen: -1,
    apiKey: API_KEY,
  };
}

function normalizeNewsApiAiArticle(article, category) {
  return normalizeArticle({
    title: article.title,
    description: article.body,
    url: article.url,
    urlToImage: article.image,
    publishedAt: article.dateTime,
    source: { name: article.source?.title || "NewsAPI.ai" },
    provider: "NewsAPI.ai",
    category,
  });
}

async function fetchNewsApiAI({ category, query, pageSize, signal }) {
  if (!API_KEY) {
    throw new Error("NewsAPI.ai key missing");
  }

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    signal,
    body: JSON.stringify(buildRequestBody({ category, query, pageSize })),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "NewsAPI.ai failed");
  }

  return (data.articles?.results || []).map((article) =>
    normalizeNewsApiAiArticle(article, category)
  );
}

function getMockArticles({ category, query, page, pageSize }) {
  const start = (page - 1) * pageSize;

  const filtered = mergeAndRankArticles(
    MOCK_ARTICLES.map((article) =>
      normalizeArticle({ ...article, provider: "Mock" })
    ).filter((article) => !category || article.category === category),
    query
  );

  return filtered.slice(start, start + pageSize);
}

export async function fetchNews({
  category = "technology",
  query = "",
  page = 1,
  pageSize = API_PAGE_SIZE,
  signal,
} = {}) {
  const normalizedQuery = query.trim();

  let liveArticles = [];
  let sourceIssue = "";

  try {
    liveArticles = await fetchNewsApiAI({
      category,
      query: normalizedQuery,
      pageSize,
      signal,
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    sourceIssue = error.message;
  }

  const mergedArticles = mergeAndRankArticles(
    liveArticles,
    normalizedQuery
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
      ? ""
      : sourceIssue || "Live news unavailable, showing mock data.",
    sourceSummary: {
      newsapi_ai: hasLiveArticles ? "fulfilled" : "rejected",
      mock: hasLiveArticles ? "idle" : "fulfilled",
    },
    hasMore:
      hasLiveArticles
        ? liveArticles.length >= pageSize
        : articles.length >= pageSize,
  };
}