import { Platform } from 'react-native';
import Share from 'react-native-share';
import { buildWorksheetPdfBase64 } from '../domain/buildWorksheetPdf';
import type {
  IWorksheetPdfExporter,
  WorksheetData,
  WorksheetShareResult,
} from '../domain/worksheetModels';

const buildSafeFileName = (studentName: string): string => {
  const cleanName = studentName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_|_$/g, '');

  const base = cleanName ? `KidsMath_${cleanName}` : 'KidsMath_Ficha_Practica';
  return Platform.OS === 'ios' ? `${base}.pdf` : base;
};

export class ReactNativeWorksheetPdfExporter implements IWorksheetPdfExporter {
  async exportAndShare(data: WorksheetData): Promise<WorksheetShareResult> {
    const base64Pdf = await buildWorksheetPdfBase64(data);
    const fileName = buildSafeFileName(data.studentName);

    await Share.open({
      title: 'Compartir ficha de práctica',
      subject: data.title,
      message: `Aquí tienes tu ficha de práctica de KidsMath (${data.exercises.length} ejercicios).`,
      url: `data:application/pdf;base64,${base64Pdf}`,
      type: 'application/pdf',
      filename: fileName,
      useInternalStorage: true,
      failOnCancel: false,
    });

    return { fileName };
  }
}
