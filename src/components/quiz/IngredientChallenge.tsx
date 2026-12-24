import type { Recipe } from '../../types/recipe';
import type { QuizAnswerStatus } from '../../hooks/useQuizSession';

interface IngredientChallengeProps {
  recipe: Recipe;
  options: Recipe[];
  selectedAnswer: string | null;
  answerStatus: QuizAnswerStatus;
  onSelectAnswer: (recipeName: string) => void;
  onCheckAnswer: () => void;
  onNextQuestion: () => void;
}

export default function IngredientChallenge({
  recipe,
  options,
  selectedAnswer,
  answerStatus,
  onSelectAnswer,
  onCheckAnswer,
  onNextQuestion,
}: IngredientChallengeProps) {
  return (
    <section className="overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-lg">
      <div className="h-1 bg-gradient-to-r from-[var(--accent-color)] via-[var(--gold-color)] to-transparent" />

      <div className="space-y-5 p-5 sm:p-7">
        <div className="text-center">
          <span
            className="mb-3 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-3xl"
            aria-hidden="true"
          >
            🥃
          </span>

          <h3 className="font-serif text-xl font-bold text-[var(--text-primary)]">
            Cocktail Specifications
          </h3>

          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Which cocktail uses these ingredients?
          </p>
        </div>

        {/* Ingredients and Measurements */}
        <div className="overflow-hidden rounded-xl border border-[var(--border-color)]">
          {recipe.ingredients.map((ingredient, idx) => (
            <div
              key={`${ingredient.item}-${idx}`}
              className={`flex items-start justify-between gap-3 px-3 py-3 ${
                idx !== recipe.ingredients.length - 1
                  ? 'border-b border-[var(--border-color)]'
                  : ''
              } ${
                idx % 2 === 1
                  ? 'bg-[var(--bg-primary)]/60'
                  : 'bg-[var(--bg-card)]'
              }`}
            >
              <span className="text-sm font-medium text-[var(--text-primary)]">
                {ingredient.item}
              </span>

              <span className="shrink-0 rounded-md bg-[var(--accent-soft)] px-2 py-1 font-mono text-xs font-bold text-[var(--accent-color)]">
                {ingredient.amount}
              </span>
            </div>
          ))}
        </div>

        {!answerStatus && (
          <p className="text-center text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Select the correct cocktail below
          </p>
        )}

        {/* Multiple Choice Answers */}
        <div className="space-y-2">
          {options.map((option) => {
            const isCorrect = option.name === recipe.name;
            const isSelected = selectedAnswer === option.name;

            let optionStyle =
              'border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--gold-color)]';

            if (answerStatus && isCorrect) {
              optionStyle =
                'border-green-500 bg-green-500/10 text-green-700 dark:text-green-400';
            } else if (answerStatus && isSelected && !isCorrect) {
              optionStyle =
                'border-red-500 bg-red-500/10 text-red-700 dark:text-red-400';
            } else if (isSelected) {
              optionStyle =
                'border-[var(--accent-color)] bg-[var(--accent-soft)] text-[var(--accent-color)]';
            }

            return (
              <button
                key={option.name}
                type="button"
                disabled={Boolean(answerStatus)}
                onClick={() => onSelectAnswer(option.name)}
                className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${optionStyle} disabled:cursor-default`}
              >
                <span>{option.name}</span>

                {answerStatus && isCorrect && <span>✓</span>}

                {answerStatus && isSelected && !isCorrect && <span>✕</span>}

                {!answerStatus && isSelected && <span>●</span>}
              </button>
            );
          })}
        </div>

        {/* Answer Feedback */}
        {answerStatus && (
          <div
            className={`rounded-xl border p-4 ${
              answerStatus === 'correct'
                ? 'border-green-500/30 bg-green-500/5'
                : 'border-red-500/30 bg-red-500/5'
            }`}
          >
            <h4
              className={`text-sm font-bold ${
                answerStatus === 'correct'
                  ? 'text-green-700 dark:text-green-400'
                  : 'text-red-700 dark:text-red-400'
              }`}
            >
              {answerStatus === 'correct'
                ? '✓ Correct! Well done.'
                : '✕ Not quite! Keep learning.'}
            </h4>

            <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
              {recipe.name}
            </p>

            <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
              {recipe.method} · {recipe.glass}
            </p>

            <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
              Garnish: {recipe.garnish.join(', ')}
            </p>
          </div>
        )}

        {/* Check Answer / Next Question */}
        {!answerStatus ? (
          <button
            type="button"
            onClick={onCheckAnswer}
            disabled={!selectedAnswer}
            className="w-full rounded-xl bg-[var(--accent-color)] px-5 py-3 text-sm font-bold text-[var(--accent-contrast)] shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Check Answer
          </button>
        ) : (
          <button
            type="button"
            onClick={onNextQuestion}
            className="w-full rounded-xl bg-[var(--accent-color)] px-5 py-3 text-sm font-bold text-[var(--accent-contrast)] shadow-sm transition hover:opacity-90"
          >
            Next Question →
          </button>
        )}
      </div>
    </section>
  );
}