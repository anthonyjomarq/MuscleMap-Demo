import { useMemo } from 'react'
import { useAppSelector } from '@/store'
import { selectSessionsWithSets } from '@/store/selectors'
import { EXERCISES } from '@/data/exercises'
import {
  calculateMuscleVolumes,
  calculateBalanceScore,
  calculateRank,
  getWeeklySessionCount,
  getWeeklySets,
} from '@/features/workouts/utils/calculations'
import { getWeeklyStreakInfo, WeekTier } from '@/features/workouts/utils/streakCalculations'
import { MuscleVolume, Rank } from '@/types'

type Stats = {
  muscleVolumes: MuscleVolume[]
  weeklySessionCount: number
  weeklySets: number
  balanceScore: number
  currentRank: Rank
  totalSessions: number
  totalSets: number
  currentWeekWorkouts: number
  weeklyTarget: number
  currentTier: WeekTier
  consecutiveWeeks: number
  bestConsecutiveWeeks: number
}

export function useStats(): Stats {
  const sessions = useAppSelector(selectSessionsWithSets)

  return useMemo(() => {
    const muscleVolumes = calculateMuscleVolumes(sessions, EXERCISES)
    const weeklySessionCount = getWeeklySessionCount(sessions)
    const weeklySets = getWeeklySets(sessions)
    const balanceScore = calculateBalanceScore(muscleVolumes)

    const totalSessions = sessions.length
    const totalSets = sessions.reduce((sum, s) => sum + s.sets.length, 0)

    const currentRank = calculateRank(totalSessions, balanceScore)
    const streakInfo = getWeeklyStreakInfo(sessions)

    return {
      muscleVolumes,
      weeklySessionCount,
      weeklySets,
      balanceScore,
      currentRank,
      totalSessions,
      totalSets,
      currentWeekWorkouts: streakInfo.currentWeekWorkouts,
      weeklyTarget: streakInfo.weeklyTarget,
      currentTier: streakInfo.currentTier,
      consecutiveWeeks: streakInfo.consecutiveWeeks,
      bestConsecutiveWeeks: streakInfo.bestConsecutiveWeeks,
    }
  }, [sessions])
}
