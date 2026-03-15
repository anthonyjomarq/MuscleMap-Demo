import { Achievement, UnlockedAchievement } from '../types/achievement'
import { ACHIEVEMENTS } from '../data/achievements'

export type AchievementStats = {
  totalSessions: number
  totalSets: number
  consecutiveWeeks: number
  balanceScore: number
  weeklySets: number
}

export function checkNewAchievements(
  stats: AchievementStats,
  unlockedAchievements: UnlockedAchievement[]
): Achievement[] {
  const unlockedIds = new Set(unlockedAchievements.map((a) => a.achievementId))
  const newlyUnlocked: Achievement[] = []

  for (const achievement of ACHIEVEMENTS) {
    if (unlockedIds.has(achievement.id)) continue

    const isUnlocked = checkRequirement(achievement, stats)
    if (isUnlocked) {
      newlyUnlocked.push(achievement)
    }
  }

  return newlyUnlocked
}

function checkRequirement(achievement: Achievement, stats: AchievementStats): boolean {
  const { type, value } = achievement.requirement

  switch (type) {
    case 'total_sessions':
      return stats.totalSessions >= value
    case 'total_sets':
      return stats.totalSets >= value
    case 'streak_weeks':
      return stats.consecutiveWeeks >= value
    case 'balance_score':
      return stats.balanceScore >= value
    case 'weekly_sets':
      return stats.weeklySets >= value
    default:
      return false
  }
}

export function getProgress(achievement: Achievement, stats: AchievementStats): number {
  const { type, value } = achievement.requirement

  let current = 0
  switch (type) {
    case 'total_sessions':
      current = stats.totalSessions
      break
    case 'total_sets':
      current = stats.totalSets
      break
    case 'streak_weeks':
      current = stats.consecutiveWeeks
      break
    case 'balance_score':
      current = stats.balanceScore
      break
    case 'weekly_sets':
      current = stats.weeklySets
      break
  }

  return Math.min(100, (current / value) * 100)
}
