import type { SortOrder } from '../../types/recipe';

interface CatalogToolbarProps {
  filteredCount: number;
  totalCount: number;
  sortOrder: SortOrder;
  hasActiveFilters: boolean;
  onToggleSortOrder: () => void;
  onResetFilters: () => void;
}

export default function CatalogToolbar({
  filteredCount,
  totalCount,
  sortOrder,
  hasActiveFilters,
  onToggleSortOrder,
  onResetFilters,
}: CatalogToolbarProps) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[var(--border-color)] pb-3">
      <p className="text-xs text-[var(--text-muted)]">
        Showing{' '}
        <span className="font-bold text-[var(--text-primary)]">
          {filteredCount}
        </span>{' '}
        of {totalCount} drink recipes
      </p>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSortOrder}
          aria-label={`Sort recipes ${sortOrder === 'asc' ? 'Z to A' : 'A to Z'}`}
          className="shrink-0 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--gold-color)]"
        >
          {sortOrder === 'asc' ? 'A → Z' : 'Z → A'}
        </button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="shrink-0 text-xs font-semibold text-[var(--accent-color)] hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}