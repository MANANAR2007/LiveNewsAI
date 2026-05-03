import { CATEGORIES } from '../utils/constants.js';

export default function CategoryTabs({ activeCategory, onChange }) {
  return (
    <div
      aria-label="News categories"
      className="flex flex-wrap gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1"
      role="tablist"
    >
      {CATEGORIES.map((category) => {
        const isActive = activeCategory === category.id;

        return (
          <button
            aria-selected={isActive}
            className={`h-10 rounded-full px-4 text-sm font-semibold transition duration-200 ${
              isActive
                ? 'bg-white text-zinc-950 shadow-sm'
                : 'text-zinc-400 hover:bg-white/10 hover:text-white'
            }`}
            key={category.id}
            onClick={() => onChange(category.id)}
            role="tab"
            type="button"
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
