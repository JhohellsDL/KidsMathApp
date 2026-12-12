import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CheckCircle2, ClipboardList, Target } from 'lucide-react-native';
import { COLORS } from '../../../../ui/theme/colors';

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
      <View style={[styles.box, styles.boxCorrect]}>
        <CheckCircle2
          size={24}
          color={COLORS.success}
          strokeWidth={2.4}
          style={styles.icon}
        />
        <Text style={styles.value}>{correctAnswers}</Text>
        <Text style={styles.label}>Correctas</Text>
      </View>

      <View style={[styles.box, styles.boxTotal]}>
        <ClipboardList
          size={24}
          color={COLORS.primary}
          strokeWidth={2.4}
          style={styles.icon}
        />
        <Text style={styles.value}>{totalExercises}</Text>
        <Text style={styles.label}>Total</Text>
      </View>

      <View style={[styles.box, styles.boxPercent]}>
        <Target
          size={24}
          color={COLORS.warning}
          strokeWidth={2.4}
          style={styles.icon}
        />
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
    marginBottom: 20,
    gap: 10,
  },
  box: {
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',
    flex: 1,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderBottomWidth: 4,
    borderBottomColor: COLORS.borderDark,
  },
  boxCorrect: {
    backgroundColor: '#F0FDF4',
    borderColor: '#BBF7D0',
    borderBottomColor: COLORS.successBorder,
  },
  boxTotal: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
    borderBottomColor: COLORS.borderDark,
  },
  boxPercent: {
    backgroundColor: '#FFFBEB',
    borderColor: COLORS.warningBorder,
    borderBottomColor: '#FCD34D',
  },
  icon: {
    marginBottom: 6,
  },
  value: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
  },
  label: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
    fontWeight: '600',
  },
});
