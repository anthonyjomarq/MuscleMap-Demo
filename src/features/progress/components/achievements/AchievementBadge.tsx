import { memo } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import {
  Target,
  Sunrise,
  Dumbbell,
  Trophy,
  Crown,
  BarChart3,
  TrendingUp,
  Zap,
  Flame,
  Scale,
  Award,
  Star,
  Lock,
  LucideIcon,
} from 'lucide-react-native'
import { Achievement, AchievementTier } from '@/types/achievement'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

// Map icon names to Lucide components
const ICON_MAP: Record<string, LucideIcon> = {
  Target,
  Sunrise,
  Dumbbell,
  Trophy,
  Crown,
  BarChart3,
  TrendingUp,
  Zap,
  Flame,
  Scale,
  Award,
  Star,
}

type Props = {
  achievement: Achievement
  unlocked: boolean
  progress?: number
}

export const AchievementBadge = memo(function AchievementBadge({ achievement, unlocked, progress = 0 }: Props) {
  const getTierColor = (tier: AchievementTier) => {
    switch (tier) {
      case 'bronze':
        return colors.rank.bronze
      case 'silver':
        return colors.rank.silver
      case 'gold':
        return colors.rank.gold
      case 'platinum':
        return colors.rank.platinum
    }
  }

  const tierColor = getTierColor(achievement.tier)
  const IconComponent = ICON_MAP[achievement.icon] || Target

  return (
    <View style={[styles.container, !unlocked && styles.containerLocked]}>
      <View style={[styles.iconContainer, { backgroundColor: unlocked ? tierColor : colors.bg.tertiary }]}>
        {unlocked ? (
          <IconComponent size={28} color={colors.text.primary} />
        ) : (
          <Lock size={28} color={colors.text.muted} />
        )}
      </View>

      <View style={styles.content}>
        <Text style={[styles.name, !unlocked && styles.nameLocked]}>{achievement.name}</Text>
        <Text style={styles.description}>{achievement.description}</Text>

        {!unlocked && progress > 0 && (
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
            <Text style={styles.progressText}>{Math.round(progress)}%</Text>
          </View>
        )}
      </View>

      {unlocked && (
        <View style={[styles.tierBadge, { backgroundColor: tierColor }]}>
          <Text style={styles.tierText}>{achievement.tier.toUpperCase()}</Text>
        </View>
      )}
    </View>
  )
})

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  containerLocked: {
    opacity: 0.6,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  name: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
    marginBottom: 2,
  },
  nameLocked: {
    color: colors.text.muted,
  },
  description: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: colors.bg.tertiary,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.accent,
    borderRadius: 3,
  },
  progressText: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    width: 40,
    textAlign: 'right',
  },
  tierBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 4,
  },
  tierText: {
    color: colors.text.primary,
    fontSize: fontSize.xxs,
    fontWeight: '700',
  },
})
