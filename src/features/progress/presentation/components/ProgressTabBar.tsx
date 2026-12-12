import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { TrendingUp, Clock } from 'lucide-react-native';
import { COLORS } from '../../../../ui/theme/colors';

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
    <View style={styles.tabBar} accessibilityRole="tablist">
      <TouchableOpacity
        style={[styles.tab, isSummary && styles.tabActive]}
        onPress={() => onTabChange('summary')}
        activeOpacity={0.8}
        accessibilityRole="tab"
        accessibilityState={{ selected: isSummary }}>
        <TrendingUp
          size={16}
          color={isSummary ? COLORS.primaryDark : COLORS.textMuted}
          strokeWidth={2.4}
        />
        <Text style={[styles.tabText, isSummary && styles.tabTextActive]}>
          Resumen
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.tab, isHistory && styles.tabActive]}
        onPress={() => onTabChange('history')}
        activeOpacity={0.8}
        accessibilityRole="tab"
        accessibilityState={{ selected: isHistory }}>
        <Clock
          size={16}
          color={isHistory ? COLORS.primaryDark : COLORS.textMuted}
          strokeWidth={2.4}
        />
        <Text style={[styles.tabText, isHistory && styles.tabTextActive]}>
          Historial ({sessionsCount})
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 10,
    backgroundColor: COLORS.card,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
    borderBottomWidth: 3,
    borderBottomColor: COLORS.borderDark,
  },
  tabActive: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
    borderBottomColor: COLORS.primaryDark,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  tabTextActive: {
    color: COLORS.primaryDark,
    fontWeight: '800',
  },
});
