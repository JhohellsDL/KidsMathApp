import React, { useCallback } from 'react';
import { View, Text, StyleSheet, Animated, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Gift, RotateCcw } from 'lucide-react-native';
import { RootStackParamList } from '../../../app/navigation/AppNavigator';
import { ButtonBig } from '../../../ui/components/ButtonBig';
import { AdBanner } from '../../../ui/components/AdBanner';
import { GradientBox } from '../../../ui/components/GradientBox';
import { COLORS, GRADIENTS, SHADOWS } from '../../../ui/theme/colors';
import { FONTS } from '../../../ui/theme/typography';
import { StatsOverview } from './components/StatsOverview';
import { PointsCard } from './components/PointsCard';
import { useResultScreen } from './hooks/useResultScreen';

type Props = NativeStackScreenProps<RootStackParamList, 'Result'>;

export const ResultScreen = ({ navigation }: Props) => {
  const insets = useSafeAreaInsets();

  const handlePlayAgain = useCallback(() => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  }, [navigation]);

  const {
    totalExercises,
    correctAnswers,
    earnedPoints,
    totalPoints,
    percentage,
    categoryName,
    feedback,
    canDoublePoints,
    scaleAnim,
    fadeAnim,
    handleDoublePoints,
  } = useResultScreen({ onGoHome: handlePlayAgain });

  const FeedbackIcon = feedback.icon;

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
        showsVerticalScrollIndicator={false}>
        <GradientBox
          colors={GRADIENTS.hero}
          style={[styles.heroBanner, { paddingTop: insets.top + 18 }]}>
          <View style={styles.decorOrb} />
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryBadgeText}>{categoryName}</Text>
          </View>

          <Animated.View
            style={[
              styles.headerContainer,
              {
                transform: [{ scale: scaleAnim }],
                opacity: fadeAnim,
              },
            ]}>
            <View
              style={[
                styles.heroIconCircle,
                { backgroundColor: feedback.iconBg },
              ]}>
              <FeedbackIcon
                size={50}
                color={feedback.iconColor}
                strokeWidth={2.2}
              />
            </View>
            <Text style={styles.title}>{feedback.title}</Text>
          </Animated.View>
        </GradientBox>

        <View style={styles.body}>
          <StatsOverview
            correctAnswers={correctAnswers}
            totalExercises={totalExercises}
            percentage={percentage}
          />

          <PointsCard earnedPoints={earnedPoints} totalPoints={totalPoints} />

          <View style={styles.motivationalBox}>
            <Text style={styles.motivationalText}>
              {feedback.motivationalText}
            </Text>
          </View>

          {canDoublePoints && (
            <View style={styles.rewardButtonContainer}>
              <Text style={styles.optionalAdText}>Opcional:</Text>
              <ButtonBig
                title="Ver video para duplicar puntos"
                icon={<Gift size={20} color={COLORS.card} strokeWidth={2.4} />}
                onPress={handleDoublePoints}
                gradientColors={GRADIENTS.ctaReward}
              />
            </View>
          )}

          <AdBanner />

          <View style={styles.buttonContainer}>
            <ButtonBig
              title="Jugar otra ronda"
              icon={
                <RotateCcw size={20} color={COLORS.card} strokeWidth={2.5} />
              }
              onPress={handlePlayAgain}
              gradientColors={GRADIENTS.ctaMint}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  heroBanner: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 44,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  decorOrb: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: 'rgba(255, 255, 255, 0.09)',
    top: -50,
    right: -40,
  },
  categoryBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  categoryBadgeText: {
    fontSize: 12,
    fontFamily: FONTS.bold,
    color: COLORS.card,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  headerContainer: {
    alignItems: 'center',
  },
  heroIconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.85)',
    ...SHADOWS.floating,
  },
  title: {
    fontSize: 26,
    fontFamily: FONTS.bold,
    color: COLORS.card,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  body: {
    paddingHorizontal: 20,
    marginTop: -24,
  },
  motivationalBox: {
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: 20,
    width: '100%',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.card,
  },
  motivationalText: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
  rewardButtonContainer: {
    alignItems: 'center',
    marginVertical: 8,
    width: '100%',
  },
  optionalAdText: {
    fontSize: 13,
    fontFamily: FONTS.medium,
    color: COLORS.textMuted,
    marginBottom: 6,
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 12,
    width: '100%',
  },
});
