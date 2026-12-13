import { PDFDocument, StandardFonts, rgb, type PDFPage } from 'pdf-lib';
import {
  formatExerciseForPrint,
  sanitizeWinAnsiText,
} from './generateWorksheet';
import type { PrintableExercise, WorksheetData } from './worksheetModels';

const PAGE_WIDTH = 595.28; // A4
const PAGE_HEIGHT = 841.89;
const MARGIN_X = 40;
const BOTTOM_MARGIN = 46;
const COL_GAP = 16;
const COL_WIDTH = (PAGE_WIDTH - MARGIN_X * 2 - COL_GAP) / 2;

const BRAND_PURPLE = rgb(0.42, 0.36, 0.91);
const BRAND_LIGHT = rgb(0.95, 0.94, 1);
const BORDER_COLOR = rgb(0.86, 0.84, 0.96);
const TEXT_DARK = rgb(0.12, 0.11, 0.29);
const TEXT_MUTED = rgb(0.45, 0.44, 0.56);
const WHITE = rgb(1, 1, 1);

export const buildWorksheetPdfBase64 = async (
  data: WorksheetData,
): Promise<string> => {
  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const printable = data.exercises.map((ex, idx) =>
    formatExerciseForPrint(ex, idx + 1),
  );

  const drawHeader = (page: PDFPage, isFirstPage: boolean) => {
    const headerHeight = isFirstPage ? 78 : 48;
    const headerY = PAGE_HEIGHT - MARGIN_X - headerHeight;

    page.drawRectangle({
      x: MARGIN_X,
      y: headerY,
      width: PAGE_WIDTH - MARGIN_X * 2,
      height: headerHeight,
      color: BRAND_PURPLE,
    });

    page.drawText(sanitizeWinAnsiText(data.title), {
      x: MARGIN_X + 18,
      y: headerY + headerHeight - 28,
      size: isFirstPage ? 18 : 14,
      font: fontBold,
      color: WHITE,
    });

    page.drawText(sanitizeWinAnsiText(data.subtitle), {
      x: MARGIN_X + 18,
      y: headerY + headerHeight - (isFirstPage ? 48 : 38),
      size: 10,
      font: fontRegular,
      color: rgb(0.9, 0.89, 1),
    });

    if (!isFirstPage) {
      return headerY - 18;
    }

    const infoY = headerY - 26;
    const studentLabel = data.studentName
      ? `Nombre: ${data.studentName}`
      : 'Nombre: _______________________________';

    page.drawText(studentLabel, {
      x: MARGIN_X,
      y: infoY,
      size: 11,
      font: fontBold,
      color: TEXT_DARK,
    });

    page.drawText(`Fecha: ${data.createdAtLabel}`, {
      x: PAGE_WIDTH - MARGIN_X - 115,
      y: infoY,
      size: 11,
      font: fontRegular,
      color: TEXT_MUTED,
    });

    page.drawLine({
      start: { x: MARGIN_X, y: infoY - 10 },
      end: { x: PAGE_WIDTH - MARGIN_X, y: infoY - 10 },
      thickness: 1,
      color: BORDER_COLOR,
    });

    return infoY - 26;
  };

  const drawExerciseCard = (
    page: PDFPage,
    item: PrintableExercise,
    x: number,
    topY: number,
    cardHeight: number,
  ) => {
    const y = topY - cardHeight;

    page.drawRectangle({
      x,
      y,
      width: COL_WIDTH,
      height: cardHeight,
      color: WHITE,
      borderColor: BORDER_COLOR,
      borderWidth: 1,
    });

    // Badge de número
    page.drawRectangle({
      x: x + 10,
      y: topY - 24,
      width: 22,
      height: 16,
      color: BRAND_LIGHT,
    });
    page.drawText(`${item.index}`, {
      x: x + (item.index >= 10 ? 15 : 18),
      y: topY - 20,
      size: 9,
      font: fontBold,
      color: BRAND_PURPLE,
    });

    if (item.isVertical && item.operand1 !== undefined && item.operand2 !== undefined) {
      const rightX = x + COL_WIDTH - 44;
      const op1Text = String(item.operand1);
      const op2Text = String(item.operand2);
      const op1Width = fontBold.widthOfTextAtSize(op1Text, 18);
      const op2Width = fontBold.widthOfTextAtSize(op2Text, 18);

      // Espacio superior extra para anotar llevadas y amplio espacio inferior para resolver
      page.drawText(op1Text, {
        x: rightX - op1Width,
        y: topY - 38,
        size: 18,
        font: fontBold,
        color: TEXT_DARK,
      });

      page.drawText(item.operatorSymbol ?? '+', {
        x: rightX - Math.max(op1Width, op2Width) - 24,
        y: topY - 60,
        size: 18,
        font: fontBold,
        color: BRAND_PURPLE,
      });

      page.drawText(op2Text, {
        x: rightX - op2Width,
        y: topY - 60,
        size: 18,
        font: fontBold,
        color: TEXT_DARK,
      });

      page.drawLine({
        start: { x: rightX - 72, y: topY - 68 },
        end: { x: rightX + 8, y: topY - 68 },
        thickness: 1.5,
        color: TEXT_DARK,
      });
      return;
    }

    if (item.isComparison && item.operand1 !== undefined && item.operand2 !== undefined) {
      const centerX = x + COL_WIDTH / 2;
      const boxSize = 24;
      const leftText = String(item.operand1);
      const rightText = String(item.operand2);
      const leftW = fontBold.widthOfTextAtSize(leftText, 17);

      page.drawText(leftText, {
        x: centerX - boxSize / 2 - 14 - leftW,
        y: y + cardHeight / 2 - 6,
        size: 17,
        font: fontBold,
        color: TEXT_DARK,
      });

      page.drawRectangle({
        x: centerX - boxSize / 2,
        y: y + cardHeight / 2 - boxSize / 2,
        width: boxSize,
        height: boxSize,
        color: BRAND_LIGHT,
        borderColor: BRAND_PURPLE,
        borderWidth: 1.2,
      });

      page.drawText(rightText, {
        x: centerX + boxSize / 2 + 14,
        y: y + cardHeight / 2 - 6,
        size: 17,
        font: fontBold,
        color: TEXT_DARK,
      });
      return;
    }

    const fontSize = item.expression.length > 18 ? 14 : 17;
    page.drawText(item.expression, {
      x: x + 42,
      y: y + cardHeight / 2 - 6,
      size: fontSize,
      font: fontBold,
      color: TEXT_DARK,
    });
  };

  let page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let cursorY = drawHeader(page, true);

  for (let i = 0; i < printable.length; i += 2) {
    const leftItem = printable[i];
    const rightItem = printable[i + 1];
    const rowHasVerticalMult =
      leftItem.isVerticalMultiplication ||
      Boolean(rightItem?.isVerticalMultiplication);
    const rowHasVertical =
      leftItem.isVertical || Boolean(rightItem?.isVertical);
    const cardHeight = rowHasVerticalMult ? 148 : rowHasVertical ? 118 : 58;
    const rowGap = 12;

    if (cursorY - cardHeight < BOTTOM_MARGIN) {
      page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
      cursorY = drawHeader(page, false);
    }

    drawExerciseCard(page, leftItem, MARGIN_X, cursorY, cardHeight);
    if (rightItem) {
      drawExerciseCard(
        page,
        rightItem,
        MARGIN_X + COL_WIDTH + COL_GAP,
        cursorY,
        cardHeight,
      );
    }

    cursorY -= cardHeight + rowGap;
  }

  // Hoja de respuestas opcional (página separada)
  if (data.includeAnswerKey) {
    let ansPage = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
    const headerY = PAGE_HEIGHT - MARGIN_X - 52;

    ansPage.drawRectangle({
      x: MARGIN_X,
      y: headerY,
      width: PAGE_WIDTH - MARGIN_X * 2,
      height: 52,
      color: BRAND_PURPLE,
    });

    ansPage.drawText('Hoja de Respuestas (Solucionario)', {
      x: MARGIN_X + 18,
      y: headerY + 28,
      size: 15,
      font: fontBold,
      color: WHITE,
    });

    ansPage.drawText(sanitizeWinAnsiText(data.subtitle), {
      x: MARGIN_X + 18,
      y: headerY + 12,
      size: 10,
      font: fontRegular,
      color: rgb(0.9, 0.89, 1),
    });

    const cols = 3;
    const ansColW = (PAGE_WIDTH - MARGIN_X * 2) / cols;
    let ansY = headerY - 28;

    printable.forEach((item, idx) => {
      const col = idx % cols;
      if (col === 0 && idx > 0) {
        ansY -= 26;
      }
      if (ansY < BOTTOM_MARGIN) {
        ansPage = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
        ansY = PAGE_HEIGHT - MARGIN_X - 24;
      }

      const x = MARGIN_X + col * ansColW;
      ansPage.drawText(`${item.index}. `, {
        x,
        y: ansY,
        size: 11,
        font: fontBold,
        color: BRAND_PURPLE,
      });
      ansPage.drawText(item.answer, {
        x: x + 24,
        y: ansY,
        size: 11,
        font: fontBold,
        color: TEXT_DARK,
      });
    });
  }

  return pdfDoc.saveAsBase64({ dataUri: false });
};
