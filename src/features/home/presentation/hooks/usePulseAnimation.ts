import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

interface UsePulseAnimationOptions {
  minScale?: number;
  maxScale?: number;
  duration?: number;
}

export const usePulseAnimation = ({
  minScale = 1,
  maxScale = 1.03,
  duration = 1200,
}: UsePulseAnimationOptions = {}) => {
  const pulseAnim = useRef(new Animated.Value(minScale)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: maxScale,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: minScale,
          duration,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();

    return () => animation.stop();
  }, [pulseAnim, minScale, maxScale, duration]);

  return pulseAnim;
};
