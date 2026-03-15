import { View, Text, StyleSheet } from 'react-native'
import { useAppSelector } from '@/store'
import { selectSessionsWithSets } from '@/store/selectors'
import { calculateXP, getRankFromXP, getXPProgress, getNextRank } from '@/features/workouts/utils/xpSystem'
import { RankBadge } from './RankBadge'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import Animated, { FadeIn, useAnimatedStyle, withSpring } from 'react-native-reanimated'

type Props = {
  showDetails?: boolean
}

export function XPProgressBar({ showDetails = false }: Props) {
  const sessions = useAppSelector(selectSessionsWithSets)
  const xpBreakdown = calculateXP(sessions)
  const currentRank = getRankFromXP(xpBreakdown.total)
  const progress = getXPProgress(xpBreakdown.total)
  const nextRank = getNextRank(currentRank.rank)

  const progressStyle = useAnimatedStyle(() => ({
    width: withSpring(`${progress.percentage}%`, {
      damping: 15,
      stiffness: 100,
    }),
  }))

  return (
    <Animated.View entering={FadeIn.duration(300)} style={styles.container}>
      {/* Rank and XP Display */}
      <View style={styles.header}>
        <RankBadge rank={currentRank.rank} size="md" />
        <Text style={styles.xpText}>
          {xpBreakdown.total.toLocaleString()} XP
        </Text>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <Animated.View
            style={[
              styles.progressFill,
              { backgroundColor: currentRank.color },
              progressStyle,
            ]}
          />
        </View>
        {nextRank && (
          <View style={styles.progressLabels}>
            <Text style={styles.progressLabel}>{currentRank.name}</Text>
            <Text style={styles.progressLabel}>
              {progress.current.toLocaleString()} / {progress.required.toLocaleString()}
            </Text>
            <Text style={styles.progressLabel}>{nextRank.name}</Text>
          </View>
        )}
        {!nextRank && (
          <Text style={[styles.maxRankText, { color: currentRank.color }]}>
            Max Rank Achieved!
          </Text>
        )}
      </View>

      {/* XP Breakdown (optional) */}
      {showDetails && (
        <View style={styles.breakdown}>
          <View style={styles.breakdownItem}>
            <Text style={styles.breakdownLabel}>Workouts</Text>
            <Text style={styles.breakdownValue}>+{xpBreakdown.workouts}</Text>
          </View>
          <View style={styles.breakdownItem}>
            <Text style={styles.breakdownLabel}>Sets</Text>
            <Text style={styles.breakdownValue}>+{xpBreakdown.sets}</Text>
          </View>
          <View style={styles.breakdownItem}>
            <Text style={styles.breakdownLabel}>Weekly Bonus</Text>
            <Text style={[styles.breakdownValue, { color: colors.warning }]}>
              +{xpBreakdown.weeklyBonus}
            </Text>
          </View>
        </View>
      )}
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  xpText: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  progressContainer: {
    gap: spacing.xs,
  },
  progressTrack: {
    height: 8,
    backgroundColor: colors.bg.tertiary,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xxs,
  },
  maxRankText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  breakdown: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  breakdownItem: {
    alignItems: 'center',
  },
  breakdownLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xxs,
  },
  breakdownValue: {
    color: colors.success,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
})
