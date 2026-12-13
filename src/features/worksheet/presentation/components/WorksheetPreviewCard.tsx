import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { RefreshCw, Maximize2, FileText } from 'lucide-react-native';
import { COLORS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';
import type {
  PrintableExercise,
  WorksheetData,
} from '../../domain/worksheetModels';
import { WorksheetSheetView } from './WorksheetSheetView';

interface WorksheetPreviewCardProps {
  data: WorksheetData;
  items: PrintableExercise[];
  onRefresh: () => void;
  onExpand: () => void;
}

const ACTION_HIT_SLOP = { top: 8, bottom: 8, left: 8, right: 8 };
const PREVIEW_LIMIT = 6;

export const WorksheetPreviewCard = ({
  data,
  items,
  onRefresh,
  onExpand,
}: WorksheetPreviewCardProps) => {
  const remainingCount = Math.max(0, items.length - PREVIEW_LIMIT);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <FileText size={16} color={COLORS.primary} strokeWidth={2.4} />
          <Text style={styles.headerTitle}>Vista previa A4</Text>
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={onRefresh}
            activeOpacity={0.75}
            hitSlop={ACTION_HIT_SLOP}
            accessibilityRole="button"
            accessibilityLabel="Mezclar ejercicios">
            <RefreshCw size={13} color={COLORS.primary} strokeWidth={2.5} />
            <Text style={styles.actionText}>Mezclar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionBtn, styles.expandBtn]}
            onPress={onExpand}
            activeOpacity={0.75}
            hitSlop={ACTION_HIT_SLOP}
            accessibilityRole="button"
            accessibilityLabel="Ampliar vista previa completa">
            <Maximize2 size={13} color={COLORS.card} strokeWidth={2.5} />
            <Text style={styles.expandText}>Ampliar</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        activeOpacity={0.92}
        onPress={onExpand}
        accessibilityRole="button"
        accessibilityLabel="Toca para ver la ficha completa">
        <WorksheetSheetView
          data={data}
          items={items}
          maxItems={PREVIEW_LIMIT}
          compact
        />
      </TouchableOpacity>

      <Text style={styles.footerNote}>
        {remainingCount > 0
          ? `+${remainingCount} ejercicios más en el PDF`
          : `${items.length} ejercicios listos`}
        {data.includeAnswerKey ? ' • Incluye pág. 2 de respuestas' : ''}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerTitle: {
    fontSize: 15,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  actionText: {
    fontSize: 11,
    fontFamily: FONTS.semiBold,
    color: COLORS.primary,
  },
  expandBtn: {
    backgroundColor: COLORS.primary,
  },
  expandText: {
    fontSize: 11,
    fontFamily: FONTS.semiBold,
    color: COLORS.card,
  },
  footerNote: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
});
