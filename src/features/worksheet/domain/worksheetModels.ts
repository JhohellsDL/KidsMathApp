import { Exercise, ExerciseCategory } from '../../../domain/models/Exercise';
import { DifficultyLevel } from '../../../domain/models/Progress';

export interface WorksheetConfig {
  categories: ExerciseCategory[];
  difficulty: DifficultyLevel;
  count: number;
  includeAnswerKey: boolean;
  studentName: string;
}

export interface WorksheetData {
  title: string;
  subtitle: string;
  studentName: string;
  createdAtLabel: string;
  difficultyLabel: string;
  exercises: Exercise[];
  includeAnswerKey: boolean;
}

export interface PrintableExercise {
  index: number;
  expression: string;
  answer: string;
  isVertical: boolean;
  isVerticalMultiplication: boolean;
  isComparison: boolean;
  operand1?: number;
  operand2?: number;
  operatorSymbol?: string;
}

export interface WorksheetShareResult {
  fileName: string;
}

export interface IWorksheetPdfExporter {
  exportAndShare(data: WorksheetData): Promise<WorksheetShareResult>;
}
