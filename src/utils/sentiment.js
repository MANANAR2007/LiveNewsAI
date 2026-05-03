const POSITIVE_WORDS = [
  'growth',
  'gain',
  'wins',
  'win',
  'record',
  'breakthrough',
  'boost',
  'surge',
  'strong',
  'optimistic',
  'successful',
  'improve',
  'improved',
  'advances',
  'expands',
];

const NEGATIVE_WORDS = [
  'fall',
  'falls',
  'drop',
  'drops',
  'loss',
  'risk',
  'crisis',
  'warning',
  'decline',
  'concern',
  'concerns',
  'probe',
  'lawsuit',
  'injury',
  'inflation',
  'cuts',
];

export function estimateSentiment(text = '') {
  const normalized = text.toLowerCase();
  const positiveScore = POSITIVE_WORDS.reduce(
    (score, word) => score + Number(normalized.includes(word)),
    0,
  );
  const negativeScore = NEGATIVE_WORDS.reduce(
    (score, word) => score + Number(normalized.includes(word)),
    0,
  );

  if (positiveScore - negativeScore >= 2) return 'Positive';
  if (negativeScore - positiveScore >= 2) return 'Negative';
  return 'Neutral';
}

export function normalizeSentiment(value = '') {
  const normalized = value.toLowerCase();
  if (normalized.includes('positive')) return 'Positive';
  if (normalized.includes('negative')) return 'Negative';
  return 'Neutral';
}
