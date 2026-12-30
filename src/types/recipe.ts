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
  shelfLifeDays: number;
  ingredients: BatchIngredient[];
  notes?: string;
}

export type DayOfWeek =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export interface PremixPrepItem {
  name: string;
  amount: string;
  notes?: string;
}

export interface FruitPrepItem {
  fruit: string;
  amount: string;
  cutStyle?: string;
}

export interface FrozenCasePullItem {
  mixName: string;
  cases: string;
  notes?: string;
}

export interface DailyProcedurePlan {
  day: DayOfWeek;
  premixes: PremixPrepItem[];
  fruitToCut: FruitPrepItem[];
  frozenCasesToPull: FrozenCasePullItem[];
  sideWork: {
    am: string[];
    pm: string[];
  };
}

export type ViewMode = 'catalog' | 'quiz' | 'batches' | 'procedures' | 'share';

export type BatchCategory = 'Alcoholic' | 'Nonalcoholic';

export type SortOrder = 'asc' | 'desc';

export type TrainingMode = 'menu' | 'flashcards' | 'ingredients';