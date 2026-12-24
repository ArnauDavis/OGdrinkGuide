import type { Recipe } from '../../types/recipe';

interface FlashcardDeckProps {
  recipe: Recipe;
  isFlipped: boolean;
  onFlipChange: (flipped: boolean) => void;
  onAnswer: (passed: boolean) => void;
}

export default function FlashcardDeck({
  recipe,
  isFlipped,
  onFlipChange,
  onAnswer,
}: FlashcardDeckProps) {
  return (
    <div className="space-y-5">
      {/* Flashcard */}
      <section
        className={`overflow-hidden rounded-3xl border bg-[var(--bg-card)] shadow-lg transition-colors ${
          isFlipped
            ? 'border-[var(--accent-color)]/40'
            : 'border-[var(--border-color)]'
        }`}
      >
        <div className="h-1 bg-gradient-to-r from-[var(--accent-color)] via-[var(--gold-color)] to-transparent" />

        {!isFlipped ? (
          <button
            type="button"
            onClick={() => onFlipChange(true)}
            aria-label={`Reveal recipe for ${recipe.name}`}
            className="flex min-h-[370px] w-full flex-col items-center justify-center px-6 py-10 text-center transition-colors hover:bg-[var(--accent-soft)]/20 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--focus-ring)] sm:min-h-[410px] sm:px-9"
          >
            <span
              className="mb-7 flex h-20 w-20 items-center justify-center rounded-3xl border border-[var(--gold-color)]/40 bg-[var(--accent-soft)] text-4xl shadow-sm"
              aria-hidden="true"
            >
              🍹
            </span>

            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">
              Name the specifications
            </p>

            <h3 className="mt-3 font-serif text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              {recipe.name}
            </h3>

            <span className="mt-6 rounded-full border border-[var(--border-color)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-medium text-[var(--text-muted)]">
              🍸 {recipe.glass}
            </span>

            <div className="mt-10 text-xs font-semibold text-[var(--accent-color)]">
              ↻ Tap to reveal recipe
            </div>
          </button>
        ) : (
          <div className="space-y-6 p-5 sm:p-7">
            {/* Recipe Heading */}
            <div className="border-b border-[var(--border-color)] pb-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Recipe Specifications
              </p>

              <h3 className="mt-2 font-serif text-2xl font-bold text-[var(--text-primary)]">
                {recipe.name}
              </h3>

              <div className="mt-3 flex flex-wrap gap-2">
                {[recipe.glass, recipe.method].map((detail, idx) => (
                  <span
                    key={`${detail}-${idx}`}
                    className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-primary)]"
                  >
                    {detail}
                  </span>
                ))}
              </div>
            </div>

            {/* Ingredients */}
            <section>
              <h4 className="mb-3 font-serif text-base font-bold text-[var(--text-primary)]">
                🍸 Ingredients
              </h4>

              <div className="overflow-hidden rounded-xl border border-[var(--border-color)]">
                {recipe.ingredients.map((ingredient, idx) => (
                  <div
                    key={`${ingredient.item}-${idx}`}
                    className={`flex items-start justify-between gap-3 px-3 py-2.5 ${
                      idx !== recipe.ingredients.length - 1
                        ? 'border-b border-[var(--border-color)]'
                        : ''
                    } ${
                      idx % 2 === 1
                        ? 'bg-[var(--bg-primary)]/60'
                        : 'bg-[var(--bg-card)]'
                    }`}
                  >
                    <span className="text-xs font-medium text-[var(--text-primary)]">
                      {ingredient.item}
                    </span>

                    <span className="shrink-0 rounded-md bg-[var(--accent-soft)] px-2 py-1 font-mono text-xs font-bold text-[var(--accent-color)]">
                      {ingredient.amount}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Preparation */}
            <section>
              <h4 className="mb-3 font-serif text-base font-bold text-[var(--text-primary)]">
                📜 Preparation
              </h4>

              <ol className="space-y-3">
                {recipe.procedure.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--gold-color)]/50 bg-[var(--bg-secondary)] font-mono text-[10px] font-bold text-[var(--accent-color)]">
                      {idx + 1}
                    </span>

                    <p className="pt-0.5 text-xs leading-relaxed text-[var(--text-primary)]">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Garnish */}
            <section>
              <h4 className="mb-3 font-serif text-base font-bold text-[var(--text-primary)]">
                🍋 Garnish
              </h4>

              <div className="flex flex-wrap gap-2">
                {recipe.garnish.map((garnish, idx) => (
                  <span
                    key={`${garnish}-${idx}`}
                    className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-2 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {garnish}
                  </span>
                ))}
              </div>
            </section>

            {/* Hide Specifications */}
            <button
              type="button"
              onClick={() => onFlipChange(false)}
              className="w-full rounded-lg border border-[var(--border-color)] py-2.5 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
            >
              Hide Specifications
            </button>
          </div>
        )}
      </section>

      {/* Answer Buttons */}
      {isFlipped ? (
        <section className="space-y-3">
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            How well did you know this drink?
          </p>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onAnswer(false)}
              className="flex min-h-14 items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-[var(--bg-card)] px-3 py-3 text-xs font-bold text-red-600 shadow-sm transition hover:bg-red-500/5 active:scale-[0.98] dark:text-red-400"
            >
              ↻ Still Learning
            </button>

            <button
              type="button"
              onClick={() => onAnswer(true)}
              className="flex min-h-14 items-center justify-center gap-2 rounded-xl bg-[var(--accent-color)] px-3 py-3 text-xs font-bold text-[var(--accent-contrast)] shadow-sm transition hover:opacity-90 active:scale-[0.98]"
            >
              ✓ Nailed It!
            </button>
          </div>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => onFlipChange(true)}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-color)] px-5 py-3 text-sm font-bold text-[var(--accent-contrast)] shadow-sm transition hover:opacity-90 active:scale-[0.99]"
        >
          Reveal Recipe →
        </button>
      )}
    </div>
  );
}