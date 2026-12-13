import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SHADOWS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';
import type {
  PrintableExercise,
  WorksheetData,
} from '../../domain/worksheetModels';

interface WorksheetSheetViewProps {
  data: WorksheetData;
  items: PrintableExercise[];
  maxItems?: number;
  compact?: boolean;
  mode?: 'worksheet' | 'answers';
}

export const WorksheetSheetView = ({
  data,
  items,
  maxItems,
  compact = false,
  mode = 'worksheet',
}: WorksheetSheetViewProps) => {
  const visibleItems = maxItems ? items.slice(0, maxItems) : items;

  if (mode === 'answers') {
    return (
      <View style={[styles.paper, compact && styles.paperCompact]}>
        <View style={styles.sheetBanner}>
          <Text style={styles.bannerTitle}>Hoja de Respuestas</Text>
          <Text style={styles.bannerSubtitle}>{data.subtitle}</Text>
        </View>

        <View style={styles.answersGrid}>
          {items.map(item => (
            <View key={item.index} style={styles.answerCell}>
              <Text style={styles.answerIndex}>{item.index}.</Text>
              <Text style={styles.answerValue}>{item.answer}</Text>
            </View>
          ))}
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.paper, compact && styles.paperCompact]}>
      <View style={[styles.sheetBanner, compact && styles.sheetBannerCompact]}>
        <Text
          style={[styles.bannerTitle, compact && styles.bannerTitleCompact]}>
          {data.title}
        </Text>
        <Text
          style={[
            styles.bannerSubtitle,
            compact && styles.bannerSubtitleCompact,
          ]}>
          {data.subtitle}
        </Text>
      </View>

      <View style={styles.metaRow}>
        <Text
          style={[styles.metaName, compact && styles.metaCompact]}
          numberOfLines={1}>
          Nombre:{' '}
          <Text style={styles.metaNameValue}>
            {data.studentName || '____________________'}
          </Text>
        </Text>
        <Text style={[styles.metaDate, compact && styles.metaCompact]}>
          Fecha: {data.createdAtLabel}
        </Text>
      </View>

      <View style={styles.metaDivider} />

      <View style={styles.grid}>
        {visibleItems.map(item => (
          <View
            key={item.index}
            style={[
              styles.cell,
              item.isVertical && styles.cellVertical,
              item.isVerticalMultiplication && styles.cellVerticalMult,
              compact && styles.cellCompact,
            ]}>
            <View style={styles.numBadge}>
              <Text style={styles.numText}>{item.index}</Text>
            </View>

            {item.isVertical &&
            item.operand1 !== undefined &&
            item.operand2 !== undefined ? (
              <View style={styles.verticalBlock}>
                <Text style={styles.verticalNum}>{item.operand1}</Text>
                <View style={styles.verticalOpRow}>
                  <Text style={styles.verticalOp}>
                    {item.operatorSymbol ?? '+'}
                  </Text>
                  <Text style={styles.verticalNum}>{item.operand2}</Text>
                </View>
                <View style={styles.verticalLine} />
              </View>
            ) : item.isComparison &&
              item.operand1 !== undefined &&
              item.operand2 !== undefined ? (
              <View style={styles.comparisonRow}>
                <Text
                  style={[
                    styles.exprText,
                    compact && styles.exprTextCompact,
                  ]}>
                  {item.operand1}
                </Text>
                <View style={styles.comparisonBox} />
                <Text
                  style={[
                    styles.exprText,
                    compact && styles.exprTextCompact,
                  ]}>
                  {item.operand2}
                </Text>
              </View>
            ) : (
              <Text
                style={[styles.exprText, compact && styles.exprTextCompact]}
                numberOfLines={1}>
                {item.expression}
              </Text>
            )}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  paper: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    ...SHADOWS.card,
  },
  paperCompact: {
    padding: 12,
  },
  sheetBanner: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
  },
  sheetBannerCompact: {
    paddingVertical: 8,
  },
  bannerTitle: {
    fontSize: 14,
    fontFamily: FONTS.bold,
    color: COLORS.card,
  },
  bannerTitleCompact: {
    fontSize: 12,
  },
  bannerSubtitle: {
    fontSize: 10,
    fontFamily: FONTS.regular,
    color: 'rgba(255, 255, 255, 0.88)',
    marginTop: 1,
  },
  bannerSubtitleCompact: {
    fontSize: 9,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  metaName: {
    flex: 1,
    fontSize: 11,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  metaNameValue: {
    fontFamily: FONTS.regular,
    color: COLORS.textSecondary,
  },
  metaDate: {
    fontSize: 10,
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
  },
  metaCompact: {
    fontSize: 10,
  },
  metaDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 8,
  },
  cell: {
    width: '48.5%',
    minHeight: 46,
    backgroundColor: COLORS.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 8,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  cellCompact: {
    minHeight: 42,
    paddingVertical: 6,
  },
  cellVertical: {
    alignItems: 'flex-start',
    minHeight: 96,
    paddingTop: 10,
    paddingBottom: 28,
  },
  cellVerticalMult: {
    minHeight: 122,
    paddingBottom: 48,
  },
  numBadge: {
    minWidth: 18,
    height: 18,
    borderRadius: 5,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  numText: {
    fontSize: 9,
    fontFamily: FONTS.bold,
    color: COLORS.primary,
  },
  exprText: {
    flex: 1,
    fontSize: 13,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  exprTextCompact: {
    fontSize: 12,
  },
  comparisonRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  comparisonBox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    backgroundColor: COLORS.primaryLight,
    borderWidth: 1.2,
    borderColor: COLORS.primary,
  },
  verticalBlock: {
    flex: 1,
    alignItems: 'flex-end',
    paddingRight: 10,
  },
  verticalOpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  verticalOp: {
    fontSize: 13,
    fontFamily: FONTS.bold,
    color: COLORS.primary,
  },
  verticalNum: {
    fontSize: 14,
    fontFamily: FONTS.bold,
    color: COLORS.text,
    fontVariant: ['tabular-nums'],
  },
  verticalLine: {
    width: 48,
    height: 1.5,
    backgroundColor: COLORS.text,
    marginTop: 2,
  },
  answersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 10,
  },
  answerCell: {
    width: '33.33%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  answerIndex: {
    fontSize: 12,
    fontFamily: FONTS.bold,
    color: COLORS.primary,
  },
  answerValue: {
    fontSize: 12,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
});
