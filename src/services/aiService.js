import { normalizeSentiment } from '../utils/sentiment.js';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

function trimInput(text = '') {
  return String(text).replace(/\s+/g, ' ').trim().slice(0, 6_000);
}

function extractGeminiText(payload) {
  return (
    payload.candidates
      ?.flatMap((candidate) => candidate.content?.parts || [])
      ?.map((part) => part.text)
      ?.filter(Boolean)
      ?.join('\n')
      ?.trim() || ''
  );
}

export async function requestGemini(prompt) {
  if (!API_KEY) {
    throw new Error('Gemini API key is missing. Add VITE_GEMINI_API_KEY to .env.');
  }

  try {
    const response = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: trimInput(prompt) }],
          },
        ],
      }),
    });

    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        payload.error?.message || 'Gemini request failed. Please try again.',
      );
    }

    const text = extractGeminiText(payload);
    if (!text) {
      throw new Error('Gemini returned an invalid or empty response.');
    }

    return text;
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error(error.message || 'Unable to reach Gemini right now.');
  }
}

export async function summarizeArticle(text) {
  return requestGemini(
    `Summarize this news article in 2-3 concise lines. Keep the key facts and do not invent details.\n\n${text}`,
  );
}

export async function analyzeSentiment(text) {
  const result = await requestGemini(
    `Classify this article sentiment. Reply with exactly one label: Positive, Neutral, or Negative.\n\n${text}`,
  );

  return normalizeSentiment(result);
}

export async function generateHeadline(text) {
  return requestGemini(
    `Rewrite this article headline to be clearer, specific, and catchy. Return one headline under 14 words. Avoid clickbait.\n\n${text}`,
  );
}

export async function summarizeCluster(articles) {
  const text = articles
    .slice(0, 6)
    .map(
      (article, index) =>
        `${index + 1}. ${article.source}: ${article.title}. ${article.description}`,
    )
    .join('\n');

  return requestGemini(
    `Create one combined 3-4 line summary for these related news reports. Mention the shared topic and the most important facts.\n\n${text}`,
  );
}
