import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { BookOpen, Play } from 'lucide-react-native';
import { COLORS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';

interface EmptyProgressProps {
  onStartPractice: () => void;
}

export const EmptyProgress = ({ onStartPractice }: EmptyProgressProps) => {
  return (
    <View style={styles.emptyContainer}>
      <View style={styles.iconCircle}>
        <BookOpen size={44} color={COLORS.primary} strokeWidth={2} />
      </View>
      <Text style={styles.emptyTitle}>Sin sesiones aún</Text>
      <Text style={styles.emptySubtitle}>
        Tus rondas de sumas, restas y comparaciones aparecerán aquí
        automáticamente.
      </Text>
      <TouchableOpacity
        style={styles.startBtn}
        onPress={onStartPractice}
        activeOpacity={0.85}
        accessibilityRole="button"
        accessibilityLabel="Practicar ahora">
        <Play size={16} color={COLORS.card} fill={COLORS.card} />
        <Text style={styles.startBtnText}>Practicar ahora</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  emptyContainer: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 30,
  },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontFamily: FONTS.bold,
    color: COLORS.text,
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 20,
  },
  startBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    borderBottomWidth: 4,
    borderBottomColor: COLORS.primaryDark,
  },
  startBtnText: {
    color: COLORS.card,
    fontSize: 15,
    fontFamily: FONTS.bold,
  },
});
