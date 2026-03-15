import { useMemo } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { TrendingUp, Target, AlertTriangle, Award } from 'lucide-react-native'
import { useAppSelector } from '@/store'
import { selectSessionsWithSets } from '@/store/selectors'
import { EXERCISES } from '@/data/exercises'
import { filterSessionsByPeriod, getMuscleGroupDistribution, getWeakPoints } from '../utils/analyticsCalculations'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

type Period = 'week' | 'month' | 'all'

type Props = {
  period: Period
}

// Human-readable muscle names
const MUSCLE_DISPLAY_NAMES: Record<string, string> = {
  chest: 'Chest',
  chestUpper: 'Upper Chest',
  chestMid: 'Mid Chest',
  chestLower: 'Lower Chest',
  frontDelts: 'Front Delts',
  sideDelts: 'Side Delts',
  rearDelts: 'Rear Delts',
  shoulders: 'Shoulders',
  biceps: 'Biceps',
  triceps: 'Triceps',
  forearms: 'Forearms',
  traps: 'Traps',
  lats: 'Lats',
  rhomboids: 'Rhomboids',
  lowerBack: 'Lower Back',
  abs: 'Abs',
  obliques: 'Obliques',
  serratus: 'Serratus',
  quads: 'Quads',
  hamstrings: 'Hamstrings',
  glutes: 'Glutes',
  calves: 'Calves',
  tibialis: 'Tibialis',
  hipFlexors: 'Hip Flexors',
}

export function TrainingInsights({ period }: Props) {
  const sessions = useAppSelector(selectSessionsWithSets)

  const exerciseMap = useMemo(() => new Map(EXERCISES.map((e) => [e.id, e])), [])

  const insights = useMemo(() => {
    const filteredSessions = filterSessionsByPeriod(sessions, period)

    if (filteredSessions.length === 0) {
      return null
    }

    // Count exercises used
    const exerciseCount: Record<string, number> = {}
    // Count sets per muscle
    const muscleSetCount: Record<string, number> = {}

    for (const session of filteredSessions) {
      for (const set of session.sets) {
        // Count exercise usage
        exerciseCount[set.exerciseId] = (exerciseCount[set.exerciseId] || 0) + 1

        // Count muscle sets
        const exercise = exerciseMap.get(set.exerciseId)
        if (exercise) {
          for (const muscle of exercise.primaryMuscles) {
            muscleSetCount[muscle] = (muscleSetCount[muscle] || 0) + 1
          }
          for (const muscle of exercise.secondaryMuscles) {
            muscleSetCount[muscle] = (muscleSetCount[muscle] || 0) + 0.4
          }
        }
      }
    }

    // Top 3 muscles
    const topMuscles = Object.entries(muscleSetCount)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([muscle, sets]) => ({
        muscle,
        displayName: MUSCLE_DISPLAY_NAMES[muscle] || muscle,
        sets: Math.round(sets),
      }))

    // Top 3 exercises - filter out invalid/program-generated IDs
    const topExercises = Object.entries(exerciseCount)
      .filter(([exerciseId]) => exerciseMap.has(exerciseId))
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([exerciseId, count]) => ({
        exerciseId,
        name: exerciseMap.get(exerciseId)?.name || exerciseId,
        count,
      }))

    // Muscle balance (push/pull/legs)
    const distribution = getMuscleGroupDistribution(filteredSessions, EXERCISES)
    const pushPct = distribution.find((d) => d.group === 'push')?.percentage || 0
    const pullPct = distribution.find((d) => d.group === 'pull')?.percentage || 0
    const legsPct = distribution.find((d) => d.group === 'legs')?.percentage || 0

    const weakPoints = getWeakPoints(muscleSetCount, period)
      .map((group) => MUSCLE_DISPLAY_NAMES[group] || group.charAt(0).toUpperCase() + group.slice(1))

    // Balance analysis
    let balanceStatus: 'balanced' | 'push-heavy' | 'pull-heavy' | 'skip-legs' = 'balanced'
    if (legsPct < 20 && pushPct + pullPct > 60) {
      balanceStatus = 'skip-legs'
    } else if (pushPct > pullPct + 15) {
      balanceStatus = 'push-heavy'
    } else if (pullPct > pushPct + 15) {
      balanceStatus = 'pull-heavy'
    }

    return {
      topMuscles,
      topExercises,
      weakPoints,
      balanceStatus,
      distribution,
    }
  }, [sessions, period, exerciseMap])

  if (!insights) {
    return null
  }

  const getBalanceMessage = () => {
    switch (insights.balanceStatus) {
      case 'balanced':
        return { text: 'Well-balanced training', color: colors.success }
      case 'push-heavy':
        return { text: 'Consider more pulling exercises', color: colors.warning }
      case 'pull-heavy':
        return { text: 'Consider more pushing exercises', color: colors.warning }
      case 'skip-legs':
        return { text: 'Add more leg training', color: colors.warning }
    }
  }

  const balanceInfo = getBalanceMessage()

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Training Insights</Text>

      {/* Top Muscles */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Award size={18} color={colors.accent} />
          <Text style={styles.cardTitle}>Top Muscles</Text>
        </View>
        <View style={styles.listContainer}>
          {insights.topMuscles.map((item, index) => (
            <View key={item.muscle} style={styles.listItem}>
              <Text style={styles.listRank}>{index + 1}</Text>
              <Text style={styles.listName}>{item.displayName}</Text>
              <Text style={styles.listValue}>{item.sets} sets</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Top Exercises */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <TrendingUp size={18} color={colors.accent} />
          <Text style={styles.cardTitle}>Most Used Exercises</Text>
        </View>
        <View style={styles.listContainer}>
          {insights.topExercises.map((item, index) => (
            <View key={item.exerciseId} style={styles.listItem}>
              <Text style={styles.listRank}>{index + 1}</Text>
              <Text style={styles.listName} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.listValue}>{item.count}x</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Balance Analysis */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Target size={18} color={colors.accent} />
          <Text style={styles.cardTitle}>Training Balance</Text>
        </View>
        <View style={styles.balanceContainer}>
          {insights.distribution.map((item) => (
            <View key={item.group} style={styles.balanceItem}>
              <View style={[styles.balanceBar, { backgroundColor: item.color + '30' }]}>
                <View
                  style={[
                    styles.balanceFill,
                    { width: `${item.percentage}%`, backgroundColor: item.color },
                  ]}
                />
              </View>
              <Text style={styles.balanceLabel}>
                {item.group.charAt(0).toUpperCase() + item.group.slice(1)}
              </Text>
              <Text style={styles.balanceValue}>{item.percentage}%</Text>
            </View>
          ))}
        </View>
        <View style={[styles.balanceStatus, { backgroundColor: balanceInfo.color + '20' }]}>
          <Text style={[styles.balanceStatusText, { color: balanceInfo.color }]}>
            {balanceInfo.text}
          </Text>
        </View>
      </View>

      {/* Weak Points */}
      {insights.weakPoints.length > 0 && (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <AlertTriangle size={18} color={colors.warning} />
            <Text style={styles.cardTitle}>Areas to Focus</Text>
          </View>
          <View style={styles.weakPointsContainer}>
            {insights.weakPoints.map((muscle) => (
              <View key={muscle} style={styles.weakPointBadge}>
                <Text style={styles.weakPointText}>{muscle}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.weakPointHint}>
            {period === 'month' ? 'Fewer than 8 sets this month' : 'Fewer than 2 sets this week'}
          </Text>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  title: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
  },
  card: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  cardTitle: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  listContainer: {
    gap: spacing.xs,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  listRank: {
    color: colors.accent,
    fontSize: fontSize.sm,
    fontWeight: '700',
    width: 20,
  },
  listName: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    flex: 1,
  },
  listValue: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
  balanceContainer: {
    gap: spacing.sm,
  },
  balanceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  balanceBar: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  balanceFill: {
    height: '100%',
    borderRadius: 4,
  },
  balanceLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    width: 40,
  },
  balanceValue: {
    color: colors.text.primary,
    fontSize: fontSize.xs,
    fontWeight: '600',
    width: 32,
    textAlign: 'right',
  },
  balanceStatus: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    alignSelf: 'flex-start',
  },
  balanceStatusText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  weakPointsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  weakPointBadge: {
    backgroundColor: colors.warning + '20',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
  },
  weakPointText: {
    color: colors.warning,
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  weakPointHint: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    marginTop: spacing.xs,
  },
})
