# OG Bar Guide

A fast, behind-the-bar digital drink recipe book and flashcard trainer built for bartenders, featuring live search, category filtering, A–Z/Z–A sorting, 1x–4x batch scaling, and light/dark mode.

**Link to project:** https://o-gdrink-guide.vercel.app/

<div style="height: 200px; overflow: hidden;">
    <img src="public/ogBarGuideDemo.gif" style="height: auto; width: 100%; object-fit: cover; transform: translateY(-30px);" alt="project-demo-gif"/>
</div>

## Technologies Used

<p>
  <a href="https://www.typescriptlang.org/"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" alt="TypeScript" width="64" /></a>&nbsp;
  <a href="https://react.dev/"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" alt="React" width="64" /></a>&nbsp;
  <a href="https://vite.dev/"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" alt="Vite" width="64" /></a>&nbsp;
  <a href="https://tailwindcss.com/"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind CSS" width="64" /></a>
</p>

| Area | Technologies and documentation |
| --- | --- |
| Frontend | [TypeScript](https://www.typescriptlang.org/docs/), [React](https://react.dev/), [Vite](https://vite.dev/), [Tailwind CSS](https://tailwindcss.com/docs) |

<br>

## How It's Made:

OG Bar Guide is built for behind the bar. Navigating a POS system just to look up a recipe takes too many taps—and requires carefully backing out so you don't accidentally ring the drink through as a sale. Thermal receipt paper printouts don't hold up long in a busy bar either. This app keeps every recipe organized, searchable, and ready to study in one place.

>Searching, Filtering & Sorting the Drink Catalog

I used React state and `useMemo` to keep filtering, search, and sort order responsive across all recipes.

Bartenders can filter by drink category, search by drink name, tag, or ingredient, flip sort order between `A → Z` and `Z → A`, or clear active filters with one click. The sticky `Navbar` keeps search and view switching (`Catalog` and `Quiz Mode`) within easy reach.

<br>

>Batch Scaling & Expandable Recipe Cards

Each `RecipeCard` expands on demand to show bartender notes, glassware, numbered preparation steps, and garnishes without cluttering the list.

Inside an expanded card, bartenders can switch between `1x`, `2x`, `3x`, and `4x` batch multipliers powered by `scaleAmount.ts`, which parses whole numbers, simple fractions, and mixed fractions (like `1 1/2 oz`) and rounds scaled measurements to the nearest `1/8` oz while leaving non-ounce or special measurements intact.

<br>

>Flashcard Quiz Mode & Light/Dark Theme

`QuizView` shuffles the recipe deck into a flashcard trainer so bartenders can test recall, flip to check specs, track `Nailed It!` vs. `Still Learning` progress, and review their final percentage score.

Light and dark modes are driven by semantic CSS custom properties in `src/index.css` paired with a `dark` class toggle on `document.documentElement`.

<br>

## Optimizations
- Add category-filtered quiz decks so bartenders can drill specific sections like margaritas, martinis, or pitchers.
- Support adding or editing custom/seasonal bar recipes directly in the interface.
- Add custom batch sizes or quick oz-to-mL conversion notes for larger prep batches.

<br>

## Lessons Learned:

>Parsing & Formatting Real-World Bar Measurements

Cocktail specs aren't clean decimals—they include fractions (`1/2 oz`, `3/4 oz`), mixed fractions (`1 1/2 oz`), prefixes (`Float 1 oz`), and non-ounce counts (`1 dash`, `8` torn mint leaves, `1 level blue scoop`). Handling those edge cases in `scaleAmount.ts` keeps scaled batch specs accurate and easy to read mid-shift.

<br>

>Pairing Reference & Active Recall

Combining a searchable catalog with a flashcard quiz mode uses the same structured `Recipe` data (`src/types/recipe.ts` and `src/data/recipes.ts`) to solve two everyday needs: quick lookups during a shift and memorization outside the rush.

<br>

>Centralized Theme Tokens

Defining light (`:root`) and dark (`.dark`) design tokens in `src/index.css` kept surfaces, borders, accents, and focus states consistent across the catalog, cards, navbar, and quiz screens.