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
import { GradientBox } from '../../../../ui/components/GradientBox';
import { COLORS, GRADIENTS, SHADOWS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';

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
        <View style={styles.modalWrapper} onStartShouldSetResponder={() => true}>
          <GradientBox
            colors={GRADIENTS.hero}
            style={styles.floatingMedallion}>
            <Home size={28} color={COLORS.card} strokeWidth={2.3} />
          </GradientBox>

          <View style={styles.modal}>
            <Text style={styles.title}>¿Deseas salir?</Text>
            <Text style={styles.message}>
              Tu progreso de esta ronda se reiniciará si vuelves al menú
              principal.
            </Text>

            <View style={styles.buttonStack}>
              <TouchableOpacity
                style={styles.continueWrapper}
                onPress={onCancel}
                activeOpacity={0.88}
                accessibilityRole="button"
                accessibilityLabel="Seguir practicando">
                <GradientBox
                  colors={GRADIENTS.ctaMint}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.button}>
                  <Rocket size={18} color={COLORS.card} strokeWidth={2.4} />
                  <Text style={styles.continueText}>Seguir practicando</Text>
                </GradientBox>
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
    maxWidth: 340,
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
    alignItems: 'center',
    ...SHADOWS.floating,
  },
  title: {
    fontSize: 21,
    fontFamily: FONTS.bold,
    color: COLORS.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    fontFamily: FONTS.regular,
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
  continueWrapper: {
    width: '100%',
    borderRadius: 22,
    ...SHADOWS.cta,
  },
  button: {
    width: '100%',
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 15,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueText: {
    color: COLORS.card,
    fontSize: 15,
    fontFamily: FONTS.bold,
  },
  exitButton: {
    backgroundColor: COLORS.surfaceMuted,
  },
  exitText: {
    color: COLORS.textSubtle,
    fontSize: 15,
    fontFamily: FONTS.semiBold,
  },
});
