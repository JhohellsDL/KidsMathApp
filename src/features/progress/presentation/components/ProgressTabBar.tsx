import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { TrendingUp, Clock } from 'lucide-react-native';
import { GradientBox } from '../../../../ui/components/GradientBox';
import { COLORS, GRADIENTS, SHADOWS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';

export type ProgressTab = 'summary' | 'history';

interface ProgressTabBarProps {
  activeTab: ProgressTab;
  onTabChange: (tab: ProgressTab) => void;
  sessionsCount: number;
}

export const ProgressTabBar = ({
  activeTab,
  onTabChange,
  sessionsCount,
}: ProgressTabBarProps) => {
  const isSummary = activeTab === 'summary';
  const isHistory = activeTab === 'history';

  return (
    <View style={styles.wrapper}>
      <View style={styles.pillBar} accessibilityRole="tablist">
        <TouchableOpacity
          style={styles.tabTouch}
          onPress={() => onTabChange('summary')}
          activeOpacity={0.85}
          accessibilityRole="tab"
          accessibilityState={{ selected: isSummary }}>
          {isSummary ? (
            <GradientBox
              colors={GRADIENTS.ctaPrimary}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.tabActive}>
              <TrendingUp size={15} color={COLORS.card} strokeWidth={2.5} />
              <Text style={styles.tabTextActive}>Resumen</Text>
            </GradientBox>
          ) : (
            <View style={styles.tabInactive}>
              <TrendingUp
                size={15}
                color={COLORS.textMuted}
                strokeWidth={2.4}
              />
              <Text style={styles.tabText}>Resumen</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabTouch}
          onPress={() => onTabChange('history')}
          activeOpacity={0.85}
          accessibilityRole="tab"
          accessibilityState={{ selected: isHistory }}>
          {isHistory ? (
            <GradientBox
              colors={GRADIENTS.ctaPrimary}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.tabActive}>
              <Clock size={15} color={COLORS.card} strokeWidth={2.5} />
              <Text style={styles.tabTextActive}>
                Historial ({sessionsCount})
              </Text>
            </GradientBox>
          ) : (
            <View style={styles.tabInactive}>
              <Clock size={15} color={COLORS.textMuted} strokeWidth={2.4} />
              <Text style={styles.tabText}>Historial ({sessionsCount})</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 20,
    marginTop: -22,
    marginBottom: 8,
  },
  pillBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 5,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.floating,
  },
  tabTouch: {
    flex: 1,
  },
  tabActive: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 11,
    borderRadius: 20,
  },
  tabInactive: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 11,
    borderRadius: 20,
  },
  tabText: {
    fontSize: 13,
    fontFamily: FONTS.semiBold,
    color: COLORS.textMuted,
  },
  tabTextActive: {
    fontSize: 13,
    fontFamily: FONTS.bold,
    color: COLORS.card,
  },
});
