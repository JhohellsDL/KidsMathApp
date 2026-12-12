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
import { COLORS } from '../../../../ui/theme/colors';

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
        <View style={styles.modal} onStartShouldSetResponder={() => true}>
          <View style={styles.iconCircle}>
            <Trash2 size={30} color={COLORS.danger} strokeWidth={2.2} />
          </View>

          <Text style={styles.title}>¿Borrar historial?</Text>
          <Text style={styles.message}>
            Se reiniciarán tus estadísticas y sesiones registradas en este
            dispositivo.
          </Text>

          <View style={styles.buttonStack}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={onCancel}
              activeOpacity={0.85}
              accessibilityRole="button"
              accessibilityLabel="Conservar datos">
              <ShieldCheck size={18} color={COLORS.card} strokeWidth={2.4} />
              <Text style={styles.cancelText}>No, conservar datos</Text>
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
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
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
    backgroundColor: COLORS.dangerLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    borderWidth: 2,
    borderColor: COLORS.dangerBorder,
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
  cancelButton: {
    backgroundColor: COLORS.primary,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    borderBottomWidth: 4,
    borderBottomColor: COLORS.primaryDark,
  },
  cancelText: {
    color: COLORS.card,
    fontSize: 16,
    fontWeight: '800',
  },
  deleteButton: {
    backgroundColor: COLORS.dangerLight,
    borderWidth: 2,
    borderColor: COLORS.dangerBorder,
    borderBottomWidth: 3,
    borderBottomColor: '#FCA5A5',
  },
  deleteText: {
    color: COLORS.danger,
    fontSize: 15,
    fontWeight: '800',
  },
});
