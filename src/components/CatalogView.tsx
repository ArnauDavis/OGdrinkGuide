import { useMemo, useState } from 'react';
import recipesData from '../data/recipes.ts';
import { type Recipe } from '../types/recipe';
import RecipeCard from './RecipeCard';

interface CatalogViewProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

type SortOrder = 'asc' | 'desc';

const formatCategoryLabel = (raw: string) =>
  raw
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

export default function CatalogView({ searchQuery, onSearchChange }: CatalogViewProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedRecipeId, setExpandedRecipeId] = useState<Recipe['id'] | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  const recipes = recipesData as Recipe[];

  const categories = useMemo(() => {
    const uniqueNormalized = Array.from(
      new Set(
        recipes
          .flatMap((r) => (Array.isArray(r.category) ? r.category : [r.category]))
          .filter((cat): cat is string => typeof cat === 'string')
          .map((cat) => cat.trim().toLowerCase())
          .filter(Boolean)
      )
    );

    return ['All', ...uniqueNormalized.map(formatCategoryLabel)];
  }, [recipes]);

  const filteredRecipes = useMemo(() => {
    const normalizedSelected = selectedCategory.trim().toLowerCase();
    const query = searchQuery.toLowerCase().trim();

    const matches = recipes.filter((recipe) => {
      const rawCategories = Array.isArray(recipe.category)
        ? recipe.category
        : recipe.category
        ? [recipe.category]
        : [];

      const recipeCategories = rawCategories
        .filter((c): c is string => typeof c === 'string')
        .map((c) => c.trim().toLowerCase());

      const matchesCategory =
        normalizedSelected === 'all' ||
        recipeCategories.includes(normalizedSelected);

      if (!query) return matchesCategory;

      const matchesName = recipe.name.toLowerCase().includes(query);

      const matchesCategorySearch = recipeCategories.some((cat) =>
        cat.includes(query)
      );

      const matchesTags = (recipe.tags ?? []).some((tag) =>
        tag.toLowerCase().includes(query)
      );

      const matchesIngredients = (recipe.ingredients ?? []).some((ing) =>
        ing.item.toLowerCase().includes(query)
      );

      return (
        matchesCategory &&
        (matchesName ||
          matchesCategorySearch ||
          matchesTags ||
          matchesIngredients)
      );
    });

    // recipesData is already sorted A -> Z in recipes.ts
    return sortOrder === 'asc' ? matches : [...matches].reverse();
  }, [recipes, searchQuery, selectedCategory, sortOrder]);

  const handleToggleRecipe = (recipeId: Recipe['id']) => {
    setExpandedRecipeId((currentId) => (currentId === recipeId ? null : recipeId));
  };

  const handleToggleSortOrder = () => {
    setSortOrder((current) => (current === 'asc' ? 'desc' : 'asc'));
    setExpandedRecipeId(null);
  };

  const handleBackToTop = () => {
    setExpandedRecipeId(null);
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <main className="mx-auto max-w-3xl space-y-5 px-4 pb-10 pt-6 sm:px-6 sm:pt-8">
      {/* Page Heading */}
      <section>
        <div className="mb-2 flex items-center gap-2">
          <span className="h-px w-6 bg-[var(--gold-color)]" />
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)]">
            Behind the Bar
          </p>
        </div>

        <h2 className="font-serif text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          Drink Recipe Catalog
        </h2>

        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Your quick reference for recipes, ingredients, and preparation. Scroll down to see the search bar appear in the header!
        </p>
      </section>

      {/* Category Filters */}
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

      {/* Results Count & Sort Toggle */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-color)] pb-3">
        <p className="text-xs text-[var(--text-muted)]">
          Showing{' '}
          <span className="font-bold text-[var(--text-primary)]">
            {filteredRecipes.length}
          </span>{' '}
          of {recipes.length} drink recipes
        </p>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleToggleSortOrder}
            aria-label={`Sort recipes ${sortOrder === 'asc' ? 'Z to A' : 'A to Z'}`}
            className="shrink-0 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--gold-color)]"
          >
            {sortOrder === 'asc' ? 'A → Z' : 'Z → A'}
          </button>

          {(searchQuery || selectedCategory !== 'All' || sortOrder !== 'asc') && (
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                setSelectedCategory('All');
                setSortOrder('asc');
                setExpandedRecipeId(null);
              }}
              className="shrink-0 text-xs font-semibold text-[var(--accent-color)] hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Recipe Cards */}
      <div className="space-y-3">
        {filteredRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            isExpanded={expandedRecipeId === recipe.id}
            onToggle={() => handleToggleRecipe(recipe.id)}
            onBackToTop={handleBackToTop}
          />
        ))}

        {filteredRecipes.length === 0 && (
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
              onClick={() => {
                onSearchChange('');
                setSelectedCategory('All');
              }}
              className="mt-4 rounded-lg bg-[var(--accent-color)] px-4 py-2 text-xs font-bold text-[var(--accent-contrast)] transition hover:opacity-90"
            >
              Show all recipes
            </button>
          </div>
        )}
      </div>
    </main>
  );
}