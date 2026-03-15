import React, { useState, useCallback, useMemo } from 'react'
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import { TrendingUp, TrendingDown, Flame, Play } from 'lucide-react-native'
import { useStats } from '@/features/progress/hooks/useStats'
import { useMuscleFrequencyMap } from '@/features/progress/hooks/useMuscleFrequencyMap'
import { useMuscleIntensity } from '@/features/progress/hooks/useMuscleIntensity'
import { useMuscleRecoveryMap } from '@/features/progress/hooks/useMuscleRecoveryMap'
import { useAnalytics } from '@/features/progress/hooks/useAnalytics'
import { useAppSelector } from '@/store'
import { selectSessionsWithSets } from '@/store/selectors'
import { AnatomyMuscleMap } from '@/features/progress/components/anatomy/AnatomyMuscleMap'
import { MuscleInfoSheet } from '@/features/progress/components/anatomy/MuscleInfoSheet'
import { MuscleRecoveryInfo } from '@/features/progress/utils/muscleVolume'
import { MuscleGroup, WorkoutSessionWithSets } from '@/types'
import { MuscleBreakdown } from '@/features/progress/components/MuscleBreakdown'
import { WeeklySummary } from '@/features/workouts/components/WeeklySummary'
import { XPProgressBar } from '@/features/progress/components/XPProgressBar'
import { TrainingInsights } from '@/features/progress/components/TrainingInsights'
import { getWeeklyComparison } from '@/features/progress/utils/analyticsCalculations'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import { EXERCISES } from '@/data/exercises'

type Period = 'week' | 'month' | 'all'

interface DynamicAccentCardProps {
  activeWorkout: { exercises: unknown[] } | null
  lastSession: WorkoutSessionWithSets | null
  lastSessionVolume: number
  recentPR: { exerciseName: string; value: number; unit: string } | null
  periodSets: number
  periodLabel: string
  weightUnit: string
}

function DynamicAccentCard({
  activeWorkout,
  lastSession,
  lastSessionVolume,
  recentPR,
  periodSets,
  periodLabel,
  weightUnit,
}: DynamicAccentCardProps): React.ReactElement {
  // Priority 1: active workout in progress
  if (activeWorkout) {
    const setCount = activeWorkout.exercises.reduce(
      (acc: number, ex: unknown) => acc + ((ex as { sets?: unknown[] }).sets?.length ?? 0),
      0
    )
    return (
      <View style={styles.accentCard}>
        <View>
          <Text style={styles.accentCardLabel}>In Progress</Text>
          <Text style={styles.accentCardValue}>{setCount} sets</Text>
          <Text style={styles.accentCardSub}>workout active</Text>
        </View>
        <Play size={20} color={colors.accent} />
      </View>
    )
  }

  // Priority 2: session finished < 2 hours ago
  if (lastSession) {
    const twoHoursAgo = Date.now() - 2 * 60 * 60 * 1000
    const sessionTime = new Date(lastSession.updatedAt).getTime()
    if (sessionTime > twoHoursAgo) {
      if (recentPR) {
        return (
          <View style={styles.accentCard}>
            <View>
              <Text style={styles.accentCardLabel}>New Personal Record 🏆</Text>
              <Text style={styles.accentCardValue}>{recentPR.exerciseName}</Text>
              <Text style={styles.accentCardSub}>{recentPR.value} {recentPR.unit}</Text>
            </View>
          </View>
        )
      }
      const vol = lastSessionVolume >= 1000
        ? `${(lastSessionVolume / 1000).toFixed(1)}K`
        : Math.round(lastSessionVolume).toString()
      return (
        <View style={styles.accentCard}>
          <View>
            <Text style={styles.accentCardLabel}>Great session!</Text>
            <Text style={styles.accentCardValue}>{vol} {weightUnit}</Text>
            <Text style={styles.accentCardSub}>volume moved</Text>
          </View>
          <Flame size={20} color={colors.warning} />
        </View>
      )
    }
  }

  // Default: total sets for period
  return (
    <View style={styles.accentCard}>
      <View>
        <Text style={styles.accentCardLabel}>{periodLabel}</Text>
        <Text style={styles.accentCardValue}>{periodSets} sets</Text>
        <Text style={styles.accentCardSub}>completed</Text>
      </View>
    </View>
  )
}

export default function Home() {
  const [period, setPeriod] = useState<Period>('week')
  const [selectedMuscleInfo, setSelectedMuscleInfo] = useState<MuscleRecoveryInfo | null>(null)

  const {
    totalSets,
    consecutiveWeeks,
  } = useStats()

  const sessions = useAppSelector(selectSessionsWithSets)
  const weightUnit = useAppSelector((state) => state.settings.weightUnit)
  const savedActiveWorkout = useAppSelector((state) => state.workout.activeWorkout)
  const muscleIntensity = useMuscleIntensity(period)
  const { intensityData: recoveryIntensity, recoveryInfo } = useMuscleRecoveryMap()
  const frequencyIntensity = useMuscleFrequencyMap()

  const handleMuscleTap = useCallback((muscle: MuscleGroup) => {
    const info = recoveryInfo.find((r) => r.muscle === muscle)
    if (info) setSelectedMuscleInfo(info)
  }, [recoveryInfo])
  const { totalSets: periodSets, volumeLoad, workoutCount } = useAnalytics(period)

  const legendConfig: Record<Period, { label: string; dots: string[]; sub: string }> = {
    week: {
      label: 'Recovery Status',
      dots: ['#4ade80', '#60a5fa', '#fb923c', '#ef4444'],
      sub: 'Ready → Recovering → Fatigued',
    },
    month: {
      label: 'Volume Intensity',
      dots: [colors.intensity.none, colors.intensity.low, colors.intensity.medium, colors.intensity.high, colors.intensity.higher, colors.intensity.max],
      sub: 'None → Low → Moderate → High → Very High → Max',
    },
    all: {
      label: 'Training Frequency',
      dots: [colors.intensity.none, colors.intensity.low, colors.intensity.medium, colors.intensity.high, colors.intensity.higher, colors.intensity.max],
      sub: 'Never → Rare → Moderate → Frequent → Very Frequent → Always',
    },
  }
  const isNewUser = totalSets === 0

  const getPeriodLabel = () => {
    switch (period) {
      case 'week': return 'This Week'
      case 'month': return 'This Month'
      case 'all': return 'All Time'
    }
  }

  const { volumeChangePercent, workoutChange } = getWeeklyComparison(sessions)

  const prRecords = useAppSelector((state) => state.personalRecords.records)

  const lastSession = useMemo(() => {
    const sorted = [...sessions].sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    return sorted[0] ?? null
  }, [sessions])

  const recentPR = useMemo(() => {
    const twoHoursAgo = Date.now() - 2 * 60 * 60 * 1000
    const recent = Object.values(prRecords)
      .filter((pr) => new Date(pr.date).getTime() > twoHoursAgo)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0]
    if (!recent) return null
    const exercise = EXERCISES.find((e) => e.id === recent.exerciseId)
    const exerciseName = exercise?.name ?? recent.exerciseId
    const unit = recent.type === 'weight' ? weightUnit : recent.type === 'reps' ? 'reps' : weightUnit
    return { exerciseName, value: recent.value, unit }
  }, [prRecords, weightUnit])

  const lastSessionVolume = useMemo(() => {
    if (!lastSession) return 0
    return lastSession.sets.reduce((acc, s) => acc + (s.weight * s.reps), 0)
  }, [lastSession])

  const formatVolume = (vol: number) => {
    if (vol >= 1000000) return `${(vol / 1000000).toFixed(1)}M`
    if (vol >= 1000) return `${(vol / 1000).toFixed(1)}K`
    return Math.round(vol).toString()
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>MuscleMap</Text>
            <Text style={styles.subtitle}>{getPeriodLabel()} Overview</Text>
          </View>
        </View>

        {/* Resume Paused Workout Banner */}
        {savedActiveWorkout && (
          <Pressable
            style={styles.resumeBanner}
            onPress={() => router.push('/(tabs)/workouts')}
          >
            <View style={styles.resumeIconCircle}>
              <Play size={16} color={colors.bg.primary} fill={colors.bg.primary} />
            </View>
            <View style={styles.resumeTextContainer}>
              <Text style={styles.resumeTitle}>Workout In Progress</Text>
              <Text style={styles.resumeSubtitle}>
                {savedActiveWorkout.exercises.length} exercise{savedActiveWorkout.exercises.length !== 1 ? 's' : ''} — Tap to resume
              </Text>
            </View>
          </Pressable>
        )}

        {/* Period Selector */}
        <View style={styles.periodSelector}>
          {(['week', 'month', 'all'] as const).map((p) => (
            <Pressable
              key={p}
              style={[styles.periodPill, period === p && styles.periodPillActive]}
              onPress={() => setPeriod(p)}
            >
              <Text style={[styles.periodText, period === p && styles.periodTextActive]}>
                {p === 'week' ? 'Week' : p === 'month' ? 'Month' : 'All'}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Muscle Map - Always visible */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{period === 'week' ? 'Recovery Status' : 'Muscle Activity'}</Text>
          </View>
          <View style={styles.heatMapCard}>
            <AnatomyMuscleMap
              muscleIntensity={
                period === 'week' ? recoveryIntensity :
                period === 'all' ? frequencyIntensity :
                muscleIntensity
              }
              width={280}
              height={460}
              useRecoveryColors={period === 'week'}
              onMuscleTap={period === 'week' ? handleMuscleTap : undefined}
            />
          </View>
        </View>
        <View style={styles.legendRow}>
          <View style={styles.legendDots}>
            {legendConfig[period].dots.map((color, i) => (
              <View key={i} style={[styles.legendDot, { backgroundColor: color }]} />
            ))}
          </View>
          <View style={styles.legendText}>
            <Text style={styles.legendLabel}>{legendConfig[period].label}</Text>
            <Text style={styles.legendSub}>{legendConfig[period].sub}</Text>
          </View>
        </View>

        {/* XP Progress Bar - Always visible under muscle map */}
        <XPProgressBar showDetails={!isNewUser} />

        {isNewUser ? (
          <View style={styles.welcome}>
            <Text style={styles.welcomeTitle}>Start Your Journey</Text>
            <Text style={styles.welcomeText}>
              Log your first workout to light up the muscle map and earn XP!
            </Text>
            <Pressable style={styles.startButton} onPress={() => router.push('/(tabs)/workouts')}>
              <Text style={styles.startButtonText}>Start Your First Workout</Text>
            </Pressable>
          </View>
        ) : (
          <>
            {/* Weekly Summary */}
            <WeeklySummary />

            {/* Stats Cards */}
            <View style={styles.statsGrid}>
              <View style={styles.statsRow}>
                <View style={styles.statCard}>
                  <View style={styles.statHeader}>
                    <Text style={styles.statLabel}>Volume</Text>
                    {period === 'week' && volumeChangePercent !== null && (
                      <View style={[styles.changeBadge, volumeChangePercent > 0 ? styles.changeUp : styles.changeDown]}>
                        {volumeChangePercent > 0
                          ? <TrendingUp size={10} color={colors.success} />
                          : <TrendingDown size={10} color={colors.danger} />}
                        <Text style={[styles.changeText, volumeChangePercent > 0 ? styles.changeTextUp : styles.changeTextDown]}>
                          {Math.abs(volumeChangePercent)}%
                        </Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.statValue}>{formatVolume(volumeLoad)}</Text>
                  <Text style={styles.statUnit}>{weightUnit}</Text>
                </View>

                <View style={styles.statCard}>
                  <View style={styles.statHeader}>
                    <Text style={styles.statLabel}>Sessions</Text>
                    {period === 'week' && workoutChange !== 0 && (
                      <View style={[styles.changeBadge, workoutChange > 0 ? styles.changeUp : styles.changeDown]}>
                        {workoutChange > 0
                          ? <TrendingUp size={10} color={colors.success} />
                          : <TrendingDown size={10} color={colors.danger} />}
                        <Text style={[styles.changeText, workoutChange > 0 ? styles.changeTextUp : styles.changeTextDown]}>
                          {workoutChange > 0 ? '+' : ''}{workoutChange}
                        </Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.statValue}>{workoutCount}</Text>
                  <Text style={styles.statUnit}>{getPeriodLabel().toLowerCase()}</Text>
                </View>

                <View style={styles.statCard}>
                  <View style={styles.statHeader}>
                    <Text style={styles.statLabel}>Streak</Text>
                    <Flame size={14} color={colors.warning} />
                  </View>
                  <Text style={styles.statValue}>{consecutiveWeeks}</Text>
                  <Text style={styles.statUnit}>weeks</Text>
                </View>
              </View>

              <DynamicAccentCard
                activeWorkout={savedActiveWorkout}
                lastSession={lastSession}
                lastSessionVolume={lastSessionVolume}
                recentPR={recentPR}
                periodSets={periodSets}
                periodLabel={getPeriodLabel()}
                weightUnit={weightUnit}
              />
            </View>

            {/* Muscle Breakdown */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Volume by Muscle</Text>
              <MuscleBreakdown />
            </View>

            {/* Training Insights */}
            <TrainingInsights period={period} />
          </>
        )}
      </ScrollView>

      <MuscleInfoSheet
        visible={selectedMuscleInfo !== null}
        muscleInfo={selectedMuscleInfo}
        onClose={() => setSelectedMuscleInfo(null)}
      />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    color: colors.text.primary,
    fontSize: fontSize.xxl,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    marginTop: 2,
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
    borderWidth: 1,
    borderColor: colors.border,
  },
  periodPillActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  periodText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  periodTextActive: {
    color: colors.bg.primary,
  },
  welcome: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.lg,
    gap: spacing.md,
    alignItems: 'center',
  },
  welcomeTitle: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
    textAlign: 'center',
  },
  welcomeText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    lineHeight: 20,
    textAlign: 'center',
  },
  startButton: {
    backgroundColor: colors.accent,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    marginTop: spacing.sm,
  },
  startButtonText: {
    color: colors.bg.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  statsGrid: {
    gap: spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  accentCard: {
    backgroundColor: colors.accent + '15',
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.accent + '35',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  accentCardLabel: {
    color: colors.accent,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  accentCardValue: {
    color: colors.text.primary,
    fontSize: fontSize.xl,
    fontWeight: '800',
  },
  accentCardSub: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    marginTop: 2,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  statLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '500',
    textTransform: 'uppercase',
  },
  statValue: {
    color: colors.text.primary,
    fontSize: fontSize.xxl,
    fontWeight: '700',
  },
  statUnit: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    marginTop: 2,
  },
  changeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  changeUp: {
    backgroundColor: colors.success + '20',
  },
  changeDown: {
    backgroundColor: colors.danger + '20',
  },
  changeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  changeTextUp: {
    color: colors.success,
  },
  changeTextDown: {
    color: colors.danger,
  },
  section: {
    gap: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
  },
  sectionSubtitle: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
  heatMapCard: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  resumeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.warning + '15',
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.warning + '40',
    gap: spacing.md,
  },
  resumeIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.warning,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 2,
  },
  resumeTextContainer: {
    flex: 1,
  },
  resumeTitle: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  resumeSubtitle: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    marginTop: 2,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  legendDots: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: colors.border,
  },
  legendText: {
    flex: 1,
  },
  legendLabel: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  legendSub: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    marginTop: 1,
  },
})
