import type { BatchRecipe } from '../types/recipe';

const rawBatchesData: BatchRecipe[] = [
  {
    id: 'sour-mix',
    name: 'Sour Mix',
    category: 'Nonalcoholic',
    yieldLabel: '32 oz batch',
    shelfLifeDays: 14,
    ingredients: [
      { item: 'Water', amount: '16 oz' },
      { item: 'Frozen sour mix', amount: '16 oz' },
    ],
  },
  {
    id: 'berry-sangria',
    name: 'Berry Sangria',
    category: 'Alcoholic',
    yieldLabel: '30 oz batch',
    shelfLifeDays: 3,
    ingredients: [
      { item: 'Red sangria wine', amount: '20 oz' },
      { item: 'Berry sangria mix', amount: '5 oz' },
      { item: 'Water', amount: '5 oz' },
    ],
  },
  {
    id: 'lemonade',
    name: 'Lemonade',
    category: 'Nonalcoholic',
    yieldLabel: '30 oz batch',
    shelfLifeDays: 3,
    ingredients: [
      { item: 'Cold water', amount: '25 oz' },
      { item: 'Country Style lemonade concentrate (thawed)', amount: '5 oz' },
    ],
  },
  {
    id: 'watermelon-sangria',
    name: 'Watermelon Sangria',
    category: 'Alcoholic',
    yieldLabel: '30 oz batch',
    shelfLifeDays: 3,
    ingredients: [
      { item: 'Ginger ale', amount: '5 oz' },
      { item: 'Watermelon syrup', amount: '5 oz' },
      { item: 'Moscato sangria wine', amount: '20 oz' },
    ],
  },
  {
    id: 'orange-juice-mix',
    name: 'Orange Juice Mix',
    category: 'Nonalcoholic',
    yieldLabel: '32 oz batch',
    shelfLifeDays: 7,
    ingredients: [
      { item: 'Water', amount: '24 oz' },
      { item: 'Orange juice concentrate (thawed)', amount: '8 oz' },
    ],
  },
  {
    id: 'green-apple-sangria',
    name: 'Green Apple Sangria',
    category: 'Alcoholic',
    yieldLabel: '30 oz batch',
    shelfLifeDays: 3,
    ingredients: [
      { item: 'Pineapple juice', amount: '5 oz' },
      { item: 'Granny Smith apple puree', amount: '5 oz' },
      { item: 'Moscato sangria wine', amount: '20 oz' },
    ],
  },
  {
    id: 'spf',
    name: 'SPF',
    category: 'Nonalcoholic',
    yieldLabel: '30 oz batch',
    shelfLifeDays: 3,
    ingredients: [
      { item: 'Water', amount: '20 oz' },
      { item: 'spf syrup', amount: '6 oz' },
      { item: 'lemonade concentrate', amount: '4 oz' },

    ],
  },
  {
    id: 'desert-pear',
    name: 'Desert Pear',
    category: 'Nonalcoholic',
    yieldLabel: '30 oz batch',
    shelfLifeDays: 3,
    ingredients: [
      { item: 'Water', amount: '20 oz' },
      { item: 'desert pear syrup', amount: '6 oz' },
      { item: 'lemonade concentrate', amount: '4 oz' },

    ],
  } 
];

export const batchesData: BatchRecipe[] = [...rawBatchesData].sort((a, b) =>
  a.name.localeCompare(b.name)
);

export default batchesData;