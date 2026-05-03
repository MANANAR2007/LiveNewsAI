import { API_PAGE_SIZE, DEFAULT_PAGE_SIZE } from '../utils/constants.js';
import { normalizeArticle } from '../utils/article.js';
import { mergeAndRankArticles } from '../utils/newsAggregation.js';
import { MOCK_ARTICLES } from '../utils/mockNews.js';

const RSS_FEEDS = {
  technology: "https://rss.nytimes.com/services/xml/rss/nyt/Technology.xml",
  business: "https://rss.nytimes.com/services/xml/rss/nyt/Business.xml",
  sports: "https://rss.nytimes.com/services/xml/rss/nyt/Sports.xml",
  world: "https://rss.nytimes.com/services/xml/rss/nyt/World.xml",
  ai: "https://feeds.feedburner.com/venturebeat/SZYF", // AI-ish feed
};

const PROXY = "https://api.allorigins.win/raw?url=";

function parseRSS(xmlText, category) {
  const parser = new DOMParser();
  const xml = parser.parseFromString(xmlText, "text/xml");

  const items = [...xml.querySelectorAll("item")];

  return items.map((item) => {
    return normalizeArticle({
      title: item.querySelector("title")?.textContent || "",
      description: item.querySelector("description")?.textContent || "",
      url: item.querySelector("link")?.textContent || "",
      urlToImage:
        item.querySelector("enclosure")?.getAttribute("url") || "",
      publishedAt:
        item.querySelector("pubDate")?.textContent || new Date().toISOString(),
      source: { name: "RSS Feed" },
      provider: "RSS",
      category,
    });
  });
}

async function fetchRSS({ category, signal }) {
  const feed = RSS_FEEDS[category] || RSS_FEEDS.technology;

  console.log("Fetching RSS:", feed);

  const res = await fetch(PROXY + encodeURIComponent(feed), { signal });

  console.log("Response status:", res.status);

  const text = await res.text();
  console.log("Response length:", text.length);

  if (!res.ok || !text) throw new Error("RSS fetch failed");

  return parseRSS(text, category);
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
    liveArticles = await fetchRSS({
      category,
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
      : sourceIssue || 'RSS unavailable, showing mock data.',
    sourceSummary: {
      rss: hasLiveArticles ? 'fulfilled' : 'rejected',
      mock: hasLiveArticles ? 'idle' : 'fulfilled',
    },
    hasMore:
      hasLiveArticles
        ? liveArticles.length >= pageSize
        : articles.length >= pageSize,
  };
}