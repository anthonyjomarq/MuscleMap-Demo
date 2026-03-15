import { useEffect } from 'react'
import { useAppSelector, useAppDispatch } from '@/store'
import { useStats } from './useStats'
import { unlockAchievement } from '@/store/achievementSlice'
import { checkNewAchievements } from '../utils/achievementChecker'

export function useAchievementChecker() {
  const dispatch = useAppDispatch()
  const unlockedAchievements = useAppSelector((state) => state.achievements.unlocked)
  const stats = useStats()

  useEffect(() => {
    const newAchievements = checkNewAchievements(
      {
        totalSessions: stats.totalSessions,
        totalSets: stats.totalSets,
        consecutiveWeeks: stats.consecutiveWeeks,
        balanceScore: stats.balanceScore,
        weeklySets: stats.weeklySets,
      },
      unlockedAchievements
    )

    for (const achievement of newAchievements) {
      dispatch(unlockAchievement(achievement.id))
    }
  }, [
    stats.totalSessions,
    stats.totalSets,
    stats.consecutiveWeeks,
    stats.balanceScore,
    stats.weeklySets,
  ])
}
