import { View, Text, StyleSheet } from 'react-native'
import { Flame, Trophy } from 'lucide-react-native'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import { WeekTier } from '../utils/streakCalculations'
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated'

type Props = {
  consecutiveWeeks: number
  bestConsecutiveWeeks: number
  currentWeekWorkouts: number
  weeklyTarget: number
  currentTier: WeekTier
}

const TIER_COLORS: Record<WeekTier, string> = {
  none: colors.text.muted,
  bronze: colors.rank.bronze,
  silver: colors.rank.silver,
  gold: colors.rank.gold,
}

const TIER_LABELS: Record<WeekTier, string> = {
  none: '',
  bronze: 'Bronze',
  silver: 'Silver',
  gold: 'Gold',
}

export function StreakCounter({
  consecutiveWeeks,
  bestConsecutiveWeeks,
  currentWeekWorkouts,
  weeklyTarget,
  currentTier,
}: Props) {
  const tierColor = TIER_COLORS[currentTier]
  const isActive = consecutiveWeeks > 0

  return (
    <View style={styles.container}>
      <Animated.View entering={ZoomIn.duration(400)} style={styles.mainSection}>
        <Flame
          size={32}
          color={isActive ? colors.accent : colors.text.muted}
          fill={isActive ? colors.accent : 'transparent'}
        />
        <Text style={styles.streakNumber}>{consecutiveWeeks}</Text>
        <Text style={styles.label}>Week Streak</Text>
      </Animated.View>

      <Animated.View entering={FadeIn.duration(400).delay(100)} style={styles.detailSection}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>This week</Text>
          <Text style={[styles.detailValue, currentWeekWorkouts >= weeklyTarget && { color: colors.success }]}>
            {currentWeekWorkouts}/{weeklyTarget}
          </Text>
        </View>
        {currentTier !== 'none' && (
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Tier</Text>
            <Text style={[styles.tierBadge, { color: tierColor }]}>
              {TIER_LABELS[currentTier]}
            </Text>
          </View>
        )}
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Best</Text>
          <Text style={styles.detailValue}>{bestConsecutiveWeeks}w</Text>
        </View>
      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    padding: spacing.md,
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
  },
  mainSection: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  streakNumber: {
    color: colors.accent,
    fontSize: 32,
    fontWeight: '700',
  },
  label: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  detailSection: {
    flex: 1,
    gap: spacing.sm,
    paddingLeft: spacing.md,
    borderLeftWidth: 1,
    borderLeftColor: colors.border,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  detailValue: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: '700',
  },
  tierBadge: {
    fontSize: fontSize.sm,
    fontWeight: '700',
  },
})
