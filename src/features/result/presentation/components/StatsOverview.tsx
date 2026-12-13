import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CheckCircle2, ClipboardList, Target } from 'lucide-react-native';
import { COLORS, SHADOWS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';

interface StatsOverviewProps {
  correctAnswers: number;
  totalExercises: number;
  percentage: number;
}

export const StatsOverview = ({
  correctAnswers,
  totalExercises,
  percentage,
}: StatsOverviewProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <View style={[styles.iconCircle, styles.correctBg]}>
          <CheckCircle2 size={20} color={COLORS.success} strokeWidth={2.5} />
        </View>
        <Text style={styles.value}>{correctAnswers}</Text>
        <Text style={styles.label}>Correctas</Text>
      </View>

      <View style={styles.box}>
        <View style={[styles.iconCircle, styles.totalBg]}>
          <ClipboardList size={20} color={COLORS.primary} strokeWidth={2.5} />
        </View>
        <Text style={styles.value}>{totalExercises}</Text>
        <Text style={styles.label}>Total</Text>
      </View>

      <View style={styles.box}>
        <View style={[styles.iconCircle, styles.percentBg]}>
          <Target size={20} color={COLORS.warning} strokeWidth={2.5} />
        </View>
        <Text style={styles.value}>{percentage}%</Text>
        <Text style={styles.label}>Precisión</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 16,
    gap: 10,
  },
  box: {
    backgroundColor: COLORS.card,
    paddingVertical: 16,
    paddingHorizontal: 10,
    borderRadius: 24,
    alignItems: 'center',
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.card,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  correctBg: {
    backgroundColor: COLORS.successLight,
  },
  totalBg: {
    backgroundColor: COLORS.primaryLight,
  },
  percentBg: {
    backgroundColor: COLORS.warningLight,
  },
  value: {
    fontSize: 21,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  label: {
    fontSize: 12,
    fontFamily: FONTS.medium,
    color: COLORS.textMuted,
    marginTop: 2,
  },
});
