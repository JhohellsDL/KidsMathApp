import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Star, BarChart3, Settings } from 'lucide-react-native';
import { Avatar } from '../../../../ui/components/Avatar';
import { COLORS } from '../../../../ui/theme/colors';

interface HomeHeaderProps {
  totalPoints: number;
  onOpenProgress: () => void;
  onOpenSettings: () => void;
}

const PROGRESS_HIT_SLOP = { top: 6, bottom: 6, left: 6, right: 6 };
const SETTINGS_HIT_SLOP = { top: 8, bottom: 8, left: 8, right: 8 };

export const HomeHeader = ({
  totalPoints,
  onOpenProgress,
  onOpenSettings,
}: HomeHeaderProps) => {
  return (
    <View style={styles.header}>
      <View style={styles.avatarRow}>
        <View style={styles.avatarCircle}>
          <Avatar size={48} />
        </View>
        <View
          style={styles.pointsBadge}
          accessible
          accessibilityLabel={`${totalPoints} puntos acumulados`}>
          <Star
            size={16}
            color={COLORS.warning}
            fill={COLORS.warning}
            strokeWidth={2.2}
          />
          <Text style={styles.pointsText}>{totalPoints}</Text>
        </View>
      </View>

      <View style={styles.headerActions}>
        <TouchableOpacity
          style={styles.progressButton}
          onPress={onOpenProgress}
          activeOpacity={0.75}
          hitSlop={PROGRESS_HIT_SLOP}
          accessibilityRole="button"
          accessibilityLabel="Ver progreso">
          <BarChart3 size={15} color={COLORS.primary} strokeWidth={2.4} />
          <Text style={styles.progressBtnText}>Progreso</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.settingsButton}
          onPress={onOpenSettings}
          activeOpacity={0.7}
          hitSlop={SETTINGS_HIT_SLOP}
          accessibilityRole="button"
          accessibilityLabel="Abrir configuración">
          <Settings size={19} color={COLORS.textSecondary} strokeWidth={2.2} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatarCircle: {
    backgroundColor: COLORS.card,
    borderRadius: 25,
    padding: 2,
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.warningLight,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.warningBorder,
  },
  pointsText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.warning,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.primaryBorder,
  },
  progressBtnText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primary,
  },
  settingsButton: {
    backgroundColor: COLORS.surfaceMuted,
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
});
