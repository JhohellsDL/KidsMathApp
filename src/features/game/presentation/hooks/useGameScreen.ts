import { useState, useEffect, useRef, useCallback } from 'react';
import { Animated, BackHandler, AppState, AppStateStatus } from 'react-native';
import { useGameStore } from '../../../../state/gameStore';
import { useProgressStore } from '../../../../state/progressStore';
import {
  validateExerciseAnswer,
  ValidationFeedback,
} from '../../../../domain/validators/exerciseValidator';

interface UseGameScreenParams {
  onNavigateToResult: () => void;
  onExitToHome: () => void;
}

export const useGameScreen = ({
  onNavigateToResult,
  onExitToHome,
}: UseGameScreenParams) => {
  const currentExercise = useGameStore(state => state.getCurrentExercise());
  const answerQuestion = useGameStore(state => state.answerQuestion);
  const nextExercise = useGameStore(state => state.nextExercise);
  const finishGame = useGameStore(state => state.finishGame);
  const isLast = useGameStore(state => state.isLastExercise());
  const currentExerciseIndex = useGameStore(
    state => state.currentExerciseIndex,
  );
  const totalExercises = useGameStore(state => state.exercises.length);
  const correctAnswers = useGameStore(state => state.correctAnswers);

  const pauseSession = useProgressStore(state => state.pauseSession);
  const resumeSession = useProgressStore(state => state.resumeSession);
  const recordAnswer = useProgressStore(state => state.recordAnswer);
  const finishSession = useProgressStore(state => state.finishSession);

  const [selectedOption, setSelectedOption] = useState<number | string | null>(
    null,
  );
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackInfo, setFeedbackInfo] = useState<ValidationFeedback | null>(
    null,
  );
  const [isNavigating, setIsNavigating] = useState(false);
  const [isExitModalVisible, setIsExitModalVisible] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const dwellTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearPendingTimers = useCallback(() => {
    if (dwellTimerRef.current) {
      clearTimeout(dwellTimerRef.current);
      dwellTimerRef.current = null;
    }
    if (navTimerRef.current) {
      clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearPendingTimers();
  }, [clearPendingTimers]);

  useEffect(() => {
    setSelectedOption(null);
    setShowFeedback(false);
    setFeedbackInfo(null);

    slideAnim.setValue(30);
    fadeAnim.setValue(0);

    Animated.parallel([
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 70,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();
  }, [currentExerciseIndex, slideAnim, fadeAnim]);

  useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      if (nextAppState === 'background' || nextAppState === 'inactive') {
        pauseSession();
      } else if (nextAppState === 'active') {
        resumeSession();
      }
    };

    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );
    return () => subscription.remove();
  }, [pauseSession, resumeSession]);

  useEffect(() => {
    const backAction = () => {
      if (isNavigating) return true;
      setIsExitModalVisible(true);
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );
    return () => backHandler.remove();
  }, [isNavigating]);

  const handleConfirmExit = useCallback(() => {
    clearPendingTimers();
    setIsExitModalVisible(false);
    finishSession(false);
    onExitToHome();
  }, [clearPendingTimers, finishSession, onExitToHome]);

  const handleOptionPress = useCallback(
    (option: number | string) => {
      if (!currentExercise || showFeedback || isNavigating) return;

      const validation = validateExerciseAnswer(currentExercise, option);
      setSelectedOption(option);
      setFeedbackInfo(validation);
      setShowFeedback(true);

      answerQuestion(validation.isCorrect);
      recordAnswer(validation.isCorrect);

      const dwellTime = validation.isCorrect ? 1000 : 1750;

      dwellTimerRef.current = setTimeout(() => {
        if (isLast) {
          setIsNavigating(true);
          finishSession(true);
          finishGame();
          navTimerRef.current = setTimeout(() => {
            onNavigateToResult();
          }, 100);
        } else {
          Animated.parallel([
            Animated.timing(slideAnim, {
              toValue: -30,
              duration: 180,
              useNativeDriver: true,
            }),
            Animated.timing(fadeAnim, {
              toValue: 0,
              duration: 180,
              useNativeDriver: true,
            }),
          ]).start(() => {
            nextExercise();
          });
        }
      }, dwellTime);
    },
    [
      answerQuestion,
      currentExercise,
      fadeAnim,
      finishGame,
      finishSession,
      isLast,
      isNavigating,
      nextExercise,
      onNavigateToResult,
      recordAnswer,
      showFeedback,
      slideAnim,
    ],
  );

  const progress =
    totalExercises > 0
      ? ((currentExerciseIndex + 1) / totalExercises) * 100
      : 0;

  return {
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
  };
};
