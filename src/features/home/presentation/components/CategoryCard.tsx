import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Check, type LucideIcon } from 'lucide-react-native';
import { COLORS } from '../../../../ui/theme/colors';

export interface CategoryItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  icon: LucideIcon;
  color: string;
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
          borderBottomColor: category.color,
          backgroundColor: COLORS.card,
        },
      ]}
      onPress={onSelect}
      activeOpacity={0.85}
      accessibilityRole="radio"
      accessibilityState={{ selected: isSelected }}
      accessibilityLabel={`${category.title}. ${category.subtitle}`}>
      <View
        style={[
          styles.iconBox,
          {
            backgroundColor: isSelected
              ? `${category.color}15`
              : COLORS.surfaceMuted,
          },
        ]}>
        <Icon
          size={24}
          color={isSelected ? category.color : COLORS.textSubtle}
          strokeWidth={2.5}
        />
      </View>

      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text
            style={[styles.title, isSelected && { color: category.color }]}>
            {category.title}
          </Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{category.badge}</Text>
          </View>
        </View>
        <Text style={styles.subtitle}>{category.subtitle}</Text>
      </View>

      <View
        style={[
          styles.radio,
          isSelected && {
            borderColor: category.color,
            backgroundColor: category.color,
          },
        ]}>
        {isSelected && (
          <Check size={14} color={COLORS.card} strokeWidth={3} />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 16,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderBottomWidth: 4,
    borderBottomColor: COLORS.borderDark,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  info: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 4,
    paddingRight: 8,
  },
  title: {
    flexShrink: 1,
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  badge: {
    backgroundColor: COLORS.surfaceMuted,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSubtle,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textMuted,
    lineHeight: 18,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.borderDark,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
});
