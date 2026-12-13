import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Check, type LucideIcon } from 'lucide-react-native';
import { GradientBox } from '../../../../ui/components/GradientBox';
import { COLORS, SHADOWS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';

export interface CategoryItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  icon: LucideIcon;
  color: string;
  gradient: readonly [string, string];
}

interface CategoryCardProps {
  category: CategoryItem;
  isSelected: boolean;
  onSelect: () => void;
}

export const CategoryCard = ({
  category,
  isSelected,
  onSelect,
}: CategoryCardProps) => {
  const Icon = category.icon;

  return (
    <TouchableOpacity
      style={[
        styles.card,
        isSelected && {
          borderColor: category.color,
          backgroundColor: COLORS.card,
          shadowColor: category.color,
          shadowOpacity: 0.22,
        },
      ]}
      onPress={onSelect}
      activeOpacity={0.86}
      accessibilityRole="radio"
      accessibilityState={{ selected: isSelected }}
      accessibilityLabel={`${category.title}. ${category.subtitle}`}>
      <View style={styles.topRow}>
        <GradientBox
          colors={category.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.iconTile}>
          <Icon size={24} color={COLORS.card} strokeWidth={2.6} />
        </GradientBox>

        {isSelected ? (
          <View
            style={[
              styles.checkBadge,
              { backgroundColor: category.color },
            ]}>
            <Check size={13} color={COLORS.card} strokeWidth={3} />
          </View>
        ) : (
          <View style={styles.exampleBadge}>
            <Text style={styles.exampleText}>{category.badge}</Text>
          </View>
        )}
      </View>

      <Text
        style={[styles.title, isSelected && { color: category.color }]}
        numberOfLines={1}>
        {category.title}
      </Text>
      <Text style={styles.subtitle} numberOfLines={2}>
        {category.subtitle}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 15,
    borderWidth: 2,
    borderColor: 'transparent',
    ...SHADOWS.card,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  iconTile: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exampleBadge: {
    backgroundColor: COLORS.surfaceMuted,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  exampleText: {
    fontSize: 11,
    fontFamily: FONTS.semiBold,
    color: COLORS.textSubtle,
  },
  title: {
    fontSize: 15,
    fontFamily: FONTS.bold,
    color: COLORS.text,
    marginBottom: 2,
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
    lineHeight: 16,
  },
});
