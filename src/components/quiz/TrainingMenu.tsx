import type { TrainingMode } from '../../types/recipe';

interface TrainingMenuProps {
  missedCount: number;
  onStartSession: (
    selectedMode: Exclude<TrainingMode, 'menu'>,
    practiceOnly?: boolean
  ) => void;
}

export default function TrainingMenu({
  missedCount,
  onStartSession,
}: TrainingMenuProps) {
  return (
    <div className="mx-auto max-w-lg space-y-6 px-4 pb-10 pt-8 sm:pt-12">
      <section className="text-center">
        <div className="mb-4 text-4xl" aria-hidden="true">
          🍸
        </div>

        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">
          OG Bar Guide
        </p>

        <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)]">
          Bartender Training
        </h2>

        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Build your knowledge, one cocktail at a time.
        </p>
      </section>

      <section className="space-y-3">
        {/* Classic Flashcards */}
        <button
          type="button"
          onClick={() => onStartSession('flashcards')}
          className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5 text-left shadow-sm transition hover:border-[var(--gold-color)] hover:shadow-md"
        >
          <div className="flex items-center gap-4">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-3xl"
              aria-hidden="true"
            >
              🃏
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-serif text-lg font-bold text-[var(--text-primary)]">
                Classic Flashcards
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                See the cocktail name, recall the recipe, then reveal the specifications.
              </p>
            </div>

            <span className="text-xl text-[var(--accent-color)]" aria-hidden="true">
              →
            </span>
          </div>
        </button>

        {/* Ingredient Challenge */}
        <button
          type="button"
          onClick={() => onStartSession('ingredients')}
          className="w-full rounded-2xl border border-[var(--gold-color)]/50 bg-[var(--bg-card)] p-5 text-left shadow-sm transition hover:border-[var(--gold-color)] hover:shadow-md"
        >
          <div className="flex items-center gap-4">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[var(--gold-soft)] text-3xl"
              aria-hidden="true"
            >
              🥃
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-serif text-lg font-bold text-[var(--text-primary)]">
                Ingredient Challenge
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                Identify the cocktail from its ingredients and measurements.
              </p>
            </div>

            <span className="text-xl text-[var(--accent-color)]" aria-hidden="true">
              →
            </span>
          </div>
        </button>
      </section>

      {/* Practice Missed Recipes */}
      {missedCount > 0 && (
        <button
          type="button"
          onClick={() => onStartSession('flashcards', true)}
          className="w-full rounded-xl border border-red-500/30 bg-[var(--bg-card)] p-4 text-sm font-semibold text-red-600 transition hover:bg-red-500/5 dark:text-red-400"
        >
          ↻ Practice Missed Recipes ({missedCount})
        </button>
      )}

      <p className="text-center text-xs text-[var(--text-muted)]">
        Consistent practice builds confidence behind the bar.
      </p>
    </div>
  );
}