import { ReactNativeWorksheetPdfExporter } from './data/pdfWorksheetService';
import type { IWorksheetPdfExporter } from './domain/worksheetModels';

export const defaultWorksheetPdfExporter: IWorksheetPdfExporter =
  new ReactNativeWorksheetPdfExporter();
