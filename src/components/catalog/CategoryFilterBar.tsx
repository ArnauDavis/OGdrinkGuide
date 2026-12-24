interface CategoryFilterBarProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export default function CategoryFilterBar({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterBarProps) {
  return (
    <div
      className="flex gap-2 overflow-x-auto pb-2 pt-2"
      aria-label="Filter recipes by category"
    >
      {categories.map((category) => {
        const isSelected = selectedCategory === category;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelectCategory(category)}
            aria-pressed={isSelected}
            className={`
              min-h-9 shrink-0 rounded-full border px-4 py-2
              text-xs font-semibold transition-all
              ${
                isSelected
                  ? 'border-[var(--accent-color)] bg-[var(--accent-color)] text-[var(--accent-contrast)] shadow-sm'
                  : 'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[var(--gold-color)] hover:text-[var(--text-primary)]'
              }
            `}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}