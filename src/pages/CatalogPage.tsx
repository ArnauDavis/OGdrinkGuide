import { useState } from 'react';
import recipesData from '../data/recipes';
import type { Recipe } from '../types/recipe';
import { useRecipeFilter } from '../hooks/useRecipeFilter';
import CategoryFilterBar from '../components/catalog/CategoryFilterBar';
import CatalogToolbar from '../components/catalog/CatalogToolbar';
import RecipeCard from '../components/catalog/RecipeCard';
import EmptyCatalogState from '../components/catalog/EmptyCatalogState';

interface CatalogPageProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function CatalogPage({
  searchQuery,
  onSearchChange,
}: CatalogPageProps) {
  const recipes = recipesData as Recipe[];
  const [expandedRecipeId, setExpandedRecipeId] = useState<Recipe['id'] | null>(
    null
  );

  const {
    selectedCategory,
    setSelectedCategory,
    sortOrder,
    toggleSortOrder,
    categories,
    filteredRecipes,
    resetFilters,
    hasActiveFilters,
  } = useRecipeFilter({
    recipes,
    searchQuery,
    onSearchChange,
  });

  const handleToggleRecipe = (recipeId: Recipe['id']) => {
    setExpandedRecipeId((currentId) => (currentId === recipeId ? null : recipeId));
  };

  const handleToggleSort = () => {
    toggleSortOrder();
    setExpandedRecipeId(null);
  };

  const handleResetAll = () => {
    resetFilters();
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
    <div className="mx-auto max-w-2xl space-y-4 px-4 pb-10 pt-5">
      <CategoryFilterBar
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <CatalogToolbar
        filteredCount={filteredRecipes.length}
        totalCount={recipes.length}
        sortOrder={sortOrder}
        hasActiveFilters={hasActiveFilters}
        onToggleSortOrder={handleToggleSort}
        onResetFilters={handleResetAll}
      />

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
          <EmptyCatalogState onResetFilters={handleResetAll} />
        )}
      </div>
    </div>
  );
}