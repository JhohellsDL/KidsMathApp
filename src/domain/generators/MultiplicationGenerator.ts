import { Exercise, ExerciseGeneratorConfig } from '../models/Exercise';
import { IExerciseGenerator, getRandomNumber } from './types';

export class MultiplicationGenerator implements IExerciseGenerator {
  generate(config?: ExerciseGeneratorConfig): Exercise<number>[] {
    const count = config?.count ?? 10;
    const minNumber = config?.minNumber ?? 1;
    const maxNumber = config?.maxNumber ?? 10;

    const { factor1Min, factor1Max, factor2Min, factor2Max, isVertical } =
      this.resolveRanges(minNumber, maxNumber);

    const exercises: Exercise<number>[] = [];
    const usedPairs = new Set<string>();

    let id = 1;
    let attempts = 0;
    const maxAttempts = count * 25;

    while (exercises.length < count && attempts < maxAttempts) {
      attempts++;
      const num1 = getRandomNumber(factor1Min, factor1Max);
      const num2 = getRandomNumber(factor2Min, factor2Max);
      const key = `${num1}x${num2}`;

      if (usedPairs.has(key)) {
        continue;
      }
      usedPairs.add(key);

      const correctAnswer = num1 * num2;
      const options = this.generateOptions(correctAnswer, num1, num2);
      const difficulty = isVertical
        ? 4
        : maxNumber <= 10
          ? 1
          : maxNumber <= 20
            ? 2
            : 3;

      exercises.push({
        id: id++,
        question: isVertical
          ? 'Resuelve la multiplicación en tu cuaderno:'
          : `¿Cuánto es ${num1} × ${num2}?`,
        subtext: isVertical ? 'Escribe el resultado' : 'Calcula la multiplicación',
        correctAnswer,
        options,
        category: 'multiplicacion',
        difficulty,
        operand1: num1,
        operand2: num2,
        operatorSymbol: '×',
        layout: isVertical ? 'vertical' : 'horizontal',
        explanation: `${num1} × ${num2} = ${correctAnswer}`,
      });
    }

    return exercises;
  }

  private resolveRanges(minNumber: number, maxNumber: number) {
    if (minNumber >= 100) {
      return {
        factor1Min: 100,
        factor1Max: 299,
        factor2Min: 2,
        factor2Max: 9,
        isVertical: true,
      };
    }
    if (maxNumber <= 10) {
      return {
        factor1Min: 1,
        factor1Max: 5,
        factor2Min: 1,
        factor2Max: 10,
        isVertical: false,
      };
    }
    if (maxNumber <= 20) {
      return {
        factor1Min: 2,
        factor1Max: 10,
        factor2Min: 2,
        factor2Max: 10,
        isVertical: false,
      };
    }
    return {
      factor1Min: 2,
      factor1Max: 12,
      factor2Min: 2,
      factor2Max: 12,
      isVertical: false,
    };
  }

  private generateOptions(
    correctAnswer: number,
    num1: number,
    num2: number,
  ): number[] {
    const options = new Set<number>();
    options.add(correctAnswer);

    const offsets = [
      num1,
      -num1,
      num2,
      -num2,
      1,
      -1,
      2,
      -2,
      10,
      -10,
    ];

    let attempts = 0;
    while (options.size < 4 && attempts < 50) {
      attempts++;
      const randomOffset = offsets[Math.floor(Math.random() * offsets.length)];
      const candidate = correctAnswer + randomOffset;

      if (candidate > 0 && candidate !== correctAnswer) {
        options.add(candidate);
      }
    }

    let fallbackOffset = 1;
    while (options.size < 4) {
      const candidate = correctAnswer + fallbackOffset;
      if (!options.has(candidate)) {
        options.add(candidate);
      }
      fallbackOffset++;
    }

    return Array.from(options).sort(() => Math.random() - 0.5);
  }
}
