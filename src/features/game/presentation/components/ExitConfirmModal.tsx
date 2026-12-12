import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { Home, Rocket } from 'lucide-react-native';
import { COLORS } from '../../../../ui/theme/colors';

interface ExitConfirmModalProps {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ExitConfirmModal = ({
  visible,
  onConfirm,
  onCancel,
}: ExitConfirmModalProps) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      statusBarTranslucent={true}
      onRequestClose={onCancel}>
      <Pressable style={styles.overlay} onPress={onCancel}>
        <View style={styles.modal} onStartShouldSetResponder={() => true}>
          <View style={styles.iconCircle}>
            <Home size={32} color={COLORS.primary} strokeWidth={2.2} />
          </View>

          <Text style={styles.title}>¿Deseas salir?</Text>
          <Text style={styles.message}>
            Tu progreso de esta ronda se reiniciará si vuelves al menú
            principal.
          </Text>

          <View style={styles.buttonStack}>
            <TouchableOpacity
              style={[styles.button, styles.continueButton]}
              onPress={onCancel}
              activeOpacity={0.85}
              accessibilityRole="button"
              accessibilityLabel="Seguir practicando">
              <Rocket size={18} color={COLORS.card} strokeWidth={2.4} />
              <Text style={styles.continueText}>Seguir practicando</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.exitButton]}
              onPress={onConfirm}
              activeOpacity={0.85}
              accessibilityRole="button"
              accessibilityLabel="Salir al inicio">
              <Text style={styles.exitText}>Salir al inicio</Text>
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
    maxWidth: 340,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
    borderBottomWidth: 5,
    borderBottomColor: COLORS.borderDark,
  },
  iconCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    borderWidth: 2,
    borderColor: COLORS.primaryBorder,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
    paddingHorizontal: 8,
  },
  buttonStack: {
    width: '100%',
    gap: 10,
  },
  button: {
    width: '100%',
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButton: {
    backgroundColor: COLORS.success,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    borderBottomWidth: 4,
    borderBottomColor: COLORS.successDark,
  },
  continueText: {
    color: COLORS.card,
    fontSize: 16,
    fontWeight: '800',
  },
  exitButton: {
    backgroundColor: COLORS.surfaceMuted,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderBottomWidth: 3,
    borderBottomColor: COLORS.borderDark,
  },
  exitText: {
    color: COLORS.textMuted,
    fontSize: 15,
    fontWeight: '700',
  },
});
