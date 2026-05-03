import { useEffect, useState } from 'react';

export default function SearchBar({ value, onChange }) {
  const [draftValue, setDraftValue] = useState(value);

  useEffect(() => {
    setDraftValue(value);
  }, [value]);

  useEffect(() => {
    const debounceId = window.setTimeout(() => {
      onChange(draftValue.trim());
    }, 350);

    return () => window.clearTimeout(debounceId);
  }, [draftValue, onChange]);

  return (
    <div className="relative w-full max-w-xl">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path d="m21 21-4.35-4.35" />
        <circle cx="11" cy="11" r="7" />
      </svg>
      <input
        className="h-12 w-full rounded-full border border-white/10 bg-zinc-900/90 pl-12 pr-12 text-sm text-white shadow-sm transition placeholder:text-zinc-500 hover:border-white/20 focus:border-teal-300"
        onChange={(event) => setDraftValue(event.target.value)}
        placeholder="Search live news"
        type="search"
        value={draftValue}
      />
      {draftValue ? (
        <button
          aria-label="Clear search"
          className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-zinc-500 transition hover:bg-white/10 hover:text-white"
          onClick={() => setDraftValue('')}
          type="button"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      ) : null}
    </div>
  );
}
