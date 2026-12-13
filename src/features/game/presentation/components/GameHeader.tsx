import React from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { X, Star, CheckCircle2 } from 'lucide-react-native';
import { GradientBox } from '../../../../ui/components/GradientBox';
import { COLORS, GRADIENTS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';

interface GameHeaderProps {
  progress: number;
  currentIndex: number;
  totalExercises: number;
  points: number;
  correctAnswers: number;
  topInset: number;
  onExitPress?: () => void;
}

const CLOSE_HIT_SLOP = { top: 8, bottom: 8, left: 8, right: 8 };

export const GameHeader = ({
  progress,
  currentIndex,
  totalExercises,
  points,
  correctAnswers,
  topInset,
  onExitPress,
}: GameHeaderProps) => {
  return (
    <GradientBox
      colors={GRADIENTS.hero}
      style={[styles.header, { paddingTop: topInset + 12 }]}>
      <View style={styles.topRow}>
        {onExitPress && (
          <TouchableOpacity
            style={styles.closeButton}
            onPress={onExitPress}
            activeOpacity={0.75}
            hitSlop={CLOSE_HIT_SLOP}
            accessibilityRole="button"
            accessibilityLabel="Salir de la partida">
            <X size={18} color={COLORS.card} strokeWidth={2.6} />
          </TouchableOpacity>
        )}

        <View style={styles.progressContainer}>
          <View style={styles.barBg}>
            <Animated.View
              style={[styles.barFillWrapper, { width: `${progress}%` }]}>
              <GradientBox
                colors={GRADIENTS.ctaMint}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.barFill}
              />
            </Animated.View>
          </View>
          <Text style={styles.counterText}>
            Reto {currentIndex + 1} de {totalExercises}
          </Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.badge}>
          <Star
            size={14}
            color="#FDE68A"
            fill="#FDE68A"
            strokeWidth={2.2}
          />
          <Text style={styles.badgeText}>{points} pts</Text>
        </View>
        <View style={styles.badge}>
          <CheckCircle2 size={14} color="#6EE7B7" strokeWidth={2.5} />
          <Text style={styles.badgeText}>{correctAnswers} aciertos</Text>
        </View>
      </View>
    </GradientBox>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingBottom: 18,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  closeButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  progressContainer: {
    flex: 1,
  },
  barBg: {
    height: 11,
    backgroundColor: 'rgba(255, 255, 255, 0.24)',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 5,
  },
  barFillWrapper: {
    height: '100%',
    borderRadius: 8,
    overflow: 'hidden',
  },
  barFill: {
    flex: 1,
  },
  counterText: {
    fontSize: 12,
    fontFamily: FONTS.semiBold,
    color: 'rgba(255, 255, 255, 0.9)',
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
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.24)',
  },
  badgeText: {
    fontSize: 13,
    fontFamily: FONTS.bold,
    color: COLORS.card,
  },
});
