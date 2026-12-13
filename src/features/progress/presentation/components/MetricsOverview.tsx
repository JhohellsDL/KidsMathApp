import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Sparkles, Clock, Calendar, Target, Trophy } from 'lucide-react-native';
import { ProgressSummary } from '../../../../domain/models/Progress';
import { ExerciseCategory } from '../../../../domain/models/Exercise';
import { formatDurationFriendly } from '../../../../domain/validators/progressCalculator';
import { COLORS, SHADOWS } from '../../../../ui/theme/colors';
import { FONTS } from '../../../../ui/theme/typography';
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
          <Sparkles size={24} color={COLORS.warning} strokeWidth={2.3} />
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
        <View style={styles.metricCard}>
          <View style={[styles.metricIconBox, styles.primaryIconBg]}>
            <Clock size={20} color={COLORS.primary} strokeWidth={2.4} />
          </View>
          <Text style={styles.metricVal}>
            {formatDurationFriendly(summary.totalPracticeSeconds)}
          </Text>
          <Text style={styles.metricLabel}>Tiempo total</Text>
        </View>

        <View style={styles.metricCard}>
          <View style={[styles.metricIconBox, styles.successIconBg]}>
            <Calendar size={20} color={COLORS.success} strokeWidth={2.4} />
          </View>
          <Text style={styles.metricVal}>
            {formatDurationFriendly(summary.todayPracticeSeconds)}
          </Text>
          <Text style={styles.metricLabel}>Tiempo hoy</Text>
        </View>

        <View style={styles.metricCard}>
          <View style={[styles.metricIconBox, styles.warningIconBg]}>
            <Target size={20} color={COLORS.warning} strokeWidth={2.4} />
          </View>
          <Text style={styles.metricVal}>{summary.accuracyPercentage}%</Text>
          <Text style={styles.metricLabel}>Precisión global</Text>
        </View>

        <View style={styles.metricCard}>
          <View style={[styles.metricIconBox, styles.accentIconBg]}>
            <Trophy size={20} color={COLORS.accent} strokeWidth={2.4} />
          </View>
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
                        { backgroundColor: `${meta.color}18` },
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
    paddingTop: 12,
    paddingBottom: 30,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.warningBorder,
    marginBottom: 18,
    ...SHADOWS.card,
  },
  bannerIconBox: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: COLORS.warningLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  bannerTextContainer: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 15,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  bannerSubtitle: {
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
    marginTop: 2,
    lineHeight: 18,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
    marginBottom: 24,
  },
  metricCard: {
    width: '48%',
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.card,
  },
  metricIconBox: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  primaryIconBg: {
    backgroundColor: COLORS.primaryLight,
  },
  successIconBg: {
    backgroundColor: COLORS.successLight,
  },
  warningIconBg: {
    backgroundColor: COLORS.warningLight,
  },
  accentIconBg: {
    backgroundColor: COLORS.accentLight,
  },
  metricVal: {
    fontSize: 19,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  metricLabel: {
    fontSize: 12,
    fontFamily: FONTS.medium,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 17,
    fontFamily: FONTS.bold,
    color: COLORS.text,
    marginBottom: 12,
    letterSpacing: -0.2,
  },
  categoriesBreakdown: {
    gap: 10,
  },
  catCard: {
    backgroundColor: COLORS.card,
    borderRadius: 22,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.card,
  },
  catHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  catIconBox: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  catInfo: {
    flex: 1,
  },
  catTitle: {
    fontSize: 15,
    fontFamily: FONTS.bold,
    color: COLORS.text,
  },
  catSubtitle: {
    fontSize: 12,
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  catAccuracyBadge: {
    backgroundColor: COLORS.successLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  catAccuracyText: {
    fontSize: 12,
    fontFamily: FONTS.bold,
    color: COLORS.successDark,
  },
  emptyCard: {
    padding: 20,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emptyText: {
    fontSize: 13,
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
  },
});
