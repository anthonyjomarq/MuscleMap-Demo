import { checkNewAchievements, getProgress } from '../achievementChecker'
import { Achievement } from '@/types/achievement'

const streakAchievement: Achievement = {
  id: 'streak-starter',
  name: 'On a Roll',
  description: 'Maintain a 2-week consistency streak',
  tier: 'bronze',
  category: 'streak',
  icon: 'Flame',
  requirement: { type: 'streak_weeks', value: 2 },
}

describe('achievementChecker', () => {
  describe('streak_weeks requirement', () => {
    it('unlocks when consecutiveWeeks >= value', () => {
      const stats = {
        totalSessions: 10,
        totalSets: 50,
        consecutiveWeeks: 4,
        balanceScore: 50,
        weeklySets: 10,
      }

      const result = checkNewAchievements(stats, [])
      const streakUnlocked = result.find((a) => a.id === 'streak-starter')
      expect(streakUnlocked).toBeDefined()
    })

    it('does not unlock when consecutiveWeeks < value', () => {
      const stats = {
        totalSessions: 10,
        totalSets: 50,
        consecutiveWeeks: 1,
        balanceScore: 50,
        weeklySets: 10,
      }

      const result = checkNewAchievements(stats, [])
      const streakUnlocked = result.find((a) => a.id === 'streak-starter')
      expect(streakUnlocked).toBeUndefined()
    })

    it('reports correct progress for streak_weeks', () => {
      const stats = {
        totalSessions: 0,
        totalSets: 0,
        consecutiveWeeks: 1,
        balanceScore: 0,
        weeklySets: 0,
      }

      const progress = getProgress(streakAchievement, stats)
      expect(progress).toBe(50) // 1/2 = 50%
    })
  })
})
