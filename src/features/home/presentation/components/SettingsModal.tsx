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
import { COLORS } from '../../../../ui/theme/colors';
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
        <View style={styles.modal} onStartShouldSetResponder={() => true}>
          <View style={styles.titleRow}>
            <Settings size={22} color={COLORS.primary} strokeWidth={2.4} />
            <Text style={styles.title}>Configuración</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Rango de números:</Text>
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
            <Text style={styles.sectionTitle}>Cantidad de ejercicios:</Text>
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
            style={styles.closeButton}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Guardar configuración y cerrar">
            <Check size={18} color={COLORS.card} strokeWidth={2.8} />
            <Text style={styles.closeText}>Guardar y Listo</Text>
          </TouchableOpacity>
        </View>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(17, 28, 54, 0.79)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modal: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 24,
    width: '100%',
    maxWidth: 360,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderBottomWidth: 5,
    borderBottomColor: COLORS.borderDark,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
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
    borderRadius: 14,
    backgroundColor: COLORS.background,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderBottomWidth: 3,
    borderBottomColor: COLORS.borderDark,
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
    borderBottomColor: COLORS.primaryDark,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  chipTextActive: {
    color: COLORS.primaryDark,
    fontWeight: '800',
  },
  helperText: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 6,
    fontStyle: 'italic',
  },
  closeButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 16,
    marginTop: 10,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    borderBottomWidth: 4,
    borderBottomColor: COLORS.primaryDark,
  },
  closeText: {
    color: COLORS.card,
    fontSize: 16,
    fontWeight: '700',
  },
});
