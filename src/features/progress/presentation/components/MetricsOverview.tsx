import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Sparkles, Clock, Calendar, Target, Trophy } from 'lucide-react-native';
import { ProgressSummary } from '../../../../domain/models/Progress';
import { ExerciseCategory } from '../../../../domain/models/Exercise';
import { formatDurationFriendly } from '../../../../domain/validators/progressCalculator';
import { COLORS } from '../../../../ui/theme/colors';
import { CATEGORY_META, DEFAULT_CATEGORY_META } from '../progressConstants';

interface MetricsOverviewProps {
  summary: ProgressSummary;
}

export const MetricsOverview = ({ summary }: MetricsOverviewProps) => {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      <View style={styles.banner}>
        <View style={styles.bannerIconBox}>
          <Sparkles size={26} color={COLORS.warning} strokeWidth={2.2} />
        </View>
        <View style={styles.bannerTextContainer}>
          <Text style={styles.bannerTitle}>¡Gran esfuerzo!</Text>
          <Text style={styles.bannerSubtitle}>
            {summary.completedSessionsCount > 0
              ? 'Cada sesión de práctica hace que resolver matemáticas sea más fácil y divertido.'
              : 'Empieza tu primera práctica de hoy para registrar tus avances.'}
          </Text>
        </View>
      </View>

      <View style={styles.metricsGrid}>
        <View style={[styles.metricCard, styles.metricCardPrimary]}>
          <Clock
            size={24}
            color={COLORS.primary}
            strokeWidth={2.3}
            style={styles.metricIcon}
          />
          <Text style={styles.metricVal}>
            {formatDurationFriendly(summary.totalPracticeSeconds)}
          </Text>
          <Text style={styles.metricLabel}>Tiempo total</Text>
        </View>

        <View style={[styles.metricCard, styles.metricCardSuccess]}>
          <Calendar
            size={24}
            color={COLORS.success}
            strokeWidth={2.3}
            style={styles.metricIcon}
          />
          <Text style={styles.metricVal}>
            {formatDurationFriendly(summary.todayPracticeSeconds)}
          </Text>
          <Text style={styles.metricLabel}>Tiempo hoy</Text>
        </View>

        <View style={[styles.metricCard, styles.metricCardWarning]}>
          <Target
            size={24}
            color={COLORS.warning}
            strokeWidth={2.3}
            style={styles.metricIcon}
          />
          <Text style={styles.metricVal}>{summary.accuracyPercentage}%</Text>
          <Text style={styles.metricLabel}>Precisión global</Text>
        </View>

        <View style={[styles.metricCard, styles.metricCardDefault]}>
          <Trophy
            size={24}
            color={COLORS.textSecondary}
            strokeWidth={2.3}
            style={styles.metricIcon}
          />
          <Text style={styles.metricVal}>{summary.completedSessionsCount}</Text>
          <Text style={styles.metricLabel}>Sesiones logradas</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Práctica por actividad</Text>
      {Object.keys(summary.categoryStats).length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>
            Aún no has practicado ninguna actividad.
          </Text>
        </View>
      ) : (
        <View style={styles.categoriesBreakdown}>
          {(Object.keys(summary.categoryStats) as ExerciseCategory[]).map(
            catKey => {
              const stat = summary.categoryStats[catKey];
              if (!stat || stat.sessionsCount === 0) return null;
              const meta = CATEGORY_META[catKey] || {
                ...DEFAULT_CATEGORY_META,
                title: catKey,
              };
              const CategoryIcon = meta.icon;
              const catAccuracy =
                stat.questionsAnswered > 0
                  ? Math.round(
                      (stat.correctAnswers / stat.questionsAnswered) * 100,
                    )
                  : 0;

              return (
                <View key={catKey} style={styles.catCard}>
                  <View style={styles.catHeader}>
                    <View
                      style={[
                        styles.catIconBox,
                        { backgroundColor: `${meta.color}15` },
                      ]}>
                      <CategoryIcon
                        size={20}
                        color={meta.color}
                        strokeWidth={2.4}
                      />
                    </View>
                    <View style={styles.catInfo}>
                      <Text style={styles.catTitle}>{meta.title}</Text>
                      <Text style={styles.catSubtitle}>
                        {stat.sessionsCount}{' '}
                        {stat.sessionsCount === 1 ? 'sesión' : 'sesiones'} •{' '}
                        {formatDurationFriendly(stat.totalSeconds)}
                      </Text>
                    </View>
                    <View style={styles.catAccuracyBadge}>
                      <Text style={styles.catAccuracyText}>
                        {catAccuracy}% aciertos
                      </Text>
                    </View>
                  </View>
                </View>
              );
            },
          )}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 30,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    borderRadius: 20,
    padding: 16,
    borderWidth: 2,
    borderColor: COLORS.warningBorder,
    borderBottomWidth: 4,
    borderBottomColor: '#FCD34D',
    marginBottom: 20,
  },
  bannerIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.warningLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  bannerTextContainer: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#92400E',
  },
  bannerSubtitle: {
    fontSize: 13,
    color: '#B45309',
    marginTop: 2,
    lineHeight: 18,
    fontWeight: '500',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 24,
  },
  metricCard: {
    width: '48%',
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
    borderBottomWidth: 4,
    borderBottomColor: COLORS.borderDark,
  },
  metricCardPrimary: {
    backgroundColor: COLORS.primarySoft,
    borderColor: COLORS.primaryBorder,
    borderBottomColor: '#7DD3FC',
  },
  metricCardSuccess: {
    backgroundColor: '#F0FDF4',
    borderColor: '#BBF7D0',
    borderBottomColor: COLORS.successBorder,
  },
  metricCardWarning: {
    backgroundColor: '#FFFBEB',
    borderColor: COLORS.warningBorder,
    borderBottomColor: '#FCD34D',
  },
  metricCardDefault: {
    backgroundColor: COLORS.background,
  },
  metricIcon: {
    marginBottom: 8,
  },
  metricVal: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
  },
  metricLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textMuted,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 12,
  },
  categoriesBreakdown: {
    gap: 10,
  },
  catCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 14,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderBottomWidth: 4,
    borderBottomColor: COLORS.borderDark,
  },
  catHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  catIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  catInfo: {
    flex: 1,
  },
  catTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  catSubtitle: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  catAccuracyBadge: {
    backgroundColor: COLORS.successLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  catAccuracyText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.successDark,
  },
  emptyCard: {
    padding: 20,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emptyText: {
    fontSize: 13,
    color: COLORS.textMuted,
  },
});
