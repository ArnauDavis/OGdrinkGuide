import type { TrainingMode } from '../../types/recipe';

interface SessionSummaryProps {
  mode: Exclude<TrainingMode, 'menu'>;
  percentage: number;
  correctCount: number;
  studiedCount: number;
  missedCount: number;
  onPracticeMissed: (selectedMode: Exclude<TrainingMode, 'menu'>) => void;
  onStudyAgain: (selectedMode: Exclude<TrainingMode, 'menu'>) => void;
  onReturnToMenu: () => void;
}

export default function SessionSummary({
  mode,
  percentage,
  correctCount,
  studiedCount,
  missedCount,
  onPracticeMissed,
  onStudyAgain,
  onReturnToMenu,
}: SessionSummaryProps) {
  const missedToPractice = studiedCount - correctCount;

  const summaryHeading =
    percentage >= 90
      ? 'Outstanding work!'
      : percentage >= 70
        ? 'You are getting there!'
        : 'Keep practicing!';

  return (
    <div className="mx-auto max-w-lg space-y-6 px-4 pb-10 pt-8 sm:pt-12">
      <section className="relative overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 text-center shadow-lg sm:p-9">
        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[var(--accent-color)] via-[var(--gold-color)] to-[var(--accent-color)]" />

        <div className="mb-5 flex justify-center">
          <div
            className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--gold-color)]/40 bg-[var(--gold-soft)] text-3xl"
            aria-hidden="true"
          >
            🏆
          </div>
        </div>

        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">
          Study Session Complete
        </p>

        <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)]">
          {summaryHeading}
        </h2>

        <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-[var(--text-muted)]">
          You made it through the deck. Here is how you did.
        </p>

        {/* Score Circle */}
        <div className="my-8 flex justify-center">
          <div
            className="flex h-36 w-36 items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(var(--accent-color) ${percentage * 3.6}deg, var(--bg-secondary) ${percentage * 3.6}deg)`,
            }}
            role="img"
            aria-label={`${percentage}% correct`}
          >
            <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[var(--bg-card)]">
              <span className="font-serif text-4xl font-bold text-[var(--accent-color)]">
                {percentage}%
              </span>

              <span className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                Correct
              </span>
            </div>
          </div>
        </div>

        {/* Score Breakdown */}
        <div className="mb-7 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
            <p className="text-2xl font-bold text-[var(--accent-color)]">
              {correctCount}
            </p>

            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Nailed it
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] p-4">
            <p className="text-2xl font-bold text-[var(--text-primary)]">
              {missedToPractice}
            </p>

            <p className="mt-1 text-xs text-[var(--text-muted)]">
              To practice
            </p>
          </div>
        </div>

        {/* Practice Missed */}
        {missedCount > 0 && (
          <button
            type="button"
            onClick={() => onPracticeMissed(mode)}
            className="mb-3 w-full rounded-xl border border-[var(--gold-color)] bg-[var(--bg-card)] px-5 py-3 text-sm font-bold text-[var(--accent-color)] transition hover:bg-[var(--accent-soft)]"
          >
            ↻ Practice Missed ({missedCount})
          </button>
        )}

        {/* Study Again */}
        <button
          type="button"
          onClick={() => onStudyAgain(mode)}
          className="w-full rounded-xl bg-[var(--accent-color)] px-5 py-3 text-sm font-bold text-[var(--accent-contrast)] shadow-sm transition hover:opacity-90"
        >
          Study Again
        </button>

        {/* Return to Menu */}
        <button
          type="button"
          onClick={onReturnToMenu}
          className="mt-3 w-full rounded-xl border border-[var(--border-color)] px-5 py-3 text-sm font-semibold text-[var(--text-muted)] transition hover:bg-[var(--bg-secondary)]"
        >
          Back to Training Menu
        </button>
      </section>
    </div>
  );
}