import React from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { GradientBox } from './GradientBox';
import { GRADIENTS, SHADOWS } from '../theme/colors';
import { FONTS } from '../theme/typography';

interface ButtonBigProps {
  title: string;
  onPress: () => void;
  backgroundColor?: string;
  gradientColors?: readonly [string, string];
  textColor?: string;
  icon?: React.ReactNode;
  style?: ViewStyle;
}

export const ButtonBig = ({
  title,
  onPress,
  backgroundColor,
  gradientColors,
  textColor = '#FFFFFF',
  icon,
  style,
}: ButtonBigProps) => {
  const resolvedGradient: readonly [string, string] = gradientColors
    ? gradientColors
    : backgroundColor
      ? [backgroundColor, backgroundColor]
      : GRADIENTS.ctaMint;

  return (
    <TouchableOpacity
      style={[styles.wrapper, style]}
      onPress={onPress}
      activeOpacity={0.86}
      accessibilityRole="button"
      accessibilityLabel={title}>
      <GradientBox
        colors={resolvedGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0.8 }}
        style={styles.button}>
        <View style={styles.content}>
          {icon}
          <Text style={[styles.text, { color: textColor }]}>{title}</Text>
        </View>
      </GradientBox>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    borderRadius: 28,
    ...SHADOWS.cta,
  },
  button: {
    paddingVertical: 18,
    paddingHorizontal: 28,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 220,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.35)',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  text: {
    fontSize: 18,
    fontFamily: FONTS.bold,
    letterSpacing: -0.2,
  },
});
