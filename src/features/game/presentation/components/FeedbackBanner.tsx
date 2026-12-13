import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { PartyPopper, Lightbulb } from 'lucide-react-native';
import { COLORS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';

interface FeedbackBannerProps {
  isCorrect: boolean;
  message: string;
  explanation: string;
}

export const FeedbackBanner = ({
  isCorrect,
  message,
  explanation,
}: FeedbackBannerProps) => {
  const enterAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(12)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(enterAnim, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, [enterAnim, translateY]);

  return (
    <Animated.View
      style={[
        styles.banner,
        isCorrect ? styles.correctBanner : styles.wrongBanner,
        {
          opacity: enterAnim,
          transform: [{ translateY }],
        },
      ]}>
      <View
        style={[
          styles.iconBox,
          isCorrect ? styles.correctIconBox : styles.wrongIconBox,
        ]}>
        {isCorrect ? (
          <PartyPopper size={22} color={COLORS.success} strokeWidth={2.2} />
        ) : (
          <Lightbulb size={22} color={COLORS.warning} strokeWidth={2.2} />
        )}
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{message}</Text>
        <Text style={styles.explanation}>{explanation}</Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    borderWidth: 2,
    borderBottomWidth: 3,
  },
  correctBanner: {
    backgroundColor: '#F0FDF4',
    borderColor: COLORS.successBorder,
  },
  wrongBanner: {
    backgroundColor: '#FEF2F2',
    borderColor: COLORS.dangerBorder,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  correctIconBox: {
    backgroundColor: COLORS.successLight,
  },
  wrongIconBox: {
    backgroundColor: COLORS.warningLight,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  explanation: {
    fontSize: 13,
    fontFamily: FONTS.medium,
    color: COLORS.textSubtle,
    marginTop: 2,
    lineHeight: 18,
  },
});
