import { useEffect, useState, useRef, useCallback } from 'react';
import { Animated, BackHandler } from 'react-native';
import {
  Trophy,
  PartyPopper,
  Sparkles,
  Flame,
  type LucideIcon,
} from 'lucide-react-native';
import { useGameStore } from '../../../../state/gameStore';
import { useRewardedAd } from '../../../../utils/useRewardedAd';
import { ExerciseCategory } from '../../../../domain/models/Exercise';
import { COLORS } from '../../../../ui/theme/colors';

const CATEGORY_LABELS: Record<ExerciseCategory, string> = {
  suma: 'Práctica de Sumas',
  resta: 'Práctica de Restas',
  comparacion: 'Mayor, menor o igual',
  anterior_posterior: 'Anterior y posterior',
  suma_incompleta: 'Sumas incompletas',
  resta_incompleta: 'Restas incompletas',
  multiplicacion: 'Práctica de Multiplicación',
  division: 'Práctica de División',
};

interface PerformanceFeedback {
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
  title: string;
  motivationalText: string;
}

const getPerformanceFeedback = (percentage: number): PerformanceFeedback => {
  if (percentage === 100) {
    return {
      icon: Trophy,
      iconColor: COLORS.warning,
      iconBg: COLORS.warningLight,
      title: '¡Excelente Trabajo!',
      motivationalText:
        '¡Dominaste todos los ejercicios! Sigue así para convertirte en un experto.',
    };
  }
  if (percentage >= 80) {
    return {
      icon: PartyPopper,
      iconColor: COLORS.success,
      iconBg: COLORS.successLight,
      title: '¡Muy Bien Hecho!',
      motivationalText:
        '¡Gran desempeño! Cada ronda te ayuda a pensar más rápido.',
    };
  }
  if (percentage >= 60) {
    return {
      icon: Sparkles,
      iconColor: COLORS.primary,
      iconBg: COLORS.primaryLight,
      title: '¡Buen Esfuerzo!',
      motivationalText:
        '¡Buen avance! Practicar un poco cada día hace la diferencia.',
    };
  }
  return {
    icon: Flame,
    iconColor: '#EA580C',
    iconBg: '#FFEDD5',
    title: '¡A Seguir Practicando!',
    motivationalText:
      '¡Los errores son parte de aprender! Prueba otra ronda para mejorar.',
  };
};

interface UseResultScreenParams {
  onGoHome: () => void;
}

export const useResultScreen = ({ onGoHome }: UseResultScreenParams) => {
  const totalExercises = useGameStore(state => state.exercises.length);
  const correctAnswers = useGameStore(state => state.correctAnswers);
  const totalPoints = useGameStore(state => state.totalPoints);
  const activeCategory = useGameStore(state => state.activeCategory);
  const doublePoints = useGameStore(state => state.doublePoints);

  const { showRewardedAd, loaded: isRewardedLoaded } = useRewardedAd();
  const [hasDoubled, setHasDoubled] = useState(false);

  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 60,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        onGoHome();
        return true;
      },
    );

    return () => backHandler.remove();
  }, [scaleAnim, fadeAnim, onGoHome]);

  const handleDoublePoints = useCallback(() => {
    showRewardedAd(() => {
      doublePoints();
      setHasDoubled(true);
    });
  }, [doublePoints, showRewardedAd]);

  const percentage =
    totalExercises > 0
      ? Math.round((correctAnswers / totalExercises) * 100)
      : 0;
  const feedback = getPerformanceFeedback(percentage);
  const categoryName = CATEGORY_LABELS[activeCategory] ?? 'Práctica de Sumas';

  return {
    totalExercises,
    correctAnswers,
    earnedPoints: correctAnswers * 10,
    totalPoints,
    percentage,
    categoryName,
    feedback,
    canDoublePoints: !hasDoubled && isRewardedLoaded,
    scaleAnim,
    fadeAnim,
    handleDoublePoints,
  };
};
