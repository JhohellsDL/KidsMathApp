import { Exercise } from '../../../domain/models/Exercise';
import { GenerateExercisesUseCase } from '../../../domain/usecases/generateExercises';
import { DIFFICULTY_CONFIG } from '../../home/presentation/homeConstants';
import type {
  PrintableExercise,
  WorksheetConfig,
  WorksheetData,
} from './worksheetModels';

const defaultGenerator = new GenerateExercisesUseCase();

export const sanitizeWinAnsiText = (value: string): string => {
  return value
    .replace(/\u2212/g, '-') // signo menos matemático -> guión ASCII
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, '')
    .trim();
};

export const formatExerciseForPrint = (
  exercise: Exercise,
  index: number,
): PrintableExercise => {
  const rawOperator = exercise.operatorSymbol ?? '+';
  const operatorSymbol = sanitizeWinAnsiText(rawOperator);
  const answer = sanitizeWinAnsiText(String(exercise.correctAnswer));

  if (exercise.category === 'comparacion') {
    return {
      index,
      expression: `${exercise.operand1 ?? ''}   [   ]   ${exercise.operand2 ?? ''}`,
      answer,
      isVertical: false,
      isVerticalMultiplication: false,
      isComparison: true,
      operand1: exercise.operand1,
      operand2: exercise.operand2,
    };
  }

  if (exercise.layout === 'vertical') {
    return {
      index,
      expression: `${exercise.operand1 ?? ''} ${operatorSymbol} ${exercise.operand2 ?? ''}`,
      answer,
      isVertical: true,
      isVerticalMultiplication: exercise.category === 'multiplicacion',
      isComparison: false,
      operand1: exercise.operand1,
      operand2: exercise.operand2,
      operatorSymbol,
    };
  }

  const usesSubtext =
    exercise.category === 'anterior_posterior' ||
    exercise.category === 'suma_incompleta' ||
    exercise.category === 'resta_incompleta';

  const rawExpression = usesSubtext
    ? exercise.subtext ?? exercise.question
    : `${exercise.operand1 ?? ''} ${operatorSymbol} ${exercise.operand2 ?? ''} = ____`;

  return {
    index,
    expression: sanitizeWinAnsiText(rawExpression),
    answer,
    isVertical: false,
    isVerticalMultiplication: false,
    isComparison: false,
    operand1: exercise.operand1,
    operand2: exercise.operand2,
    operatorSymbol,
  };
};

export const generateWorksheetData = (
  config: WorksheetConfig,
  generator: Pick<GenerateExercisesUseCase, 'execute'> = defaultGenerator,
  now: Date = new Date(),
): WorksheetData => {
  const activeCategories =
    config.categories.length > 0 ? config.categories : (['suma'] as const);
  const diffConfig = DIFFICULTY_CONFIG[config.difficulty];
  const totalCount = Math.max(1, config.count);

  const basePerCategory = Math.floor(totalCount / activeCategories.length);
  const remainder = totalCount % activeCategories.length;

  const collected: Exercise[] = [];

  activeCategories.forEach((category, idx) => {
    const sliceCount = basePerCategory + (idx < remainder ? 1 : 0);
    if (sliceCount <= 0) return;

    const batch = generator.execute(
      sliceCount,
      diffConfig.minNumber,
      diffConfig.maxNumber,
      category,
    );
    collected.push(...batch);
  });

  const shuffle = <T,>(list: T[]) => [...list].sort(() => Math.random() - 0.5);

  const horizontalExercises = collected.filter(ex => ex.layout !== 'vertical');
  const verticalAddSub = collected.filter(
    ex => ex.layout === 'vertical' && ex.category !== 'multiplicacion',
  );
  const verticalMultiplications = collected.filter(
    ex => ex.layout === 'vertical' && ex.category === 'multiplicacion',
  );

  // Multiplicaciones verticales al final para darles filas más altas y orden visual
  const ordered = [
    ...(activeCategories.length > 1
      ? shuffle(horizontalExercises)
      : horizontalExercises),
    ...(activeCategories.length > 1 ? shuffle(verticalAddSub) : verticalAddSub),
    ...verticalMultiplications,
  ];

  const exercises = ordered.map((ex, idx) => ({
    ...ex,
    id: idx + 1,
  }));

  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();

  return {
    title: 'KidsMath - Ficha de Practica',
    subtitle: `${diffConfig.label}  |  ${exercises.length} ejercicios`,
    studentName: sanitizeWinAnsiText(config.studentName),
    createdAtLabel: `${day}/${month}/${year}`,
    difficultyLabel: sanitizeWinAnsiText(diffConfig.label),
    exercises,
    includeAnswerKey: config.includeAnswerKey,
  };
};
