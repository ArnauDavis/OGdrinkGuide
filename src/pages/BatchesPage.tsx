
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
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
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
    selectedCategory !== 'All' || isReversed || searchQuery.trim().length > 0;

  const handleClearFilters = () => {
    setSelectedCategory('All');
    setIsReversed(false);
    onSearchChange('');
  };

  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 pb-10 pt-6">
      {/* Category Filter Pills - Matching Catalog */}
      <div
        className="flex gap-2 overflow-x-auto pb-2 pt-2"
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

      {/* Toolbar matching CatalogToolbar */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-color)] pb-3">
        <p className="text-xs text-[var(--text-muted)]">
          Showing{' '}
          <span className="font-bold text-[var(--text-primary)]">
            {filteredBatches.length}
          </span>{' '}
          of {batches.length} batch recipes
        </p>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsReversed((prev) => !prev)}
            aria-label={`Sort batch recipes ${isReversed ? 'A to Z' : 'Z to A'}`}
            className="shrink-0 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--gold-color)]"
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

      {/* Development Notice */}
      <div
        role="status"
        className="flex items-start gap-2.5 rounded-xl border border-[var(--gold-color)]/45 bg-[var(--gold-soft)] px-3.5 py-2.5 text-xs text-[var(--text-primary)] shadow-2xs"
      >
        <span aria-hidden="true" className="mt-0.5 shrink-0 text-sm">
          ⚠️
        </span>
        <p className="leading-relaxed">
          <span className="font-serif font-bold">Under Development:</span>{' '}
          Batch recipes are still being verified and may not yet be accurate.
          Double-check current bar prep specs before mixing.
        </p>
      </div>

      {/* Batch Cards */}
      <div className="space-y-3">
        {filteredBatches.map((batch) => (
          <section
            key={batch.id}
            className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-sm transition-all duration-200 hover:border-[var(--accent-color)]/50"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-color)] px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <h2 className="truncate font-serif text-base font-bold text-[var(--text-primary)]">
                  {batch.name}
                </h2>
                <span className="shrink-0 rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {batch.category}
                </span>
              </div>

              {batch.yieldLabel && (
                <span className="shrink-0 rounded border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {batch.yieldLabel}
                </span>
              )}
            </div>

            <div className="space-y-3 bg-[var(--bg-secondary)]/50 px-4 py-3.5 text-sm">
              <div>
                <h3 className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-color)]">
                  Ingredients
                </h3>
                <ul className="grid grid-cols-1 gap-1 pl-1">
                  {batch.ingredients.map((ing, idx) => (
                    <li
                      key={`${batch.id}-${idx}`}
                      className="flex justify-between border-b border-[var(--border-color)]/60 py-1 text-xs last:border-b-0"
                    >
                      <span className="font-medium text-[var(--text-primary)]">
                        {ing.item}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[var(--accent-color)]">
                        {ing.amount}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {batch.notes && (
                <div className="rounded-lg border border-[var(--gold-color)]/40 bg-[var(--gold-soft)] p-3 text-xs text-[var(--text-primary)]">
                  <span className="font-serif font-bold">Bar Tip: </span>
                  {batch.notes}
                </div>
              )}
            </div>
          </section>
        ))}

        {filteredBatches.length === 0 && (
          <div className="py-12 text-center text-sm text-[var(--text-muted)]">
            <p>No drinks or batches found matching your search.</p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-2 text-xs font-semibold text-[var(--accent-color)] hover:underline"
              >
                Clear
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
