import React, { useCallback } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList } from '../../../app/navigation/AppNavigator';
import { OptionCard } from '../../../ui/components/OptionCard';
import { COLORS } from '../../../ui/theme/colors';
import { GameHeader } from './components/GameHeader';
import { ComparisonArena } from './components/ComparisonArena';
import { FeedbackBanner } from './components/FeedbackBanner';
import { VerticalOperationView } from './components/VerticalOperationView';
import { ExitConfirmModal } from './components/ExitConfirmModal';
import { useGameScreen } from './hooks/useGameScreen';

type Props = NativeStackScreenProps<RootStackParamList, 'Game'>;

export const GameScreen = ({ navigation }: Props) => {
  const insets = useSafeAreaInsets();

  const onNavigateToResult = useCallback(() => {
    navigation.replace('Result');
  }, [navigation]);

  const onExitToHome = useCallback(() => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  }, [navigation]);

  const {
    currentExercise,
    currentExerciseIndex,
    totalExercises,
    correctAnswers,
    progress,
    selectedOption,
    showFeedback,
    feedbackInfo,
    isExitModalVisible,
    setIsExitModalVisible,
    fadeAnim,
    slideAnim,
    handleOptionPress,
    handleConfirmExit,
  } = useGameScreen({ onNavigateToResult, onExitToHome });

  if (!currentExercise) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No hay ejercicios disponibles</Text>
      </View>
    );
  }

  const isComparison = currentExercise.category === 'comparacion';
  const isVertical =
    currentExercise.layout === 'vertical' ||
    (currentExercise.operand1 !== undefined && currentExercise.operand1 >= 100);
  const usesSubtext =
    currentExercise.category === 'anterior_posterior' ||
    currentExercise.category === 'suma_incompleta' ||
    currentExercise.category === 'resta_incompleta';

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}>
      <GameHeader
        progress={progress}
        currentIndex={currentExerciseIndex}
        totalExercises={totalExercises}
        points={correctAnswers * 10}
        correctAnswers={correctAnswers}
        onExitPress={() => setIsExitModalVisible(true)}
      />

      <View style={styles.mainContent}>
        <Animated.View
          style={[
            styles.exerciseCard,
            {
              opacity: fadeAnim,
              transform: [{ translateX: slideAnim }],
            },
          ]}>
          <Text style={styles.questionText}>{currentExercise.question}</Text>

          {isComparison ? (
            <ComparisonArena
              operand1={currentExercise.operand1}
              operand2={currentExercise.operand2}
              selectedOption={selectedOption}
              showFeedback={showFeedback}
              isCorrect={feedbackInfo?.isCorrect}
            />
          ) : isVertical ? (
            <VerticalOperationView
              operand1={currentExercise.operand1}
              operand2={currentExercise.operand2}
              operatorSymbol={currentExercise.operatorSymbol}
              category={currentExercise.category}
            />
          ) : (
            <View style={styles.operationBox}>
              <Text style={styles.operationText}>
                {usesSubtext
                  ? currentExercise.subtext
                  : `${currentExercise.operand1} ${currentExercise.operatorSymbol ?? '+'} ${currentExercise.operand2} = ?`}
              </Text>
            </View>
          )}
        </Animated.View>

        {showFeedback && feedbackInfo && (
          <FeedbackBanner
            isCorrect={feedbackInfo.isCorrect}
            message={feedbackInfo.message}
            explanation={feedbackInfo.explanation}
          />
        )}

        <Animated.View
          style={[
            styles.optionsArea,
            {
              opacity: fadeAnim,
              transform: [{ translateX: slideAnim }],
            },
          ]}>
          <View
            style={[
              styles.optionsGrid,
              isComparison && styles.optionsGridComparison,
            ]}>
            {currentExercise.options.map(option => {
              const isSelected = selectedOption === option;
              const isCorrectAnswer =
                String(option).trim() ===
                String(currentExercise.correctAnswer).trim();
              const isCorrect = showFeedback && isSelected && isCorrectAnswer;
              const isWrong = showFeedback && isSelected && !isCorrectAnswer;
              const isRevealedCorrect = Boolean(
                showFeedback && !feedbackInfo?.isCorrect && isCorrectAnswer,
              );
              const isDimmed = Boolean(
                showFeedback && !isSelected && !isRevealedCorrect,
              );

              return (
                <View
                  key={String(option)}
                  style={[
                    styles.optionItem,
                    isComparison && styles.optionItemComparison,
                  ]}>
                  <OptionCard
                    value={option}
                    onPress={() => handleOptionPress(option)}
                    isSelected={isSelected}
                    isCorrect={isCorrect}
                    isRevealedCorrect={isRevealedCorrect}
                    isWrong={isWrong}
                    isDimmed={isDimmed}
                    disabled={showFeedback}
                  />
                </View>
              );
            })}
          </View>
        </Animated.View>
      </View>

      <ExitConfirmModal
        visible={isExitModalVisible}
        onConfirm={handleConfirmExit}
        onCancel={() => setIsExitModalVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  exerciseCard: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 22,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
    borderBottomWidth: 4,
    borderBottomColor: COLORS.borderDark,
    marginBottom: 16,
  },
  questionText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 14,
    textAlign: 'center',
  },
  operationBox: {
    marginVertical: 8,
    paddingVertical: 6,
  },
  operationText: {
    fontSize: 40,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  optionsArea: {
    flex: 1,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  optionsGridComparison: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    gap: 10,
  },
  optionItem: {
    width: '48%',
  },
  optionItemComparison: {
    flex: 1,
  },
  errorText: {
    fontSize: 16,
    color: COLORS.danger,
    textAlign: 'center',
    marginTop: 100,
  },
});
