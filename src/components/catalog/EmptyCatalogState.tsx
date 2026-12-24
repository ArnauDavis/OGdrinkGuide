interface EmptyCatalogStateProps {
  onResetFilters: () => void;
}

export default function EmptyCatalogState({
  onResetFilters,
}: EmptyCatalogStateProps) {
  return (
    <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] px-5 py-12 text-center shadow-sm">
      <span className="text-3xl" aria-hidden="true">
        🍸
      </span>

      <h3 className="mt-3 font-serif text-lg font-bold text-[var(--text-primary)]">
        No drinks found
      </h3>

      <p className="mt-1 text-sm text-[var(--text-muted)]">
        Try a different search term or category.
      </p>

      <button
        type="button"
        onClick={onResetFilters}
        className="mt-4 rounded-lg bg-[var(--accent-color)] px-4 py-2 text-xs font-bold text-[var(--accent-contrast)] transition hover:opacity-90"
      >
        Show all recipes
      </button>
    </div>
  );
}