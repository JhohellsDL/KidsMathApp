import { DivisionGenerator } from '../../src/domain/generators/DivisionGenerator';

describe('DivisionGenerator', () => {
  let generator: DivisionGenerator;

  beforeEach(() => {
    generator = new DivisionGenerator();
  });

  it('should always generate exact integer divisions for easy level', () => {
    const exercises = generator.generate({ count: 10, minNumber: 1, maxNumber: 10 });

    expect(exercises).toHaveLength(10);
    exercises.forEach(ex => {
      expect(ex.category).toBe('division');
      expect(ex.operatorSymbol).toBe('÷');
      expect(ex.layout).toBe('horizontal');
      expect(ex.operand1).toBeDefined();
      expect(ex.operand2).toBeDefined();
      expect(ex.operand2!).toBeGreaterThan(0);
      expect(ex.operand1! % ex.operand2!).toBe(0);
      expect(ex.correctAnswer).toBe(ex.operand1! / ex.operand2!);
      expect(ex.options).toHaveLength(4);
      expect(new Set(ex.options).size).toBe(4);
      expect(ex.options).toContain(ex.correctAnswer);
      ex.options.forEach(opt => expect(opt).toBeGreaterThan(0));
    });
  });

  it('should generate exact horizontal divisions for expert level', () => {
    const exercises = generator.generate({ count: 5, minNumber: 100, maxNumber: 999 });

    expect(exercises).toHaveLength(5);
    exercises.forEach(ex => {
      expect(ex.category).toBe('division');
      expect(ex.layout).toBe('horizontal');
      expect(ex.operand1! % ex.operand2!).toBe(0);
      expect(ex.correctAnswer).toBe(ex.operand1! / ex.operand2!);
      expect(ex.options).toHaveLength(4);
      expect(ex.options).toContain(ex.correctAnswer);
    });
  });
});
