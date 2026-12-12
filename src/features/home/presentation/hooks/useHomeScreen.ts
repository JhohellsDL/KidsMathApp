import { useState, useCallback } from 'react';
import { useGameStore } from '../../../../state/gameStore';
import { useProgressStore } from '../../../../state/progressStore';
import { GenerateExercisesUseCase } from '../../../../domain/usecases/generateExercises';
import { ExerciseCategory } from '../../../../domain/models/Exercise';
import { DifficultyLevel } from '../../../../domain/models/Progress';
import { DIFFICULTY_CONFIG, getDifficultyLabel } from '../homeConstants';

const defaultExerciseGenerator = new GenerateExercisesUseCase();

export const useHomeScreen = (
  exerciseGenerator: Pick<GenerateExercisesUseCase, 'execute'> = defaultExerciseGenerator,
) => {
  const totalPoints = useGameStore(state => state.totalPoints);
  const resetGame = useGameStore(state => state.resetGame);
  const startGameInStore = useGameStore(state => state.startGame);
  const startSession = useProgressStore(state => state.startSession);

  const [selectedCategory, setSelectedCategory] =
    useState<ExerciseCategory>('suma');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('easy');
  const [exerciseCount, setExerciseCount] = useState<number>(10);
  const [isSettingsVisible, setIsSettingsVisible] = useState(false);

  const handleStartGame = useCallback(
    (onSuccess: () => void) => {
      resetGame();

      const { minNumber, maxNumber } = DIFFICULTY_CONFIG[difficulty];
      const exercises = exerciseGenerator.execute(
        exerciseCount,
        minNumber,
        maxNumber,
        selectedCategory,
      );

      startSession(selectedCategory, difficulty);
      startGameInStore(exercises, selectedCategory);
      onSuccess();
    },
    [
      difficulty,
      exerciseCount,
      exerciseGenerator,
      resetGame,
      selectedCategory,
      startGameInStore,
      startSession,
    ],
  );

  return {
    totalPoints,
    selectedCategory,
    setSelectedCategory,
    difficulty,
    setDifficulty,
    exerciseCount,
    setExerciseCount,
    isSettingsVisible,
    setIsSettingsVisible,
    difficultyLabel: getDifficultyLabel(difficulty),
    handleStartGame,
  };
};
