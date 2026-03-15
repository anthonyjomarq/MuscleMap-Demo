import { useState } from 'react'
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useAppSelector } from '@/store'
import { selectSessionsArray } from '@/store/selectors'
import { useAnalytics } from '@/features/progress/hooks/useAnalytics'
import { StatCard } from '@/components/StatCard'
import { WeeklyVolumeChart } from '@/features/progress/components/charts/WeeklyVolumeChart'
import { VolumeOverTimeChart } from '@/features/progress/components/charts/VolumeOverTimeChart'
import { MuscleDistributionChart } from '@/features/progress/components/charts/MuscleDistributionChart'
import { MuscleBreakdown } from '@/features/progress/components/MuscleBreakdown'
import { EmptyState } from '@/components/EmptyState'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

type Period = 'week' | 'month' | 'all'

export default function Analytics() {
  const [period, setPeriod] = useState<Period>('week')
  const sessions = useAppSelector(selectSessionsArray)
  const weightUnit = useAppSelector((state) => state.settings.weightUnit)
  const { totalSets, volumeLoad, workoutCount } = useAnalytics(period)

  if (sessions.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <Text style={styles.headerEmpty}>Analytics</Text>
        <EmptyState
          icon="📊"
          title="No data yet"
          message="Start tracking your workouts to see analytics and insights"
        />
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.header}>Analytics</Text>

        <View style={styles.periodSelector}>
          {(['week', 'month', 'all'] as const).map((p) => (
            <Pressable
              key={p}
              style={[styles.periodPill, period === p && styles.periodPillActive]}
              onPress={() => setPeriod(p)}
            >
              <Text style={[styles.periodText, period === p && styles.periodTextActive]}>
                {p === 'week' ? 'This Week' : p === 'month' ? 'This Month' : 'All Time'}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statWrapper}>
            <StatCard label="Total Sets" value={totalSets} />
          </View>
          <View style={styles.statWrapper}>
            <StatCard label="Volume Load" value={Math.round(volumeLoad)} suffix={weightUnit} />
          </View>
          <View style={styles.statWrapper}>
            <StatCard label="Workouts" value={workoutCount} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Progress</Text>
          <View style={styles.chartCard}>
            <VolumeOverTimeChart />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Muscle Split</Text>
          <View style={styles.chartCard}>
            <MuscleDistributionChart />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Volume by Muscle</Text>
          <View style={styles.chartCard}>
            <WeeklyVolumeChart />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Muscle Breakdown</Text>
          <MuscleBreakdown />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    paddingBottom: 120,
    gap: spacing.lg,
  },
  header: {
    color: colors.text.primary,
    fontSize: fontSize.xxl,
    fontWeight: '700',
  },
  headerEmpty: {
    color: colors.text.primary,
    fontSize: fontSize.xxl,
    fontWeight: '700',
    padding: spacing.md,
  },
  periodSelector: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  periodPill: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  periodPillActive: {
    backgroundColor: colors.accent,
  },
  periodText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  periodTextActive: {
    color: colors.bg.primary,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statWrapper: {
    flex: 1,
  },
  section: {
    gap: spacing.md,
  },
  sectionTitle: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
  },
  chartCard: {
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  breakdownCard: {
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    maxHeight: 400,
  },
})
