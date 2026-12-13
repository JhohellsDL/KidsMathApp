import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { Trash2, ShieldCheck } from 'lucide-react-native';
import { GradientBox } from '../../../../ui/components/GradientBox';
import { COLORS, GRADIENTS, SHADOWS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';

interface ClearHistoryModalProps {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ClearHistoryModal = ({
  visible,
  onConfirm,
  onCancel,
}: ClearHistoryModalProps) => {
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
            colors={['#FB7185', '#EF4444']}
            style={styles.floatingMedallion}>
            <Trash2 size={28} color={COLORS.card} strokeWidth={2.3} />
          </GradientBox>

          <View style={styles.modal}>
            <Text style={styles.title}>¿Borrar historial?</Text>
            <Text style={styles.message}>
              Se reiniciarán tus estadísticas y sesiones registradas en este
              dispositivo.
            </Text>

            <View style={styles.buttonStack}>
              <TouchableOpacity
                style={styles.cancelWrapper}
                onPress={onCancel}
                activeOpacity={0.88}
                accessibilityRole="button"
                accessibilityLabel="Conservar datos">
                <GradientBox
                  colors={GRADIENTS.ctaPrimary}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.button}>
                  <ShieldCheck size={18} color={COLORS.card} strokeWidth={2.4} />
                  <Text style={styles.cancelText}>No, conservar datos</Text>
                </GradientBox>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.deleteButton]}
                onPress={onConfirm}
                activeOpacity={0.85}
                accessibilityRole="button"
                accessibilityLabel="Confirmar borrar todo">
                <Text style={styles.deleteText}>Sí, borrar todo</Text>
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
  cancelWrapper: {
    width: '100%',
    borderRadius: 22,
    ...SHADOWS.card,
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
  cancelText: {
    color: COLORS.card,
    fontSize: 15,
    fontFamily: FONTS.bold,
  },
  deleteButton: {
    backgroundColor: COLORS.dangerLight,
  },
  deleteText: {
    color: COLORS.danger,
    fontSize: 15,
    fontFamily: FONTS.bold,
  },
});
