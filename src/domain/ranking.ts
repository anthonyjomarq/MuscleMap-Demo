import { Rank, RankInfo, XPBreakdown, WorkoutSessionWithSets } from '../types'
import { getWeeklyStreakInfo } from './streak'

const XP_PER_WORKOUT = 25
const XP_PER_SET = 5

const TIER_BONUS = { none: 0, bronze: 20, silver: 40, gold: 60 } as const

export const RANKS: RankInfo[] = [
  { rank: 'novice', name: 'Novice', minXP: 0, maxXP: 500, color: '#6b7280' },
  { rank: 'warrior', name: 'Warrior', minXP: 500, maxXP: 1500, color: '#22c55e' },
  { rank: 'gladiator', name: 'Gladiator', minXP: 1500, maxXP: 3500, color: '#3b82f6' },
  { rank: 'champion', name: 'Champion', minXP: 3500, maxXP: 7000, color: '#a855f7' },
  { rank: 'titan', name: 'Titan', minXP: 7000, maxXP: 12000, color: '#f97316' },
  { rank: 'conqueror', name: 'Conqueror', minXP: 12000, maxXP: 20000, color: '#ec4899' },
  { rank: 'legend', name: 'Legend', minXP: 20000, maxXP: 35000, color: '#eab308' },
  { rank: 'immortal', name: 'Immortal', minXP: 35000, maxXP: Infinity, color: '#ef4444' },
]

export function getStreakMultiplier(consecutiveWeeks: number): number {
  const bonus = Math.min(consecutiveWeeks * 0.05, 0.25)
  return Math.round((1 + bonus) * 100) / 100
}

export function calculateXP(sessions: WorkoutSessionWithSets[]): XPBreakdown {
  const workoutXP = sessions.length * XP_PER_WORKOUT
  const totalSets = sessions.reduce((sum, s) => sum + s.sets.length, 0)
  const setsXP = totalSets * XP_PER_SET

  const streakInfo = getWeeklyStreakInfo(sessions)
  const weeklyBonus = TIER_BONUS[streakInfo.currentTier]
  const multiplier = getStreakMultiplier(streakInfo.consecutiveWeeks)

  const baseXP = workoutXP + setsXP + weeklyBonus
  const total = Math.round(baseXP * multiplier)

  return {
    workouts: workoutXP,
    sets: setsXP,
    weeklyBonus,
    streakMultiplier: multiplier,
    total,
  }
}

export function getRankFromXP(xp: number): RankInfo {
  for (let i = RANKS.length - 1; i >= 0; i--) {
    if (xp >= RANKS[i].minXP) {
      return RANKS[i]
    }
  }
  return RANKS[0]
}

export function getXPProgress(xp: number): { current: number; required: number; percentage: number } {
  const rank = getRankFromXP(xp)
  const nextRankIndex = RANKS.findIndex((r) => r.rank === rank.rank) + 1

  if (nextRankIndex >= RANKS.length) {
    return { current: xp - rank.minXP, required: 0, percentage: 100 }
  }

  const nextRank = RANKS[nextRankIndex]
  const xpInCurrentRank = xp - rank.minXP
  const xpRequiredForNext = nextRank.minXP - rank.minXP
  const percentage = Math.min(100, (xpInCurrentRank / xpRequiredForNext) * 100)

  return {
    current: xpInCurrentRank,
    required: xpRequiredForNext,
    percentage,
  }
}

export function getNextRank(currentRank: Rank): RankInfo | null {
  const currentIndex = RANKS.findIndex((r) => r.rank === currentRank)
  if (currentIndex === -1 || currentIndex >= RANKS.length - 1) {
    return null
  }
  return RANKS[currentIndex + 1]
}

export function calculateRank(sessionCount: number, _balance: number): Rank {
  const approxXP = sessionCount * 100 + sessionCount * 15 * 5

  if (approxXP >= 35000) return 'immortal'
  if (approxXP >= 20000) return 'legend'
  if (approxXP >= 12000) return 'conqueror'
  if (approxXP >= 7000) return 'titan'
  if (approxXP >= 3500) return 'champion'
  if (approxXP >= 1500) return 'gladiator'
  if (approxXP >= 500) return 'warrior'
  return 'novice'
}
