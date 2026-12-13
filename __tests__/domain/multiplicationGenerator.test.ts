import { MultiplicationGenerator } from '../../src/domain/generators/MultiplicationGenerator';

describe('MultiplicationGenerator', () => {
  let generator: MultiplicationGenerator;

  beforeEach(() => {
    generator = new MultiplicationGenerator();
  });

  it('should generate valid multiplication exercises for easy level', () => {
    const exercises = generator.generate({ count: 10, minNumber: 1, maxNumber: 10 });

    expect(exercises).toHaveLength(10);
    exercises.forEach(ex => {
      expect(ex.category).toBe('multiplicacion');
      expect(ex.operatorSymbol).toBe('×');
      expect(ex.layout).toBe('horizontal');
      expect(ex.operand1).toBeDefined();
      expect(ex.operand2).toBeDefined();
      expect(ex.correctAnswer).toBe(ex.operand1! * ex.operand2!);
      expect(ex.options).toHaveLength(4);
      expect(new Set(ex.options).size).toBe(4);
      expect(ex.options).toContain(ex.correctAnswer);
      ex.options.forEach(opt => expect(opt).toBeGreaterThan(0));
    });
  });

  it('should generate vertical multiplication exercises for expert level', () => {
    const exercises = generator.generate({ count: 5, minNumber: 100, maxNumber: 999 });

    expect(exercises).toHaveLength(5);
    exercises.forEach(ex => {
      expect(ex.category).toBe('multiplicacion');
      expect(ex.layout).toBe('vertical');
      expect(ex.operand1).toBeGreaterThanOrEqual(100);
      expect(ex.operand2).toBeGreaterThanOrEqual(2);
      expect(ex.operand2).toBeLessThanOrEqual(9);
      expect(ex.correctAnswer).toBe(ex.operand1! * ex.operand2!);
      expect(ex.options).toHaveLength(4);
      expect(ex.options).toContain(ex.correctAnswer);
    });
  });
});
