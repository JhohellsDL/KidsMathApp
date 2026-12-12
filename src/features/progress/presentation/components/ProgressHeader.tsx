import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ArrowLeft, BarChart3, Trash2 } from 'lucide-react-native';
import { COLORS } from '../../../../ui/theme/colors';

interface ProgressHeaderProps {
  onBack: () => void;
  onClear: () => void;
  hasSessions: boolean;
}

const BUTTON_HIT_SLOP = { top: 8, bottom: 8, left: 8, right: 8 };

export const ProgressHeader = ({
  onBack,
  onClear,
  hasSessions,
}: ProgressHeaderProps) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={onBack}
        activeOpacity={0.7}
        hitSlop={BUTTON_HIT_SLOP}
        accessibilityRole="button"
        accessibilityLabel="Volver">
        <ArrowLeft size={20} color={COLORS.text} strokeWidth={2.5} />
      </TouchableOpacity>
      <View style={styles.titleRow}>
        <BarChart3 size={19} color={COLORS.primary} strokeWidth={2.4} />
        <Text style={styles.headerTitle}>Mi Progreso</Text>
      </View>
      {hasSessions ? (
        <TouchableOpacity
          style={styles.clearBtn}
          onPress={onClear}
          activeOpacity={0.7}
          hitSlop={BUTTON_HIT_SLOP}
          accessibilityRole="button"
          accessibilityLabel="Borrar historial">
          <Trash2 size={14} color={COLORS.danger} strokeWidth={2.4} />
          <Text style={styles.clearBtnText}>Borrar</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholder} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
  },
  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: COLORS.dangerLight,
  },
  clearBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.danger,
  },
  placeholder: {
    width: 40,
  },
});
