import { getArticleText } from './article.js';

const STOP_WORDS = new Set([
  'about',
  'after',
  'again',
  'against',
  'amid',
  'among',
  'and',
  'are',
  'around',
  'before',
  'being',
  'between',
  'but',
  'can',
  'could',
  'during',
  'from',
  'has',
  'have',
  'into',
  'its',
  'more',
  'new',
  'news',
  'over',
  'said',
  'says',
  'than',
  'that',
  'the',
  'their',
  'this',
  'through',
  'under',
  'will',
  'with',
  'world',
]);

export function tokenizeTitle(title = '') {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .map((word) => word.trim())
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word));
}

export function normalizeTitle(title = '') {
  return tokenizeTitle(title).join(' ');
}

export function titleSimilarity(leftTitle, rightTitle) {
  const leftTokens = new Set(tokenizeTitle(leftTitle));
  const rightTokens = new Set(tokenizeTitle(rightTitle));

  if (!leftTokens.size || !rightTokens.size) return 0;

  const intersection = [...leftTokens].filter((token) => rightTokens.has(token));
  const union = new Set([...leftTokens, ...rightTokens]);

  return intersection.length / union.size;
}

export function isHighQualityArticle(article) {
  const text = getArticleText(article);
  const hasUsableTitle = article.title && article.title.length >= 18;
  const hasUsableDescription =
    article.description && article.description.length >= 45;
  const hasUsableUrl = article.url && article.url !== '#';
  const isRemoved =
    /\[removed\]|removed article|no title|untitled/i.test(article.title) ||
    /\[removed\]/i.test(text);

  return hasUsableTitle && hasUsableDescription && hasUsableUrl && !isRemoved;
}

export function articleMatchesKeyword(article, keyword = '') {
  const normalizedKeyword = keyword.trim().toLowerCase();
  if (!normalizedKeyword) return true;

  return getArticleText(article).toLowerCase().includes(normalizedKeyword);
}

export function dedupeArticles(articles, similarityThreshold = 0.82) {
  const uniqueArticles = [];

  articles.forEach((article) => {
    const duplicateIndex = uniqueArticles.findIndex((existingArticle) => {
      if (article.url && existingArticle.url && article.url === existingArticle.url) {
        return true;
      }

      return (
        titleSimilarity(article.title, existingArticle.title) >=
        similarityThreshold
      );
    });

    if (duplicateIndex === -1) {
      uniqueArticles.push(article);
      return;
    }

    const existingArticle = uniqueArticles[duplicateIndex];
    const articleDate = new Date(article.publishedAt).getTime();
    const existingDate = new Date(existingArticle.publishedAt).getTime();

    if (article.description.length > existingArticle.description.length) {
      uniqueArticles[duplicateIndex] = {
        ...article,
        relatedSources: mergeRelatedSources(existingArticle, article),
      };
      return;
    }

    uniqueArticles[duplicateIndex] = {
      ...existingArticle,
      publishedAt:
        Number.isFinite(articleDate) && articleDate > existingDate
          ? article.publishedAt
          : existingArticle.publishedAt,
      relatedSources: mergeRelatedSources(existingArticle, article),
    };
  });

  return uniqueArticles;
}

export function sortByPublishedDate(articles) {
  return [...articles].sort((left, right) => {
    const leftDate = new Date(left.publishedAt).getTime() || 0;
    const rightDate = new Date(right.publishedAt).getTime() || 0;
    return rightDate - leftDate;
  });
}

export function mergeAndRankArticles(articles, keyword = '') {
  return sortByPublishedDate(
    dedupeArticles(
      articles.filter(isHighQualityArticle).filter((article) =>
        articleMatchesKeyword(article, keyword),
      ),
    ),
  );
}

export function clusterArticles(articles, threshold = 0.36) {
  const clusters = [];

  articles.forEach((article) => {
    const matchingCluster = clusters.find((cluster) =>
      cluster.articles.some(
        (clusterArticle) =>
          titleSimilarity(article.title, clusterArticle.title) >= threshold,
      ),
    );

    if (matchingCluster) {
      matchingCluster.articles.push(article);
      matchingCluster.sources = mergeSources(matchingCluster.sources, article);
      matchingCluster.updatedAt = getLatestDate([
        matchingCluster.updatedAt,
        article.publishedAt,
      ]);
      return;
    }

    clusters.push({
      id: `cluster-${clusters.length + 1}-${article.id}`,
      title: article.title,
      topic: getClusterTopic([article]),
      articles: [article],
      sources: mergeSources([], article),
      updatedAt: article.publishedAt,
    });
  });

  return clusters
    .map((cluster) => ({
      ...cluster,
      topic: getClusterTopic(cluster.articles),
      score: cluster.articles.length * 2 + cluster.sources.length,
    }))
    .sort((left, right) => {
      if (right.score !== left.score) return right.score - left.score;
      return (
        new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime()
      );
    });
}

export function getTopStoryClusters(articles, limit = 4) {
  return clusterArticles(articles)
    .filter((cluster) => cluster.articles.length > 1 || cluster.sources.length > 1)
    .slice(0, limit);
}

export function getBreakingNews(articles, limit = 3) {
  return sortByPublishedDate(articles).slice(0, limit);
}

function mergeRelatedSources(leftArticle, rightArticle) {
  return mergeSources(leftArticle.relatedSources || [], leftArticle).concat(
    mergeSources([], rightArticle).filter(
      (source) =>
        !mergeSources(leftArticle.relatedSources || [], leftArticle).some(
          (existingSource) => existingSource.name === source.name,
        ),
    ),
  );
}

function mergeSources(existingSources, article) {
  const nextSources = [...existingSources];
  const source = {
    name: article.source,
    provider: article.provider,
    url: article.sourceUrl,
  };

  if (!nextSources.some((existingSource) => existingSource.name === source.name)) {
    nextSources.push(source);
  }

  return nextSources;
}

function getClusterTopic(articles) {
  const frequencies = new Map();

  articles.forEach((article) => {
    tokenizeTitle(article.title).forEach((token) => {
      frequencies.set(token, (frequencies.get(token) || 0) + 1);
    });
  });

  const topic = [...frequencies.entries()]
    .sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]))
    .slice(0, 3)
    .map(([word]) => word)
    .join(' ');

  return topic || normalizeTitle(articles[0]?.title).split(' ').slice(0, 3).join(' ');
}

function getLatestDate(dateStrings) {
  return sortByPublishedDate(
    dateStrings.map((dateString, index) => ({
      id: String(index),
      title: String(index),
      description: 'date marker for sorting only',
      url: '#date',
      publishedAt: dateString,
    })),
  )[0].publishedAt;
}
