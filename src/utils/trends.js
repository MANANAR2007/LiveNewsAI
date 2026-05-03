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

export function extractTrendingTopics(articles, limit = 8) {
  const frequencies = new Map();

  articles.forEach((article) => {
    const text = `${article.title} ${article.description}`.toLowerCase();
    const words = text.match(/[a-z][a-z-]{2,}/g) || [];

    words.forEach((word) => {
      if (STOP_WORDS.has(word)) return;
      frequencies.set(word, (frequencies.get(word) || 0) + 1);
    });
  });

  return [...frequencies.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([topic, count]) => ({ topic, count }));
}
