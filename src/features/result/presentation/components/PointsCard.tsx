import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Star, Award } from 'lucide-react-native';
import { COLORS } from '../../../../ui/theme/colors';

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
          <Text style={styles.label}>Puntos de esta ronda:</Text>
          <Text style={styles.value}>+{earnedPoints}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <View style={[styles.iconBox, styles.totalIconBox]}>
          <Award size={20} color={COLORS.primary} strokeWidth={2.2} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.label}>Puntos acumulados:</Text>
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
    borderRadius: 20,
    width: '100%',
    marginBottom: 18,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderBottomWidth: 4,
    borderBottomColor: COLORS.borderDark,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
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
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  value: {
    fontSize: 18,
    fontWeight: '800',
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
    fontWeight: '800',
    color: COLORS.warning,
  },
});
