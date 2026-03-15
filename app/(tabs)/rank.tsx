import { View, Text, ScrollView, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Sword, Swords, Shield, Trophy, Zap, Crown, Star, Flame, Lock, Check, Dumbbell, Target, TrendingUp } from 'lucide-react-native'
import { useAppSelector } from '@/store'
import { selectSessionsWithSets } from '@/store/selectors'
import { XPProgressBar } from '@/features/progress/components/XPProgressBar'
import { RANKS, calculateXP, getRankFromXP } from '@/features/workouts/utils/xpSystem'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import { Rank, RankInfo } from '@/types'
import Animated, { FadeInUp } from 'react-native-reanimated'

const RANK_ICONS: Record<Rank, typeof Sword> = {
  novice: Sword,
  warrior: Swords,
  gladiator: Shield,
  champion: Trophy,
  titan: Zap,
  conqueror: Crown,
  legend: Star,
  immortal: Flame,
}

const RANK_DESCRIPTIONS: Record<Rank, string> = {
  novice: 'Every legend starts somewhere. Begin your journey.',
  warrior: 'You\'ve proven your commitment. Keep pushing.',
  gladiator: 'A true competitor emerges. You\'re making progress.',
  champion: 'Victory is becoming a habit. Outstanding work.',
  titan: 'Your strength is legendary. Few reach this level.',
  conqueror: 'Empires tremble before you. Elite status achieved.',
  legend: 'Your name will echo through eternity.',
  immortal: 'You have transcended mortality. Maximum rank achieved.',
}

export default function RankScreen() {
  const sessions = useAppSelector(selectSessionsWithSets)
  const xpBreakdown = calculateXP(sessions)
  const currentRankInfo = getRankFromXP(xpBreakdown.total)

  const isRankUnlocked = (rank: RankInfo) => xpBreakdown.total >= rank.minXP
  const isCurrentRank = (rank: RankInfo) => rank.rank === currentRankInfo.rank

  const formatXP = (xp: number) => {
    if (xp === Infinity) return '∞'
    if (xp >= 1000) return `${(xp / 1000).toFixed(1)}K`
    return xp.toString()
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.header}>Rank Progression</Text>
        <Text style={styles.subtitle}>Warrior Ascension Path</Text>

        {/* Current Progress */}
        <XPProgressBar showDetails />

        {/* XP Breakdown */}
        <View style={styles.breakdownCard}>
          <Text style={styles.breakdownTitle}>XP Sources</Text>
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>Workouts ({sessions.length})</Text>
            <Text style={styles.breakdownValue}>+{xpBreakdown.workouts} XP</Text>
          </View>
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>Sets completed</Text>
            <Text style={styles.breakdownValue}>+{xpBreakdown.sets} XP</Text>
          </View>
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>Weekly bonus</Text>
            <Text style={styles.breakdownValue}>+{xpBreakdown.weeklyBonus} XP</Text>
          </View>
          <View style={styles.breakdownDivider} />
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownTotalLabel}>Total XP</Text>
            <Text style={styles.breakdownTotalValue}>{xpBreakdown.total}</Text>
          </View>
        </View>

        {/* Rank List */}
        <View style={styles.rankSection}>
          <Text style={styles.sectionTitle}>All Ranks</Text>
          {RANKS.map((rank, index) => {
            const Icon = RANK_ICONS[rank.rank]
            const unlocked = isRankUnlocked(rank)
            const current = isCurrentRank(rank)

            return (
              <Animated.View
                key={rank.rank}
                entering={FadeInUp.duration(300).delay(index * 50)}
              >
                <View
                  style={[
                    styles.rankCard,
                    current && styles.rankCardCurrent,
                    !unlocked && styles.rankCardLocked,
                  ]}
                >
                  <View style={styles.rankIconContainer}>
                    <View
                      style={[
                        styles.rankIconBg,
                        { backgroundColor: unlocked ? rank.color + '30' : colors.bg.tertiary },
                      ]}
                    >
                      {unlocked ? (
                        <Icon size={24} color={rank.color} />
                      ) : (
                        <Lock size={24} color={colors.text.muted} />
                      )}
                    </View>
                    {current && (
                      <View style={styles.currentBadge}>
                        <Text style={styles.currentBadgeText}>YOU</Text>
                      </View>
                    )}
                  </View>

                  <View style={styles.rankInfo}>
                    <View style={styles.rankNameRow}>
                      <Text
                        style={[
                          styles.rankName,
                          !unlocked && styles.rankNameLocked,
                          { color: unlocked ? rank.color : colors.text.muted },
                        ]}
                      >
                        {rank.name}
                      </Text>
                      {unlocked && !current && (
                        <Check size={16} color={colors.success} />
                      )}
                    </View>
                    <Text style={[styles.rankDescription, !unlocked && styles.textLocked]}>
                      {RANK_DESCRIPTIONS[rank.rank]}
                    </Text>
                    <Text style={[styles.rankXP, !unlocked && styles.textLocked]}>
                      {rank.maxXP === Infinity
                        ? `${formatXP(rank.minXP)}+ XP`
                        : `${formatXP(rank.minXP)} - ${formatXP(rank.maxXP)} XP`}
                    </Text>
                  </View>
                </View>
              </Animated.View>
            )
          })}
        </View>

        {/* How to earn XP */}
        <View style={styles.tipsSection}>
          <Text style={styles.sectionTitle}>How to Earn XP</Text>
          <View style={styles.tipCard}>
            <View style={styles.tipRow}>
              <View style={[styles.tipIcon, { backgroundColor: colors.success + '20' }]}>
                <Dumbbell size={20} color={colors.success} />
              </View>
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Complete Workouts</Text>
                <Text style={styles.tipValue}>+25 XP each</Text>
              </View>
            </View>
            <View style={styles.tipRow}>
              <View style={[styles.tipIcon, { backgroundColor: colors.accent + '20' }]}>
                <Target size={20} color={colors.accent} />
              </View>
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Log Sets</Text>
                <Text style={styles.tipValue}>+5 XP per set</Text>
              </View>
            </View>
            <View style={styles.tipRow}>
              <View style={[styles.tipIcon, { backgroundColor: colors.warning + '20' }]}>
                <TrendingUp size={20} color={colors.warning} />
              </View>
              <View style={styles.tipContent}>
                <Text style={styles.tipTitle}>Weekly Consistency</Text>
                <Text style={styles.tipValue}>Bronze +20, Silver +40, Gold +60</Text>
              </View>
            </View>
          </View>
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
  subtitle: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    marginTop: -spacing.md,
  },
  breakdownCard: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  breakdownTitle: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  breakdownLabel: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
  breakdownValue: {
    color: colors.success,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  breakdownDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.xs,
  },
  breakdownTotalLabel: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  breakdownTotalValue: {
    color: colors.accent,
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  rankSection: {
    gap: spacing.sm,
  },
  sectionTitle: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  rankCard: {
    flexDirection: 'row',
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  rankCardCurrent: {
    borderColor: colors.accent,
    borderWidth: 2,
  },
  rankCardLocked: {
    opacity: 0.6,
  },
  rankIconContainer: {
    position: 'relative',
  },
  rankIconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: colors.accent,
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  currentBadgeText: {
    color: colors.bg.primary,
    fontSize: 8,
    fontWeight: '700',
  },
  rankInfo: {
    flex: 1,
    gap: 4,
  },
  rankNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  rankName: {
    fontSize: fontSize.md,
    fontWeight: '700',
  },
  rankNameLocked: {
    color: colors.text.muted,
  },
  rankDescription: {
    color: colors.text.secondary,
    fontSize: fontSize.sm,
    lineHeight: 18,
  },
  rankXP: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    marginTop: 2,
  },
  textLocked: {
    color: colors.text.muted,
  },
  tipsSection: {
    gap: spacing.sm,
  },
  tipCard: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  tipIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  tipValue: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    marginTop: 2,
  },
})
