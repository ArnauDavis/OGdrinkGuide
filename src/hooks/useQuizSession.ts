import { useState } from 'react';
import type { Recipe, TrainingMode } from '../types/recipe';

export type QuizAnswerStatus = 'correct' | 'incorrect' | null;

const shuffle = <T,>(items: T[]): T[] => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const generateIngredientOptions = (
  targetRecipe: Recipe,
  sourceDeck: Recipe[]
): Recipe[] => {
  const distractors = shuffle(
    sourceDeck.filter((item) => item.id !== targetRecipe.id)
  ).slice(0, 3);

  return shuffle([targetRecipe, ...distractors]);
};

export function useQuizSession(allRecipes: Recipe[]) {
  const [mode, setMode] = useState<TrainingMode>('menu');
  const [deck, setDeck] = useState<Recipe[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const [score, setScore] = useState({ correct: 0, studied: 0 });
  const [isFinished, setIsFinished] = useState(false);

  // Ingredient Challenge state
  const [options, setOptions] = useState<Recipe[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answerStatus, setAnswerStatus] = useState<QuizAnswerStatus>(null);

  // Missed recipes pool
  const [missedRecipes, setMissedRecipes] = useState<Recipe[]>([]);

  const currentRecipe = deck[currentIndex] ?? null;

  const recordMissedRecipe = (recipe: Recipe) => {
    setMissedRecipes((prev) =>
      prev.some((item) => item.id === recipe.id) ? prev : [...prev, recipe]
    );
  };

  const startSession = (
    selectedMode: Exclude<TrainingMode, 'menu'>,
    practiceOnly = false
  ) => {
    const source = practiceOnly ? missedRecipes : allRecipes;
    if (source.length === 0) return;

    const newDeck = shuffle(source);

    setMode(selectedMode);
    setDeck(newDeck);
    setCurrentIndex(0);
    setIsFlipped(false);
    setScore({ correct: 0, studied: 0 });
    setIsFinished(false);
    setSelectedAnswer(null);
    setAnswerStatus(null);

    if (practiceOnly) {
      setMissedRecipes([]);
    }

    if (selectedMode === 'ingredients') {
      setOptions(generateIngredientOptions(newDeck[0], allRecipes));
    } else {
      setOptions([]);
    }
  };

  const goToNextCard = () => {
    const nextIndex = currentIndex + 1;

    if (nextIndex >= deck.length) {
      setIsFinished(true);
      return;
    }

    setCurrentIndex(nextIndex);
    setIsFlipped(false);
    setSelectedAnswer(null);
    setAnswerStatus(null);

    if (mode === 'ingredients') {
      setOptions(generateIngredientOptions(deck[nextIndex], allRecipes));
    }
  };

  const handleFlashcardAnswer = (passed: boolean) => {
    if (!currentRecipe) return;

    setScore((prev) => ({
      correct: prev.correct + (passed ? 1 : 0),
      studied: prev.studied + 1,
    }));

    if (!passed) {
      recordMissedRecipe(currentRecipe);
    }

    goToNextCard();
  };

  const submitIngredientAnswer = () => {
    if (!currentRecipe || !selectedAnswer || answerStatus) return;

    const passed = selectedAnswer === currentRecipe.name;
    setAnswerStatus(passed ? 'correct' : 'incorrect');

    setScore((prev) => ({
      correct: prev.correct + (passed ? 1 : 0),
      studied: prev.studied + 1,
    }));

    if (!passed) {
      recordMissedRecipe(currentRecipe);
    }
  };

  const returnToMenu = () => {
    setMode('menu');
    setIsFinished(false);
    setIsFlipped(false);
    setSelectedAnswer(null);
    setAnswerStatus(null);
  };

  const percentage =
    score.studied > 0 ? Math.round((score.correct / score.studied) * 100) : 0;

  const progress =
    deck.length > 0 ? ((currentIndex + 1) / deck.length) * 100 : 0;

  return {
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
  };
}