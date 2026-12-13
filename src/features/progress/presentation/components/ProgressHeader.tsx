import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ArrowLeft, BarChart3, Trash2 } from 'lucide-react-native';
import { GradientBox } from '../../../../ui/components/GradientBox';
import { COLORS, GRADIENTS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';

interface ProgressHeaderProps {
  topInset: number;
  onBack: () => void;
  onClear: () => void;
  hasSessions: boolean;
}

const BUTTON_HIT_SLOP = { top: 8, bottom: 8, left: 8, right: 8 };

export const ProgressHeader = ({
  topInset,
  onBack,
  onClear,
  hasSessions,
}: ProgressHeaderProps) => {
  return (
    <GradientBox
      colors={GRADIENTS.hero}
      style={[styles.header, { paddingTop: topInset + 12 }]}>
      <TouchableOpacity
        style={styles.glassButton}
        onPress={onBack}
        activeOpacity={0.75}
        hitSlop={BUTTON_HIT_SLOP}
        accessibilityRole="button"
        accessibilityLabel="Volver">
        <ArrowLeft size={20} color={COLORS.card} strokeWidth={2.5} />
      </TouchableOpacity>

      <View style={styles.titleRow}>
        <BarChart3 size={19} color={COLORS.card} strokeWidth={2.4} />
        <Text style={styles.headerTitle}>Mi Progreso</Text>
      </View>

      {hasSessions ? (
        <TouchableOpacity
          style={styles.clearBtn}
          onPress={onClear}
          activeOpacity={0.75}
          hitSlop={BUTTON_HIT_SLOP}
          accessibilityRole="button"
          accessibilityLabel="Borrar historial">
          <Trash2 size={16} color={COLORS.card} strokeWidth={2.3} />
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholder} />
      )}
    </GradientBox>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 34,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  glassButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: FONTS.bold,
    color: COLORS.card,
    letterSpacing: -0.3,
  },
  clearBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(239, 68, 68, 0.35)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    width: 40,
  },
});
