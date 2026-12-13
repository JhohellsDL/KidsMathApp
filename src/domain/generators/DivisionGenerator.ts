import { Exercise, ExerciseGeneratorConfig } from '../models/Exercise';
import { IExerciseGenerator, getRandomNumber } from './types';

export class DivisionGenerator implements IExerciseGenerator {
  generate(config?: ExerciseGeneratorConfig): Exercise<number>[] {
    const count = config?.count ?? 10;
    const minNumber = config?.minNumber ?? 1;
    const maxNumber = config?.maxNumber ?? 10;

    const { divisorMin, divisorMax, quotientMin, quotientMax } =
      this.resolveRanges(minNumber, maxNumber);

    const exercises: Exercise<number>[] = [];
    const usedPairs = new Set<string>();

    let id = 1;
    let attempts = 0;
    const maxAttempts = count * 25;

    while (exercises.length < count && attempts < maxAttempts) {
      attempts++;
      const divisor = getRandomNumber(divisorMin, divisorMax);
      const quotient = getRandomNumber(quotientMin, quotientMax);
      const dividend = divisor * quotient;

      const key = `${dividend}/${divisor}`;
      if (usedPairs.has(key)) {
        continue;
      }
      usedPairs.add(key);

      const options = this.generateOptions(quotient);
      const difficulty =
        minNumber >= 100 ? 4 : maxNumber <= 10 ? 1 : maxNumber <= 20 ? 2 : 3;

      exercises.push({
        id: id++,
        question: `¿Cuánto es ${dividend} ÷ ${divisor}?`,
        subtext: 'Calcula la división exacta',
        correctAnswer: quotient,
        options,
        category: 'division',
        difficulty,
        operand1: dividend,
        operand2: divisor,
        operatorSymbol: '÷',
        layout: 'horizontal',
        explanation: `${dividend} ÷ ${divisor} = ${quotient} (porque ${divisor} × ${quotient} = ${dividend})`,
      });
    }

    return exercises;
  }

  private resolveRanges(minNumber: number, maxNumber: number) {
    if (minNumber >= 100) {
      return {
        divisorMin: 2,
        divisorMax: 9,
        quotientMin: 12,
        quotientMax: 99,
      };
    }
    if (maxNumber <= 10) {
      return {
        divisorMin: 2,
        divisorMax: 5,
        quotientMin: 1,
        quotientMax: 10,
      };
    }
    if (maxNumber <= 20) {
      return {
        divisorMin: 2,
        divisorMax: 10,
        quotientMin: 1,
        quotientMax: 10,
      };
    }
    return {
      divisorMin: 2,
      divisorMax: 12,
      quotientMin: 2,
      quotientMax: 12,
    };
  }

  private generateOptions(correctAnswer: number): number[] {
    const options = new Set<number>();
    options.add(correctAnswer);

    const offsets =
      correctAnswer >= 20
        ? [-10, 10, -5, 5, -2, 2, -1, 1]
        : [-3, -2, -1, 1, 2, 3, 4];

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
