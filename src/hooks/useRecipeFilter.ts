import { useMemo, useState } from 'react';
import type { Recipe, SortOrder } from '../types/recipe';

interface UseRecipeFilterOptions {
  recipes: Recipe[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const formatCategoryLabel = (raw: string) =>
  raw
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

export function useRecipeFilter({
  recipes,
  searchQuery,
  onSearchChange,
}: UseRecipeFilterOptions) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [isDefaultOrder, setIsDefaultOrder] = useState<boolean>(true);

  const categories = useMemo(() => {
      const priorityOrder = [
        'classics',
        'margaritas',
        'frozen / blended',
        'cocktails',
        'pitchers / sangria',
      ];
    
      const uniqueFormatted = Array.from(
        new Set(
          recipes
            .flatMap((r) =>
              Array.isArray(r.category)
                ? r.category
                : r.category
                  ? [r.category]
                  : []
            )
            .filter((cat): cat is string => typeof cat === 'string')
            .map((cat) => cat.trim().toLowerCase())
            .filter(Boolean)
        )
      ).map(formatCategoryLabel);
    
      const withoutAll = uniqueFormatted.filter(
        (cat) => cat.toLowerCase() !== 'all'
      );
    
      const pinned = priorityOrder.flatMap((target) =>
        withoutAll.filter((cat) => cat.toLowerCase() === target)
      );
    
      const rest = withoutAll.filter(
        (cat) => !priorityOrder.includes(cat.toLowerCase())
      );
    
      return ['All', ...pinned, ...rest];
    }, [recipes]);

  const filteredRecipes = useMemo(() => {
    const normalizedSelected = selectedCategory.trim().toLowerCase();
    const query = searchQuery.toLowerCase().trim();

    const matched = recipes.filter((recipe) => {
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

      if (!matchesCategory) return false;
      if (!query) return true;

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
        matchesName ||
        matchesCategorySearch ||
        matchesTags ||
        matchesIngredients
      );
    });

    if (isDefaultOrder) {
      return matched;
    }

    return [...matched].sort((a, b) =>
      sortOrder === 'asc'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );
  }, [recipes, selectedCategory, searchQuery, sortOrder, isDefaultOrder]);

  const toggleSortOrder = () => {
    if (isDefaultOrder) {
      setIsDefaultOrder(false);
      setSortOrder('asc');
    } else if (sortOrder === 'asc') {
      setSortOrder('desc');
    } else {
      setIsDefaultOrder(true);
      setSortOrder('asc');
    }
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSortOrder('asc');
    setIsDefaultOrder(true);
    onSearchChange('');
  };

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    !isDefaultOrder ||
    searchQuery.trim().length > 0;

  return {
    selectedCategory,
    setSelectedCategory,
    sortOrder,
    toggleSortOrder,
    categories,
    filteredRecipes,
    resetFilters,
    hasActiveFilters,
  };
}