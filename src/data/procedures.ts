import type { DailyProcedurePlan } from '../types/recipe';

export const proceduresData: DailyProcedurePlan[] = [
  {
    day: 'Monday',
    premixes: [
      { name: 'Sour Mix', amount: '2 batches (64 oz)', notes: 'Label & date' },
      { name: 'Berry Sangria Batch', amount: '2 batches (48 oz)' },
      { name: 'Sweet & Spicy Mix', amount: '1 batch (32 oz)' },
    ],
    fruitToCut: [
      { fruit: 'Lemons', amount: '2 quarts', cutStyle: 'Wedges' },
      { fruit: 'Limes', amount: '2 quarts', cutStyle: 'Wheels & wedges' },
      { fruit: 'Oranges', amount: '1.5 quarts', cutStyle: 'Slices & half-wheels' },
    ],
    frozenCasesToPull: [
      { mixName: 'Frozen Sour Mix', cases: '2 cases' },
      { mixName: 'Frozen Strawberry / Berry Mix', cases: '1 case' },
      { mixName: 'Frozen Margarita Mix', cases: '2 cases' },
    ],
    sideWork: {
      am: [
        'Stock ice wells and check drain lines',
        'Restock glassware racks and polish wine glasses',
        'Wipe down bottle rails, speed pourers, and bar mats',
        'Set up fruit caddies with fresh ice and liners',
      ],
      pm: [
        'Break down and sanitize blender stations',
        'Refill sugar caddies, napkins, and coasters',
        'Empty drip trays and run bar towels through wash',
        'Sweep and mop behind the bar and restock liquor from cage',
      ],
    },
  },
  {
    day: 'Tuesday',
    premixes: [
      { name: 'Sour Mix', amount: '2 batches (64 oz)' },
      { name: 'Berry Sangria Batch', amount: '2 batches (48 oz)' },
      { name: 'Peach Bellini Mix', amount: '1 batch (32 oz)' },
    ],
    fruitToCut: [
      { fruit: 'Lemons', amount: '2 quarts', cutStyle: 'Wedges' },
      { fruit: 'Limes', amount: '2 quarts', cutStyle: 'Wheels & wedges' },
      { fruit: 'Maraschino / Luxardo Garnish Prep', amount: '1 quart', cutStyle: 'Drained & topped' },
    ],
    frozenCasesToPull: [
      { mixName: 'Frozen Sour Mix', cases: '2 cases' },
      { mixName: 'Frozen Peach Mix', cases: '1 case' },
      { mixName: 'Frozen Margarita Mix', cases: '2 cases' },
    ],
    sideWork: {
      am: [
        'Check draft beer line pressures and chillers',
        'Stock ice bins and verify clean scoop holders',
        'Restock straws, stirrers, and cocktail napkins',
        'Check par levels on house wines and vermouths',
      ],
      pm: [
        'Sanitize draft nozzles and soak pour spouts',
        'Wrap and store cut fruit in walk-in cooler',
        'Restock bar glassware for Wednesday opening',
        'Wipe down POS terminals, sinks, and under-bar shelving',
      ],
    },
  },
  {
    day: 'Wednesday',
    premixes: [
      { name: 'Sour Mix', amount: '3 batches (96 oz)' },
      { name: 'Berry Sangria Batch', amount: '3 batches (72 oz)' },
      { name: 'Sweet & Spicy Mix', amount: '1 batch (32 oz)' },
    ],
    fruitToCut: [
      { fruit: 'Lemons', amount: '2.5 quarts', cutStyle: 'Wedges' },
      { fruit: 'Limes', amount: '2.5 quarts', cutStyle: 'Wheels & wedges' },
      { fruit: 'Oranges', amount: '2 quarts', cutStyle: 'Slices & half-wheels' },
    ],
    frozenCasesToPull: [
      { mixName: 'Frozen Sour Mix', cases: '3 cases' },
      { mixName: 'Frozen Strawberry / Berry Mix', cases: '2 cases' },
      { mixName: 'Frozen Margarita Mix', cases: '2 cases' },
    ],
    sideWork: {
      am: [
        'Prep extra backup fruit containers for mid-week volume',
        'Stock ice wells and check glass chiller',
        'Clean and align back-bar bottles and signage',
        'Verify sanitizer buckets are mixed and tested',
      ],
      pm: [
        'Deep-clean blender pitchers, gaskets, and bases',
        'Restock all back-bar spirits and chilled mixers',
        'Empty trash/recycling and mop bar floor',
        'Check freezer thaw inventory for Thursday prep',
      ],
    },
  },
  {
    day: 'Thursday',
    premixes: [
      { name: 'Sour Mix', amount: '3 batches (96 oz)' },
      { name: 'Berry Sangria Batch', amount: '4 batches (96 oz)' },
      { name: 'Peach Bellini Mix', amount: '2 batches (64 oz)' },
    ],
    fruitToCut: [
      { fruit: 'Lemons', amount: '3 quarts', cutStyle: 'Wedges' },
      { fruit: 'Limes', amount: '3 quarts', cutStyle: 'Wheels & wedges' },
      { fruit: 'Oranges', amount: '2 quarts', cutStyle: 'Slices & half-wheels' },
    ],
    frozenCasesToPull: [
      { mixName: 'Frozen Sour Mix', cases: '3 cases' },
      { mixName: 'Frozen Berry Sangria / Berry Mix', cases: '2 cases' },
      { mixName: 'Frozen Margarita Mix', cases: '3 cases' },
    ],
    sideWork: {
      am: [
        'Pull pre-weekend frozen cases early so thaw timing stays on track',
        'Stock extra ice totes and glassware racks',
        'Prep garnishes and check bar stools/rail area',
        'Confirm coffee/espresso station is stocked if applicable',
      ],
      pm: [
        'Restock ice wells and full glassware par before close',
        'Sanitize prep surfaces, cutting boards, and sinks',
        'Run bar mats and towel bags to laundry/dish',
        'Reset bar station for Friday morning prep',
      ],
    },
  },
  {
    day: 'Friday',
    premixes: [
      { name: 'Sour Mix', amount: '4 batches (128 oz)' },
      { name: 'Berry Sangria Batch', amount: '5 batches (120 oz)' },
      { name: 'Sweet & Spicy Mix', amount: '2 batches (64 oz)' },
    ],
    fruitToCut: [
      { fruit: 'Lemons', amount: '4 quarts', cutStyle: 'Wedges' },
      { fruit: 'Limes', amount: '4 quarts', cutStyle: 'Wheels & wedges' },
      { fruit: 'Oranges', amount: '3 quarts', cutStyle: 'Slices & half-wheels' },
    ],
    frozenCasesToPull: [
      { mixName: 'Frozen Sour Mix', cases: '4 cases' },
      { mixName: 'Frozen Berry Sangria / Berry Mix', cases: '3 cases' },
      { mixName: 'Frozen Margarita Mix', cases: '4 cases' },
    ],
    sideWork: {
      am: [
        'Complete heavy Friday fruit & batch prep before doors open',
        'Stock backup fruit tubs in walk-in for rush hour',
        'Stage extra glassware and garnish caddies',
        'Check ice machine bin level for peak Friday night demand',
      ],
      pm: [
        'Break down high-traffic stations safely during close',
        'Restock all mixers, juices, and syrups for Saturday',
        'Empty drip trays, scrub sinks, and sanitize counters',
        'Sweep and mop entire bar area',
      ],
    },
  },
  {
    day: 'Saturday',
    premixes: [
      { name: 'Sour Mix', amount: '5 batches (160 oz)' },
      { name: 'Berry Sangria Batch', amount: '5 batches (120 oz)' },
      { name: 'Peach Bellini Mix', amount: '2 batches (64 oz)' },
    ],
    fruitToCut: [
      { fruit: 'Lemons', amount: '4 quarts', cutStyle: 'Wedges' },
      { fruit: 'Limes', amount: '4 quarts', cutStyle: 'Wheels & wedges' },
      { fruit: 'Oranges', amount: '3 quarts', cutStyle: 'Slices & half-wheels' },
    ],
    frozenCasesToPull: [
      { mixName: 'Frozen Sour Mix', cases: '4 cases' },
      { mixName: 'Frozen Berry Sangria / Berry Mix', cases: '3 cases' },
      { mixName: 'Frozen Margarita Mix', cases: '4 cases' },
    ],
    sideWork: {
      am: [
        'Top off batch mixes and backup fruit bins early',
        'Check ice machine output and restock ice totes',
        'Verify all blenders, shakers, and strainers are ready',
        'Wipe down bar top, rails, and guest seating',
      ],
      pm: [
        'Sanitize blenders, speed rails, and sink basins',
        'Restock glassware, napkins, straws, and coasters',
        'Check Sunday morning thaw schedule in freezer',
        'Take out trash, replace liners, and mop floor',
      ],
    },
  },
  {
    day: 'Sunday',
    premixes: [
      { name: 'Sour Mix', amount: '3 batches (96 oz)' },
      { name: 'Berry Sangria Batch', amount: '3 batches (72 oz)' },
      { name: 'Sweet & Spicy Mix', amount: '1 batch (32 oz)' },
    ],
    fruitToCut: [
      { fruit: 'Lemons', amount: '2.5 quarts', cutStyle: 'Wedges' },
      { fruit: 'Limes', amount: '2.5 quarts', cutStyle: 'Wheels & wedges' },
      { fruit: 'Oranges', amount: '2 quarts', cutStyle: 'Slices & half-wheels' },
    ],
    frozenCasesToPull: [
      { mixName: 'Frozen Sour Mix', cases: '2 cases' },
      { mixName: 'Frozen Berry Sangria / Berry Mix', cases: '2 cases' },
      { mixName: 'Frozen Margarita Mix', cases: '2 cases' },
    ],
    sideWork: {
      am: [
        'Prep Sunday batch mixes and fresh citrus caddies',
        'Stock ice wells and verify clean barware',
        'Check wine/sangria par levels for Sunday service',
        'Reset bar station and sanitizer buckets',
      ],
      pm: [
        'Complete weekly closing deep-clean of bar stations',
        'Label and rotate remaining pre-mixes and cut fruit',
        'Restock Monday opening supplies and check freezer pulls',
        'Sweep, mop, and lock up bar area',
      ],
    },
  },
];

export default proceduresData;