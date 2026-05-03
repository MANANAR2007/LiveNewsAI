const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80';

export function createArticleId(article) {
  const raw = [
    article?.source?.name,
    article?.title,
    article?.publishedAt,
    article?.url,
  ]
    .filter(Boolean)
    .join('|');

  let hash = 0;
  for (let index = 0; index < raw.length; index += 1) {
    hash = (hash << 5) - hash + raw.charCodeAt(index);
    hash |= 0;
  }

  return `article-${Math.abs(hash)}`;
}

export function normalizeArticle(article) {
  return {
    id: createArticleId(article),
    title: cleanText(article.title) || 'Untitled report',
    description: cleanText(article.description) || cleanText(article.content),
    content: cleanText(article.content),
    source: article.source?.name || 'Unknown source',
    sourceUrl: article.source?.url || '',
    provider: article.provider || 'Mock',
    author: article.author || '',
    url: article.url || '#',
    imageUrl: article.urlToImage || FALLBACK_IMAGE,
    publishedAt: article.publishedAt || new Date().toISOString(),
    category: article.category || 'general',
  };
}

export function getArticleText(article) {
  return [article?.title, article?.description, article?.content]
    .filter(Boolean)
    .join('\n\n')
    .slice(0, 5_000);
}

export function formatRelativeTime(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return 'Recently';

  const seconds = Math.round((Date.now() - date.getTime()) / 1000);
  const formatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

  const divisions = [
    { amount: 60, unit: 'second' },
    { amount: 60, unit: 'minute' },
    { amount: 24, unit: 'hour' },
    { amount: 7, unit: 'day' },
    { amount: 4.345, unit: 'week' },
    { amount: 12, unit: 'month' },
    { amount: Number.POSITIVE_INFINITY, unit: 'year' },
  ];

  let duration = seconds;
  for (const division of divisions) {
    if (Math.abs(duration) < division.amount) {
      return formatter.format(-Math.round(duration), division.unit);
    }
    duration /= division.amount;
  }

  return 'Recently';
}

export function cleanText(value = '') {
  return String(value)
    .replace(/\s*\[\+\d+\schars\]\s*$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function truncateText(value = '', maxLength = 180) {
  if (value.length <= maxLength) return value;
  return `${value.slice(0, maxLength).trim()}...`;
}
