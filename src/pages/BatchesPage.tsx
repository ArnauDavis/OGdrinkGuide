import { useMemo, useState } from 'react';
import batchesData from '../data/batches';
import type { BatchCategory, BatchRecipe } from '../types/recipe';

interface BatchesPageProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

type CategoryFilter = 'All' | BatchCategory;

const CATEGORIES: CategoryFilter[] = ['All', 'Alcoholic', 'Nonalcoholic'];

export default function BatchesPage({
  searchQuery,
  onSearchChange,
}: BatchesPageProps) {
  const batches = batchesData as BatchRecipe[];

  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All');
  const [isReversed, setIsReversed] = useState(false);

  const filteredBatches = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    const matched = batches.filter((batch) => {
      const matchesCategory =
        selectedCategory === 'All' || batch.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const matchesName = batch.name.toLowerCase().includes(query);
      const matchesCategoryText = batch.category.toLowerCase().includes(query);
      const matchesIngredients = batch.ingredients.some((ing) =>
        ing.item.toLowerCase().includes(query)
      );

      return matchesName || matchesCategoryText || matchesIngredients;
    });

    return isReversed ? [...matched].reverse() : matched;
  }, [batches, selectedCategory, searchQuery, isReversed]);

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    isReversed ||
    searchQuery.trim().length > 0;

  const handleClearFilters = () => {
    setSelectedCategory('All');
    setIsReversed(false);
    onSearchChange('');
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5 px-4 pb-10 pt-6">

      {/* Category Filters */}
      <div
        className="flex gap-2 overflow-x-auto pb-1 pt-1"
        aria-label="Filter batch recipes by category"
      >
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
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

      {/* Toolbar */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-color)] pb-3">
        <p className="text-xs text-[var(--text-muted)]">
          Showing{' '}
          <span className="font-bold text-[var(--text-primary)]">
            {filteredBatches.length}
          </span>{' '}
          of {batches.length} recipes
        </p>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsReversed((prev) => !prev)}
            aria-label={`Sort batch recipes ${isReversed ? 'A to Z' : 'Z to A'}`}
            className="shrink-0 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--gold-color)]"
          >
            {isReversed ? 'Z → A' : 'A → Z'}
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="shrink-0 text-xs font-semibold text-[var(--accent-color)] hover:underline"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Batch Recipe Cards */}
      <div className="space-y-4">
        {filteredBatches.map((batch) => {
          const isAlcoholic = batch.category === 'Alcoholic';

          return (
            <section
              key={batch.id}
              className={`
                overflow-hidden rounded-2xl border bg-[var(--bg-card)]
                shadow-sm transition-all duration-200
                hover:border-[var(--accent-color)]/50
                ${
                  isAlcoholic
                    ? 'border-[var(--border-color)]'
                    : 'border-[var(--border-color)]'
                }
              `}
            >
              {/* Card Header */}
              <div className="space-y-4 px-4 pb-4 pt-4">

                {/* Title and Category */}
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      BATCH RECIPE
                    </p>

                    <h2 className="break-words font-serif text-xl font-bold leading-tight text-[var(--text-primary)]">
                      {batch.name}
                    </h2>
                  </div>

                  <span
                    className={`
                      shrink-0 rounded-lg border px-2.5 py-1.5
                      text-[9px] font-bold uppercase tracking-wider
                      ${
                        isAlcoholic
                            ? 'border-slate-300 bg-slate-100 text-slate-700 dark:border-slate-600/40 dark:bg-slate-500/15 dark:text-slate-300'
                            : 'border-[#B8D0BE] bg-[#E2EDE5] text-[#315C43] dark:border-[#647C70]/40 dark:bg-[#647C70]/15 dark:text-[#A9C9B3]'
                      }
                    `}
                  >
                    {batch.category}
                  </span>
                </div>

                {/* Yield and Shelf Life Panels */}
                <div className="grid grid-cols-2 gap-2.5">

                  {/* Batch Yield */}
                  <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-3">
                    <div className="mb-1 flex items-center gap-1.5">
                      <span className="text-xs">⚖️</span>
                      <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        Batch Yield
                      </p>
                    </div>

                    <p className="font-serif text-lg font-bold leading-tight text-[var(--text-primary)]">
                      {batch.yieldLabel || 'Not specified'}
                    </p>
                  </div>

                  {/* Shelf Life */}
                  <div className="rounded-xl border border-[var(--gold-color)]/35 bg-[var(--gold-soft)] px-3 py-3">
                    <div className="mb-1 flex items-center gap-1.5">
                      <span className="text-xs">🕒</span>
                      <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        Shelf Life
                      </p>
                    </div>

                    <p className="font-serif text-lg font-bold leading-tight text-[var(--text-primary)]">
                      {batch.shelfLifeDays != null
                        ? `${batch.shelfLifeDays} Days`
                        : 'Not specified'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Ingredients Section */}
              <div className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/40 px-4 py-4">

                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent-color)]">
                    Ingredients
                  </h3>

                  <span className="rounded-full bg-[var(--bg-secondary)] px-2 py-1 text-[9px] font-semibold text-[var(--text-muted)]">
                    {batch.ingredients.length} ITEMS
                  </span>
                </div>

                <ul className="space-y-0">
                  {batch.ingredients.map((ing, idx) => (
                    <li
                      key={`${batch.id}-${idx}`}
                      className="flex items-center justify-between gap-3 border-b border-[var(--border-color)]/60 py-2.5 last:border-b-0 last:pb-0"
                    >
                      <span className="min-w-0 text-xs font-medium text-[var(--text-primary)]">
                        {ing.item}
                      </span>

                      <span className="shrink-0 rounded-md bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-[var(--accent-color)]">
                        {ing.amount}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Optional Bar Tips */}
              {batch.notes && (
                <div className="border-t border-[var(--border-color)] px-4 py-3">
                  <div className="rounded-xl border border-[var(--gold-color)]/35 bg-[var(--gold-soft)] p-3">
                    <p className="mb-1 text-[9px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      💡 BAR TIP
                    </p>

                    <p className="text-xs leading-relaxed text-[var(--text-primary)]">
                      {batch.notes}
                    </p>
                  </div>
                </div>
              )}

              {/* Card Footer */}
              <div className="flex items-center justify-between border-t border-[var(--border-color)] px-4 py-2.5">
                <span className="text-[9px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  BAR PREP REFERENCE
                </span>

                <span className="font-mono text-[9px] text-[var(--text-muted)]">
                  {batch.id}
                </span>
              </div>
            </section>
          );
        })}

        {/* Empty State */}
        {filteredBatches.length === 0 && (
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] px-5 py-12 text-center">
            <div className="mb-3 text-3xl">🍹</div>

            <h3 className="font-serif text-lg font-bold text-[var(--text-primary)]">
              No Recipes Found
            </h3>

            <p className="mt-1 text-xs text-[var(--text-muted)]">
              No drinks or batches match your search.
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-4 rounded-full bg-[var(--accent-color)] px-5 py-2 text-xs font-semibold text-[var(--accent-contrast)] transition hover:opacity-90"
              >
                Clear Filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
