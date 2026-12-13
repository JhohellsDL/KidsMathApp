import { useState, useMemo, useCallback } from 'react';
import { ExerciseCategory } from '../../../../domain/models/Exercise';
import { DifficultyLevel } from '../../../../domain/models/Progress';
import {
  formatExerciseForPrint,
  generateWorksheetData,
  sanitizeWinAnsiText,
} from '../../domain/generateWorksheet';
import type {
  IWorksheetPdfExporter,
  WorksheetData,
} from '../../domain/worksheetModels';
import { defaultWorksheetPdfExporter } from '../../dependencies';

export const WORKSHEET_COUNT_OPTIONS = [10, 20, 30] as const;

export const useWorksheetScreen = (
  exporter: IWorksheetPdfExporter = defaultWorksheetPdfExporter,
) => {
  const [selectedCategories, setSelectedCategories] = useState<
    ExerciseCategory[]
  >(['suma', 'resta']);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('easy');
  const [count, setCount] = useState<number>(10);
  const [includeAnswerKey, setIncludeAnswerKey] = useState<boolean>(true);
  const [studentName, setStudentName] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isPreviewModalVisible, setIsPreviewModalVisible] =
    useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [previewSeed, setPreviewSeed] = useState<number>(0);

  const toggleCategory = useCallback((category: ExerciseCategory) => {
    setSelectedCategories(prev => {
      if (prev.includes(category)) {
        if (prev.length === 1) return prev;
        return prev.filter(item => item !== category);
      }
      return [...prev, category];
    });
  }, []);

  const refreshPreview = useCallback(() => {
    setPreviewSeed(prev => prev + 1);
  }, []);

  // Genera los ejercicios base; cambiar nombre o solucionario no regenera los ejercicios
  const baseWorksheet = useMemo(() => {
    void previewSeed;
    return generateWorksheetData({
      categories: selectedCategories,
      difficulty,
      count,
      includeAnswerKey: true,
      studentName: '',
    });
  }, [selectedCategories, difficulty, count, previewSeed]);

  const worksheetData: WorksheetData = useMemo(
    () => ({
      ...baseWorksheet,
      studentName: sanitizeWinAnsiText(studentName),
      includeAnswerKey,
    }),
    [baseWorksheet, studentName, includeAnswerKey],
  );

  const printableItems = useMemo(
    () =>
      worksheetData.exercises.map((ex, idx) =>
        formatExerciseForPrint(ex, idx + 1),
      ),
    [worksheetData.exercises],
  );

  const handleGenerateAndShare = useCallback(async () => {
    if (isGenerating) return;
    setErrorMessage(null);
    setIsGenerating(true);

    try {
      await exporter.exportAndShare(worksheetData);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'No se pudo generar el PDF. Inténtalo de nuevo.';
      setErrorMessage(msg);
    } finally {
      setIsGenerating(false);
    }
  }, [exporter, isGenerating, worksheetData]);

  return {
    selectedCategories,
    toggleCategory,
    difficulty,
    setDifficulty,
    count,
    setCount,
    includeAnswerKey,
    setIncludeAnswerKey,
    studentName,
    setStudentName,
    isGenerating,
    isPreviewModalVisible,
    setIsPreviewModalVisible,
    errorMessage,
    clearError: () => setErrorMessage(null),
    worksheetData,
    printableItems,
    refreshPreview,
    handleGenerateAndShare,
  };
};
