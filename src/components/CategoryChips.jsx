export default function CategoryChips({ categories, activeCategory, onSelect }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-1">
      {categories.map((category) => {
        const isActive = activeCategory === category;

        return (
          <button
            key={category}
            onClick={() => onSelect(category)}
            className={[
              "whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition",
              isActive
                ? "bg-slate-900 text-white shadow-lg shadow-slate-900/10"
                : "border border-white/70 bg-white/90 text-slate-600 shadow-soft hover:border-brand-100 hover:text-brand-600",
            ].join(" ")}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
