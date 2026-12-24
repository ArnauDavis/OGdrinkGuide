export interface Ingredient {
  amount: string;
  item: string;
}

export interface Recipe {
  id: string;
  name: string;
  category: string[];
  glass: string;
  method: string;
  ingredients: Ingredient[];
  procedure: string[];
  garnish: string[];
  tags: string[];
  specialNotes?: string;
}

export interface BatchIngredient {
  item: string;
  amount: string;
}

export interface BatchRecipe {
  id: string;
  name: string;
  category: BatchCategory;
  yieldLabel?: string;
  ingredients: BatchIngredient[];
  notes?: string;
}

export type ViewMode = 'catalog' | 'quiz' | 'batches';

export type BatchCategory = 'Alcoholic' | 'Nonalcoholic';

export type SortOrder = 'asc' | 'desc';

export type TrainingMode = 'menu' | 'flashcards' | 'ingredients';