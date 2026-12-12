import React from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { X, Star, CheckCircle2 } from 'lucide-react-native';
import { COLORS } from '../../../../ui/theme/colors';

interface GameHeaderProps {
  progress: number;
  currentIndex: number;
  totalExercises: number;
  points: number;
  correctAnswers: number;
  onExitPress?: () => void;
}

const CLOSE_HIT_SLOP = { top: 8, bottom: 8, left: 8, right: 8 };

export const GameHeader = ({
  progress,
  currentIndex,
  totalExercises,
  points,
  correctAnswers,
  onExitPress,
}: GameHeaderProps) => {
  return (
    <View style={styles.header}>
      <View style={styles.topRow}>
        {onExitPress && (
          <TouchableOpacity
            style={styles.closeButton}
            onPress={onExitPress}
            activeOpacity={0.7}
            hitSlop={CLOSE_HIT_SLOP}
            accessibilityRole="button"
            accessibilityLabel="Salir de la partida">
            <X size={18} color={COLORS.textMuted} strokeWidth={2.6} />
          </TouchableOpacity>
        )}

        <View style={styles.progressContainer}>
          <View style={styles.barBg}>
            <Animated.View style={[styles.barFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.counterText}>
            {currentIndex + 1} de {totalExercises}
          </Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.badge}>
          <Star
            size={15}
            color={COLORS.warning}
            fill={COLORS.warning}
            strokeWidth={2.2}
          />
          <Text style={styles.badgeText}>{points} pts</Text>
        </View>
        <View style={[styles.badge, styles.correctBadge]}>
          <CheckCircle2 size={15} color={COLORS.success} strokeWidth={2.4} />
          <Text style={styles.badgeText}>{correctAnswers} aciertos</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 14,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 12,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  progressContainer: {
    flex: 1,
  },
  barBg: {
    height: 10,
    backgroundColor: COLORS.border,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 4,
  },
  barFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 8,
  },
  counterText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMuted,
    textAlign: 'right',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.surfaceMuted,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  correctBadge: {
    backgroundColor: COLORS.successLight,
    borderColor: COLORS.successBorder,
  },
  badgeText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
});
