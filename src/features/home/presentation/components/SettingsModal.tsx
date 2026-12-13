import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { Settings, Check } from 'lucide-react-native';
import { GradientBox } from '../../../../ui/components/GradientBox';
import { COLORS, GRADIENTS, SHADOWS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';
import { DifficultyLevel } from '../../../../domain/models/Progress';
import {
  DIFFICULTY_CONFIG,
  DIFFICULTY_LEVELS,
  EXERCISE_COUNT_OPTIONS,
} from '../homeConstants';

interface SettingsModalProps {
  visible: boolean;
  difficulty: DifficultyLevel;
  exerciseCount: number;
  onDifficultyChange: (diff: DifficultyLevel) => void;
  onExerciseCountChange: (count: number) => void;
  onClose: () => void;
}

export const SettingsModal = ({
  visible,
  difficulty,
  exerciseCount,
  onDifficultyChange,
  onExerciseCountChange,
  onClose,
}: SettingsModalProps) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      statusBarTranslucent={true}
      onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <View style={styles.modalWrapper} onStartShouldSetResponder={() => true}>
          <GradientBox
            colors={GRADIENTS.hero}
            style={styles.floatingMedallion}>
            <Settings size={28} color={COLORS.card} strokeWidth={2.3} />
          </GradientBox>

          <View style={styles.modal}>
            <Text style={styles.title}>Personaliza tu ronda</Text>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Rango de números</Text>
              <View style={styles.optionsRow}>
                {DIFFICULTY_LEVELS.map(diff => {
                  const isActive = difficulty === diff;
                  const config = DIFFICULTY_CONFIG[diff];

                  return (
                    <TouchableOpacity
                      key={diff}
                      style={[styles.chip, isActive && styles.chipActive]}
                      onPress={() => onDifficultyChange(diff)}
                      accessibilityRole="radio"
                      accessibilityState={{ selected: isActive }}
                      accessibilityLabel={config.description}>
                      <Text
                        style={[
                          styles.chipText,
                          isActive && styles.chipTextActive,
                        ]}>
                        {config.shortLabel}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              <Text style={styles.helperText}>
                {DIFFICULTY_CONFIG[difficulty].description}
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Cantidad de ejercicios</Text>
              <View style={styles.optionsRow}>
                {EXERCISE_COUNT_OPTIONS.map(count => {
                  const isActive = exerciseCount === count;

                  return (
                    <TouchableOpacity
                      key={count}
                      style={[styles.chip, isActive && styles.chipActive]}
                      onPress={() => onExerciseCountChange(count)}
                      accessibilityRole="radio"
                      accessibilityState={{ selected: isActive }}
                      accessibilityLabel={`${count} ejercicios`}>
                      <Text
                        style={[
                          styles.chipText,
                          isActive && styles.chipTextActive,
                        ]}>
                        {count}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <TouchableOpacity
              style={styles.closeButtonWrapper}
              onPress={onClose}
              activeOpacity={0.88}
              accessibilityRole="button"
              accessibilityLabel="Guardar configuración y cerrar">
              <GradientBox
                colors={GRADIENTS.ctaMint}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.closeButton}>
                <Check size={18} color={COLORS.card} strokeWidth={2.8} />
                <Text style={styles.closeText}>Guardar y Listo</Text>
              </GradientBox>
            </TouchableOpacity>
          </View>
        </View>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(30, 27, 75, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalWrapper: {
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    paddingTop: 32,
  },
  floatingMedallion: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: COLORS.card,
    position: 'absolute',
    top: 0,
    zIndex: 2,
    ...SHADOWS.floating,
  },
  modal: {
    backgroundColor: COLORS.card,
    borderRadius: 28,
    paddingHorizontal: 22,
    paddingTop: 44,
    paddingBottom: 22,
    width: '100%',
    ...SHADOWS.floating,
  },
  title: {
    fontSize: 20,
    fontFamily: FONTS.bold,
    color: COLORS.text,
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  section: {
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: COLORS.textSecondary,
    marginBottom: 10,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: COLORS.surfaceMuted,
    borderWidth: 1.5,
    borderColor: 'transparent',
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primaryDark,
  },
  chipText: {
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: COLORS.textSubtle,
  },
  chipTextActive: {
    color: COLORS.card,
    fontFamily: FONTS.bold,
  },
  helperText: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
    marginTop: 8,
    textAlign: 'center',
  },
  closeButtonWrapper: {
    marginTop: 6,
    borderRadius: 22,
    ...SHADOWS.cta,
  },
  closeButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 15,
    borderRadius: 22,
  },
  closeText: {
    color: COLORS.card,
    fontSize: 16,
    fontFamily: FONTS.bold,
  },
});
