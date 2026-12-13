import {
  generateWorksheetData,
  sanitizeWinAnsiText,
} from '../../../src/features/worksheet/domain/generateWorksheet';
import { buildWorksheetPdfBase64 } from '../../../src/features/worksheet/domain/buildWorksheetPdf';
import { PDFDocument } from 'pdf-lib';

describe('Worksheet domain & PDF builder', () => {
  it('should sanitize unicode minus sign for WinAnsi compatibility', () => {
    expect(sanitizeWinAnsiText('9 − 4 = 5')).toBe('9 - 4 = 5');
  });

  it('should distribute exercises across multiple selected categories', () => {
    const data = generateWorksheetData({
      categories: ['suma', 'resta', 'multiplicacion', 'division'],
      difficulty: 'easy',
      count: 12,
      includeAnswerKey: true,
      studentName: 'Sofía',
    });

    expect(data.exercises).toHaveLength(12);
    expect(data.studentName).toBe('Sofía');
    const categoriesPresent = new Set(data.exercises.map(ex => ex.category));
    expect(categoriesPresent.size).toBe(4);
  });

  it('should build a valid PDF without answer key (1 page for 10 exercises)', async () => {
    const data = generateWorksheetData({
      categories: ['suma', 'multiplicacion'],
      difficulty: 'easy',
      count: 10,
      includeAnswerKey: false,
      studentName: 'Mateo',
    });

    const base64 = await buildWorksheetPdfBase64(data);
    expect(base64.length).toBeGreaterThan(200);

    const loaded = await PDFDocument.load(base64);
    expect(loaded.getPageCount()).toBe(1);
  });

  it('should include an extra answer key page when includeAnswerKey is true', async () => {
    const data = generateWorksheetData({
      categories: ['comparacion', 'division', 'resta'],
      difficulty: 'medium',
      count: 10,
      includeAnswerKey: true,
      studentName: '',
    });

    const base64 = await buildWorksheetPdfBase64(data);
    const loaded = await PDFDocument.load(base64);
    expect(loaded.getPageCount()).toBe(2);
  });

  it('should paginate cleanly for 20 vertical 3-digit exercises and place vertical multiplications at the end', async () => {
    const data = generateWorksheetData({
      categories: ['suma', 'resta', 'multiplicacion'],
      difficulty: 'expert',
      count: 18,
      includeAnswerKey: true,
      studentName: 'Lucía',
    });

    const firstMultIdx = data.exercises.findIndex(
      ex => ex.category === 'multiplicacion',
    );
    const lastNonMultIdx = data.exercises
      .map(ex => ex.category)
      .reduce((acc, cat, i) => (cat !== 'multiplicacion' ? i : acc), -1);

    expect(firstMultIdx).toBeGreaterThan(lastNonMultIdx);

    const base64 = await buildWorksheetPdfBase64(data);
    const loaded = await PDFDocument.load(base64);
    expect(loaded.getPageCount()).toBeGreaterThanOrEqual(3);
  });
});
