import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Pencil, HelpCircle } from 'lucide-react-native';
import { COLORS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';

interface VerticalOperationViewProps {
  operand1?: number;
  operand2?: number;
  operatorSymbol?: string;
  category: string;
}

export const VerticalOperationView = ({
  operand1 = 0,
  operand2 = 0,
  operatorSymbol = '+',
}: VerticalOperationViewProps) => {
  const formatDigits = (num: number) => {
    return num.toString().padStart(3, ' ');
  };

  const isThreeDigits = operand1 >= 100 || operand2 >= 100;

  return (
    <View style={styles.container}>
      <View style={styles.tipBadge}>
        <Pencil size={14} color="#92400E" strokeWidth={2.4} />
        <Text style={styles.tipText}>
          Resuelve en tu libreta y marca la respuesta
        </Text>
      </View>

      <View style={styles.board}>
        {isThreeDigits && (
          <View style={styles.columnsHeader}>
            <Text style={styles.columnLabel}>C</Text>
            <Text style={styles.columnLabel}>D</Text>
            <Text style={styles.columnLabel}>U</Text>
          </View>
        )}

        <View style={styles.row}>
          <View style={styles.operatorPlaceholder} />
          <Text style={styles.digits}>{formatDigits(operand1)}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.operator}>{operatorSymbol}</Text>
          <Text style={styles.digits}>{formatDigits(operand2)}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.resultRow}>
          <HelpCircle size={28} color={COLORS.primary} strokeWidth={2.4} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    marginVertical: 4,
  },
  tipBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.warningLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.warningBorder,
    marginBottom: 12,
  },
  tipText: {
    fontSize: 12,
    fontFamily: FONTS.semiBold,
    color: '#92400E',
  },
  board: {
    backgroundColor: COLORS.background,
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 28,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
    borderBottomWidth: 4,
    borderBottomColor: COLORS.borderDark,
    minWidth: 220,
  },
  columnsHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: 140,
    paddingRight: 6,
    marginBottom: 6,
    gap: 22,
  },
  columnLabel: {
    fontSize: 12,
    fontFamily: FONTS.bold,
    color: '#94A3B8',
    letterSpacing: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: 150,
  },
  operatorPlaceholder: {
    width: 32,
  },
  operator: {
    width: 32,
    fontSize: 32,
    fontFamily: FONTS.bold,
    color: COLORS.primary,
    textAlign: 'center',
  },
  digits: {
    fontSize: 34,
    fontFamily: FONTS.bold,
    color: COLORS.text,
    letterSpacing: 10,
    fontVariant: ['tabular-nums'],
    textAlign: 'right',
  },
  divider: {
    width: 160,
    height: 4,
    backgroundColor: COLORS.text,
    borderRadius: 2,
    marginVertical: 8,
  },
  resultRow: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
  },
});
