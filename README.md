# Live News AI

A modern frontend-only Vite + React news app with fresh NewsAPI loading, mock fallback data, lazy loading, and Gemini-powered article actions.

## Features

- Fetches latest news on page load and every manual refresh
- Optional auto-refresh with `VITE_AUTO_REFRESH_MS`
- NewsAPI live feed with curated mock fallback
- Latest-first sorting, quality filtering, and title-similarity dedupe
- Debounced search, category filters, and infinite scroll
- Dark responsive UI with Breaking News, Trending, and category feed sections
- Article cards with image, title, source, time, and provider label
- Gemini summarization, sentiment analysis, and headline improvement
- AI calls run only from user button clicks
- AI results cache per article in `localStorage`

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Then open the local URL printed by Vite.

## Environment

```bash
VITE_NEWS_API_KEY=your_newsapi_key_here
VITE_GEMINI_API_KEY=your_key
VITE_NEWS_COUNTRY=us
VITE_AUTO_REFRESH_MS=60000
```

If `VITE_NEWS_API_KEY` is missing or NewsAPI fails, the app uses mock articles. The frontend intentionally does not cache news responses, so reloads and manual refreshes fetch fresh data. Gemini calls are frontend-only per the project constraint, so avoid shipping this setup publicly with unrestricted keys.

## Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```
