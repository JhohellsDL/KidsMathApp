import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Calculator, Sparkles } from 'lucide-react-native';
import { RootStackParamList } from '../../../app/navigation/AppNavigator';
import { GradientBox } from '../../../ui/components/GradientBox';
import { COLORS, GRADIENTS } from '../../../ui/theme/colors';
import { FONTS } from '../../../ui/theme/typography';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export const SplashScreen = ({ navigation }: Props) => {
  const scaleAnim = useRef(new Animated.Value(0.6)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 850,
        useNativeDriver: true,
      }),
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: 2200,
        useNativeDriver: false,
      }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigation, scaleAnim, fadeAnim, progressAnim]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['8%', '100%'],
  });

  return (
    <GradientBox colors={GRADIENTS.splash} style={styles.container}>
      <View style={styles.decorCircleLarge} />
      <View style={styles.decorCircleSmall} />

      <Animated.View
        style={[
          styles.content,
          {
            transform: [{ scale: scaleAnim }],
            opacity: fadeAnim,
          },
        ]}>
        <View style={styles.iconOuterRing}>
          <View style={styles.iconCircle}>
            <Calculator size={68} color={COLORS.card} strokeWidth={2} />
          </View>
        </View>

        <View style={styles.pillTag}>
          <Sparkles size={14} color="#FDE68A" strokeWidth={2.4} />
          <Text style={styles.pillText}>Matemáticas divertidas</Text>
        </View>

        <Text style={styles.title}>KidsMath</Text>
        <Text style={styles.subtitle}>¡Aprende jugando cada día!</Text>
      </Animated.View>

      <View style={styles.loaderArea}>
        <Text style={styles.loaderLabel}>Preparando tus ejercicios...</Text>
        <View style={styles.loaderTrack}>
          <Animated.View
            style={[styles.loaderFillWrapper, { width: progressWidth }]}>
            <GradientBox
              colors={GRADIENTS.ctaMint}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.loaderFill}
            />
          </Animated.View>
        </View>
      </View>
    </GradientBox>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  decorCircleLarge: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    top: -60,
    right: -70,
  },
  decorCircleSmall: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    bottom: 90,
    left: -80,
  },
  content: {
    alignItems: 'center',
  },
  iconOuterRing: {
    width: 156,
    height: 156,
    borderRadius: 78,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 14,
  },
  pillText: {
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: COLORS.card,
  },
  title: {
    fontSize: 42,
    fontFamily: FONTS.bold,
    color: COLORS.card,
    textAlign: 'center',
    letterSpacing: -0.8,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 17,
    fontFamily: FONTS.medium,
    color: 'rgba(255, 255, 255, 0.88)',
    textAlign: 'center',
  },
  loaderArea: {
    position: 'absolute',
    bottom: 64,
    left: 36,
    right: 36,
    alignItems: 'center',
  },
  loaderLabel: {
    fontSize: 13,
    fontFamily: FONTS.medium,
    color: 'rgba(255, 255, 255, 0.85)',
    marginBottom: 10,
  },
  loaderTrack: {
    width: '100%',
    height: 10,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    overflow: 'hidden',
  },
  loaderFillWrapper: {
    height: '100%',
    borderRadius: 8,
    overflow: 'hidden',
  },
  loaderFill: {
    flex: 1,
  },
});
