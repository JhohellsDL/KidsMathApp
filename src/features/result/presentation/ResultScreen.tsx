import React, { useCallback } from 'react';
import { View, Text, StyleSheet, Animated, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Gift, RotateCcw } from 'lucide-react-native';
import { RootStackParamList } from '../../../app/navigation/AppNavigator';
import { ButtonBig } from '../../../ui/components/ButtonBig';
import { AdBanner } from '../../../ui/components/AdBanner';
import { COLORS } from '../../../ui/theme/colors';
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
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top, paddingBottom: insets.bottom + 32 },
        ]}
        showsVerticalScrollIndicator={false}>
        <Animated.View
          style={[
            styles.content,
            {
              transform: [{ scale: scaleAnim }],
              opacity: fadeAnim,
            },
          ]}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryBadgeText}>{categoryName}</Text>
          </View>

          <View style={styles.headerContainer}>
            <View
              style={[
                styles.heroIconCircle,
                { backgroundColor: feedback.iconBg },
              ]}>
              <FeedbackIcon
                size={52}
                color={feedback.iconColor}
                strokeWidth={2.2}
              />
            </View>
            <Text style={styles.title}>{feedback.title}</Text>
          </View>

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
        </Animated.View>

        {canDoublePoints && (
          <View style={styles.rewardButtonContainer}>
            <Text style={styles.optionalAdText}>Opcional:</Text>
            <ButtonBig
              title="Ver video para duplicar puntos"
              icon={<Gift size={22} color={COLORS.card} strokeWidth={2.4} />}
              onPress={handleDoublePoints}
              backgroundColor="#7C3AED"
            />
          </View>
        )}

        <AdBanner />

        <View style={styles.buttonContainer}>
          <ButtonBig
            title="Jugar otra ronda"
            icon={<RotateCcw size={22} color={COLORS.card} strokeWidth={2.5} />}
            onPress={handlePlayAgain}
            backgroundColor={COLORS.primary}
          />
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
  scrollContent: {
    paddingHorizontal: 20,
  },
  content: {
    alignItems: 'center',
  },
  categoryBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginVertical: 16,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  categoryBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  heroIconCircle: {
    width: 104,
    height: 104,
    borderRadius: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  motivationalBox: {
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: 16,
    width: '100%',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  motivationalText: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 20,
    fontWeight: '500',
  },
  rewardButtonContainer: {
    alignItems: 'center',
    marginVertical: 10,
    width: '100%',
  },
  optionalAdText: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginBottom: 6,
    fontWeight: '600',
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
    width: '100%',
  },
});
