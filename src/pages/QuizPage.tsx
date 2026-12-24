import recipesData from '../data/recipes';
import type { Recipe } from '../types/recipe';
import { useQuizSession } from '../hooks/useQuizSession';
import TrainingMenu from '../components/quiz/TrainingMenu';
import SessionHeader from '../components/quiz/SessionHeader';
import FlashcardDeck from '../components/quiz/FlashcardDeck';
import IngredientChallenge from '../components/quiz/IngredientChallenge';
import SessionSummary from '../components/quiz/SessionSummary';

interface QuizPageProps {
  onBackToCatalog: () => void;
}

export default function QuizPage({ onBackToCatalog }: QuizPageProps) {
  const allRecipes = recipesData as Recipe[];

  const {
    mode,
    deck,
    currentIndex,
    currentRecipe,
    isFlipped,
    setIsFlipped,
    score,
    percentage,
    progress,
    isFinished,
    options,
    selectedAnswer,
    setSelectedAnswer,
    answerStatus,
    missedRecipes,
    startSession,
    goToNextCard,
    handleFlashcardAnswer,
    submitIngredientAnswer,
    returnToMenu,
  } = useQuizSession(allRecipes);

  if (mode === 'menu') {
    return (
      <TrainingMenu
        missedCount={missedRecipes.length}
        onStartSession={(selectedMode, practiceOnly = false) =>
          startSession(selectedMode, practiceOnly)
        }
      />
    );
  }

  if (isFinished) {
    return (
      <SessionSummary
        mode={mode}
        percentage={percentage}
        correctCount={score.correct}
        studiedCount={score.studied}
        missedCount={missedRecipes.length}
        onPracticeMissed={(selectedMode) => startSession(selectedMode, true)}
        onStudyAgain={(selectedMode) => startSession(selectedMode, false)}
        onReturnToMenu={returnToMenu}
      />
    );
  }

  if (!currentRecipe) {
    return null;
  }

  const isFlashcards = mode === 'flashcards';

  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 pb-10 pt-5 sm:px-6 sm:pt-7">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={returnToMenu}
          className="text-xs font-semibold text-[var(--accent-color)] hover:underline"
        >
          ← Training Menu
        </button>

        <button
          type="button"
          onClick={onBackToCatalog}
          className="text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        >
          Back to Catalog
        </button>
      </div>

      <SessionHeader
        eyebrow={isFlashcards ? 'Flashcard Deck' : 'Ingredient Challenge'}
        title={isFlashcards ? 'Classic Flashcards' : 'Ingredient Challenge'}
        subtitle={
          isFlashcards
            ? 'Test your memory — tap the card to reveal specifications.'
            : 'Match the recipe specifications to the right cocktail.'
        }
        itemLabel={isFlashcards ? 'Card' : 'Question'}
        currentIndex={currentIndex}
        totalItems={deck.length}
        progress={progress}
        correctCount={score.correct}
        studiedCount={score.studied}
      />

      {isFlashcards ? (
        <FlashcardDeck
          recipe={currentRecipe}
          isFlipped={isFlipped}
          onFlipChange={setIsFlipped}
          onAnswer={handleFlashcardAnswer}
        />
      ) : (
        <IngredientChallenge
          recipe={currentRecipe}
          options={options}
          selectedAnswer={selectedAnswer}
          answerStatus={answerStatus}
          onSelectAnswer={setSelectedAnswer}
          onCheckAnswer={submitIngredientAnswer}
          onNextQuestion={goToNextCard}
        />
      )}
    </div>
  );
}