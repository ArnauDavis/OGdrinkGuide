import type { BatchRecipe } from '../types/recipe';

const rawBatchesData: BatchRecipe[] = [
  {
    id: 'sour-mix',
    name: 'Sour Mix',
    category: 'Nonalcoholic',
    yieldLabel: '32 oz batch',
    ingredients: [
      { item: 'Water', amount: '16 oz' },
      { item: 'Frozen sour mix', amount: '16 oz' },
    ],
  },
  {
    id: 'berry-sangria',
    name: 'Berry Sangria',
    category: 'Alcoholic',
    yieldLabel: '24 oz batch',
    ingredients: [
      { item: 'Red sangria wine', amount: '16 oz' },
      { item: 'Berry sangria mix', amount: '4 oz' },
      { item: 'Water', amount: '4 oz' },
    ],
  },
];

export const batchesData: BatchRecipe[] = [...rawBatchesData].sort((a, b) =>
  a.name.localeCompare(b.name)
);

export default batchesData;