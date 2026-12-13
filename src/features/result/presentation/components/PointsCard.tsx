import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Star, Award } from 'lucide-react-native';
import { COLORS, SHADOWS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';

interface PointsCardProps {
  earnedPoints: number;
  totalPoints: number;
}

export const PointsCard = ({ earnedPoints, totalPoints }: PointsCardProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={[styles.iconBox, styles.earnedIconBox]}>
          <Star
            size={20}
            color={COLORS.warning}
            fill={COLORS.warning}
            strokeWidth={2.2}
          />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.label}>Puntos de esta ronda</Text>
          <Text style={styles.value}>+{earnedPoints}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <View style={[styles.iconBox, styles.totalIconBox]}>
          <Award size={20} color={COLORS.primary} strokeWidth={2.2} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.label}>Puntos acumulados</Text>
          <Text style={styles.totalValue}>{totalPoints}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 24,
    width: '100%',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.card,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  earnedIconBox: {
    backgroundColor: COLORS.warningLight,
  },
  totalIconBox: {
    backgroundColor: COLORS.primaryLight,
  },
  textContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    fontFamily: FONTS.medium,
    color: COLORS.textSecondary,
  },
  value: {
    fontSize: 18,
    fontFamily: FONTS.bold,
    color: COLORS.success,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 10,
    width: '100%',
  },
  totalValue: {
    fontSize: 18,
    fontFamily: FONTS.bold,
    color: COLORS.primary,
  },
});
