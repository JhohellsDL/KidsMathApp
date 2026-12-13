import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  Star,
  BarChart3,
  Settings,
  Sparkles,
  FileDown,
} from 'lucide-react-native';
import { Avatar } from '../../../../ui/components/Avatar';
import { GradientBox } from '../../../../ui/components/GradientBox';
import { COLORS, GRADIENTS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';

interface HomeHeaderProps {
  totalPoints: number;
  topInset: number;
  onOpenWorksheet: () => void;
  onOpenProgress: () => void;
  onOpenSettings: () => void;
}

const ACTION_HIT_SLOP = { top: 8, bottom: 8, left: 8, right: 8 };

export const HomeHeader = ({
  totalPoints,
  topInset,
  onOpenWorksheet,
  onOpenProgress,
  onOpenSettings,
}: HomeHeaderProps) => {
  return (
    <GradientBox
      colors={GRADIENTS.hero}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.hero, { paddingTop: topInset + 14 }]}>
      <View style={styles.decorOrbRight} />
      <View style={styles.decorOrbLeft} />

      <View style={styles.topBar}>
        <View style={styles.avatarRow}>
          <View style={styles.avatarRing}>
            <Avatar size={46} />
          </View>
          <View
            style={styles.pointsBadge}
            accessible
            accessibilityLabel={`${totalPoints} puntos acumulados`}>
            <Star
              size={15}
              color="#FDE68A"
              fill="#FDE68A"
              strokeWidth={2.2}
            />
            <Text style={styles.pointsText}>{totalPoints} pts</Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.glassButton}
            onPress={onOpenWorksheet}
            activeOpacity={0.75}
            hitSlop={ACTION_HIT_SLOP}
            accessibilityRole="button"
            accessibilityLabel="Generar ficha en PDF">
            <FileDown size={18} color={COLORS.card} strokeWidth={2.3} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.glassButton}
            onPress={onOpenProgress}
            activeOpacity={0.75}
            hitSlop={ACTION_HIT_SLOP}
            accessibilityRole="button"
            accessibilityLabel="Ver progreso">
            <BarChart3 size={18} color={COLORS.card} strokeWidth={2.3} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.glassButton}
            onPress={onOpenSettings}
            activeOpacity={0.75}
            hitSlop={ACTION_HIT_SLOP}
            accessibilityRole="button"
            accessibilityLabel="Abrir configuración">
            <Settings size={18} color={COLORS.card} strokeWidth={2.3} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.greetingBlock}>
        <View style={styles.greetingPill}>
          <Sparkles size={13} color="#FDE68A" strokeWidth={2.5} />
          <Text style={styles.greetingPillText}>¡Hora de jugar!</Text>
        </View>
        <Text style={styles.title}>¿Qué practicamos hoy?</Text>
        <Text style={styles.subtitle}>
          Elige una aventura matemática y suma estrellas
        </Text>
      </View>
    </GradientBox>
  );
};

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: 20,
    paddingBottom: 38,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  decorOrbRight: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    top: -40,
    right: -35,
  },
  decorOrbLeft: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    bottom: -25,
    left: -25,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatarRing: {
    borderRadius: 26,
    padding: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  pointsText: {
    fontSize: 14,
    fontFamily: FONTS.bold,
    color: COLORS.card,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  glassButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.32)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  greetingBlock: {
    gap: 4,
  },
  greetingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    marginBottom: 4,
  },
  greetingPillText: {
    fontSize: 12,
    fontFamily: FONTS.semiBold,
    color: COLORS.card,
  },
  title: {
    fontSize: 24,
    fontFamily: FONTS.bold,
    color: COLORS.card,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: 'rgba(255, 255, 255, 0.88)',
  },
});
