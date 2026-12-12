import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Trophy, PauseCircle } from 'lucide-react-native';
import { SessionRecord } from '../../../../domain/models/Progress';
import {
  formatDurationFriendly,
  formatSessionDate,
} from '../../../../domain/validators/progressCalculator';
import { COLORS } from '../../../../ui/theme/colors';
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
            style={[
              styles.iconBox,
              { backgroundColor: `${meta.color}15` },
            ]}>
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
    borderRadius: 20,
    padding: 16,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderBottomWidth: 4,
    borderBottomColor: COLORS.borderDark,
    marginBottom: 12,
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
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  sessionCategoryTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.text,
  },
  sessionDate: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 1,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  statusCompleted: {
    backgroundColor: COLORS.successLight,
  },
  statusInterrupted: {
    backgroundColor: COLORS.surfaceMuted,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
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
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  sessionStatCol: {
    alignItems: 'center',
  },
  sessionStatLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textMuted,
    marginBottom: 2,
  },
  sessionStatVal: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.text,
  },
  pointsVal: {
    color: COLORS.warning,
  },
});
