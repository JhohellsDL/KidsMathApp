import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Trophy, PauseCircle } from 'lucide-react-native';
import { SessionRecord } from '../../../../domain/models/Progress';
import {
  formatDurationFriendly,
  formatSessionDate,
} from '../../../../domain/validators/progressCalculator';
import { COLORS, SHADOWS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';
import { CATEGORY_META, DEFAULT_CATEGORY_META } from '../progressConstants';

interface SessionCardProps {
  session: SessionRecord;
}

export const SessionCard = ({ session }: SessionCardProps) => {
  const meta = CATEGORY_META[session.category] || {
    ...DEFAULT_CATEGORY_META,
    title: session.category,
  };
  const CategoryIcon = meta.icon;
  const isCompleted = session.status === 'completed';
  const accuracy =
    session.questionsAnswered > 0
      ? Math.round((session.correctAnswers / session.questionsAnswered) * 100)
      : 0;

  return (
    <View style={styles.sessionCard}>
      <View style={styles.sessionHeader}>
        <View style={styles.sessionTitleRow}>
          <View
            style={[styles.iconBox, { backgroundColor: `${meta.color}18` }]}>
            <CategoryIcon size={19} color={meta.color} strokeWidth={2.4} />
          </View>
          <View>
            <Text style={styles.sessionCategoryTitle}>{meta.title}</Text>
            <Text style={styles.sessionDate}>
              {formatSessionDate(session.startedAt)}
            </Text>
          </View>
        </View>
        <View
          style={[
            styles.statusBadge,
            isCompleted ? styles.statusCompleted : styles.statusInterrupted,
          ]}>
          {isCompleted ? (
            <Trophy size={12} color={COLORS.successDark} strokeWidth={2.4} />
          ) : (
            <PauseCircle size={12} color={COLORS.textMuted} strokeWidth={2.4} />
          )}
          <Text
            style={[
              styles.statusText,
              isCompleted
                ? styles.statusCompletedText
                : styles.statusInterruptedText,
            ]}>
            {isCompleted ? 'Completada' : 'Práctica breve'}
          </Text>
        </View>
      </View>

      <View style={styles.sessionStatsGrid}>
        <View style={styles.sessionStatCol}>
          <Text style={styles.sessionStatLabel}>Resultado</Text>
          <Text style={styles.sessionStatVal}>
            {session.correctAnswers} / {session.questionsAnswered}
          </Text>
        </View>
        <View style={styles.sessionStatCol}>
          <Text style={styles.sessionStatLabel}>Precisión</Text>
          <Text style={styles.sessionStatVal}>{accuracy}%</Text>
        </View>
        <View style={styles.sessionStatCol}>
          <Text style={styles.sessionStatLabel}>Duración</Text>
          <Text style={styles.sessionStatVal}>
            {formatDurationFriendly(session.durationSeconds)}
          </Text>
        </View>
        <View style={styles.sessionStatCol}>
          <Text style={styles.sessionStatLabel}>Puntos</Text>
          <Text style={[styles.sessionStatVal, styles.pointsVal]}>
            +{session.totalPointsEarned}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sessionCard: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
    ...SHADOWS.card,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sessionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  sessionCategoryTitle: {
    fontSize: 15,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  sessionDate: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
    marginTop: 1,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  statusCompleted: {
    backgroundColor: COLORS.successLight,
  },
  statusInterrupted: {
    backgroundColor: COLORS.surfaceMuted,
  },
  statusText: {
    fontSize: 11,
    fontFamily: FONTS.semiBold,
  },
  statusCompletedText: {
    color: COLORS.successDark,
  },
  statusInterruptedText: {
    color: COLORS.textMuted,
  },
  sessionStatsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.background,
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  sessionStatCol: {
    alignItems: 'center',
  },
  sessionStatLabel: {
    fontSize: 11,
    fontFamily: FONTS.medium,
    color: COLORS.textMuted,
    marginBottom: 2,
  },
  sessionStatVal: {
    fontSize: 13,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  pointsVal: {
    color: COLORS.warning,
  },
});
