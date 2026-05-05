export default function MenuCategoryTabs({ categories, activeCategory, onChange }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-1">
      {categories.map((category) => {
        const isActive = category.id === activeCategory;

        return (
          <button
            key={category.id}
            onClick={() => onChange(category.id)}
            className={[
              "whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition",
              isActive
                ? "bg-brand-500 text-white shadow-lg shadow-brand-500/20"
                : "bg-white text-slate-600 shadow-soft hover:text-brand-600",
            ].join(" ")}
          >
            {category.name}
          </button>
        );
      })}
    </div>
  );
}
