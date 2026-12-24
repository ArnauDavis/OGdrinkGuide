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

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setIsReversed(false);
    onSearchChange('');
  };

  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 pb-10 pt-5">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition shadow-xs ${
                isSelected
                  ? 'bg-[var(--accent-color)] text-[var(--accent-contrast)]'
                  : 'border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-[var(--accent-color)] hover:text-[var(--text-primary)]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Toolbar: Count, Reverse Order, Reset */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <span className="font-medium">
          Showing {filteredBatches.length} of {batches.length} batch recipes
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsReversed((prev) => !prev)}
            className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1 font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-color)]"
          >
            {isReversed ? 'Order: Z → A' : 'Order: A → Z'}
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2.5 py-1 font-semibold text-[var(--accent-color)] transition hover:border-[var(--accent-color)]"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Batch Cards */}
      <div className="space-y-3">
        {filteredBatches.map((batch) => (
          <section
            key={batch.id}
            className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-color)] pb-2.5">
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-base font-bold text-[var(--text-primary)]">
                  {batch.name}
                </h2>
                <span className="rounded-full border border-[var(--gold-color)]/50 bg-[var(--accent-soft)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-color)]">
                  {batch.category}
                </span>
              </div>

              {batch.yieldLabel && (
                <span className="rounded-md border border-[var(--border-color)] bg-[var(--bg-secondary)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {batch.yieldLabel}
                </span>
              )}
            </div>

            <ul className="mt-3 space-y-1.5">
              {batch.ingredients.map((ing, idx) => (
                <li
                  key={`${batch.id}-${idx}`}
                  className="flex items-center justify-between border-b border-[var(--border-color)]/60 py-1 text-xs last:border-b-0"
                >
                  <span className="font-medium text-[var(--text-primary)]">
                    {ing.item}
                  </span>
                  <span className="font-mono font-semibold text-[var(--accent-color)]">
                    {ing.amount}
                  </span>
                </li>
              ))}
            </ul>

            {batch.notes && (
              <p className="mt-3 rounded-lg border border-[var(--gold-color)]/40 bg-[var(--gold-soft)] px-3 py-2 text-xs text-[var(--text-primary)]">
                {batch.notes}
              </p>
            )}
          </section>
        ))}

        {filteredBatches.length === 0 && (
          <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] py-10 text-center text-xs text-[var(--text-muted)]">
            <p>No batch recipes match your current filter or search.</p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-2 font-semibold text-[var(--accent-color)] hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}