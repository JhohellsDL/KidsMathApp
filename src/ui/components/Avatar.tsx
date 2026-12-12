import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Smile } from 'lucide-react-native';

interface AvatarProps {
  size?: number;
}

export const Avatar = ({ size = 80 }: AvatarProps) => {
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Smile size={size * 0.56} color="#92400E" strokeWidth={2.2} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 100,
    backgroundColor: '#FFE082',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FCD34D',
  },
});
