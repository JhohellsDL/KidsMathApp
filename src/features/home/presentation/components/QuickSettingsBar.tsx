import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SlidersHorizontal, Layers, Gauge } from 'lucide-react-native';
import { COLORS, SHADOWS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';

interface QuickSettingsBarProps {
  difficultyLabel: string;
  exerciseCount: number;
  onPressSettings: () => void;
}

export const QuickSettingsBar = ({
  difficultyLabel,
  exerciseCount,
  onPressSettings,
}: QuickSettingsBarProps) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPressSettings}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel={`Configuración de ronda. Nivel: ${difficultyLabel}. Ejercicios: ${exerciseCount}. Toca para cambiar.`}>
      <View style={styles.leftColumn}>
        <View style={styles.itemRow}>
          <View style={[styles.miniIcon, styles.levelIconBg]}>
            <Gauge size={14} color={COLORS.primary} strokeWidth={2.5} />
          </View>
          <View style={styles.itemText}>
            <Text style={styles.label}>Nivel</Text>
            <Text style={styles.value} numberOfLines={1}>
              {difficultyLabel}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.itemRow}>
          <View style={[styles.miniIcon, styles.countIconBg]}>
            <Layers size={14} color={COLORS.accent} strokeWidth={2.5} />
          </View>
          <View style={styles.itemText}>
            <Text style={styles.label}>Ronda</Text>
            <Text style={styles.value}>{exerciseCount} retos</Text>
          </View>
        </View>
      </View>

      <View style={styles.editPill}>
        <SlidersHorizontal size={14} color={COLORS.primary} strokeWidth={2.5} />
        <Text style={styles.editText}>Ajustar</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.card,
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.floating,
  },
  leftColumn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  itemRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  miniIcon: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelIconBg: {
    backgroundColor: COLORS.primaryLight,
  },
  countIconBg: {
    backgroundColor: COLORS.accentLight,
  },
  itemText: {
    flex: 1,
  },
  label: {
    fontSize: 11,
    fontFamily: FONTS.medium,
    color: COLORS.textMuted,
  },
  value: {
    fontSize: 13,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  divider: {
    width: 1,
    height: 28,
    backgroundColor: COLORS.border,
    marginHorizontal: 10,
  },
  editPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 14,
  },
  editText: {
    fontSize: 12,
    fontFamily: FONTS.semiBold,
    color: COLORS.primary,
  },
});
