export type AchievementTier = 'bronze' | 'silver' | 'gold' | 'platinum'

export type AchievementCategory = 'volume' | 'streak' | 'balance' | 'milestone'

export type Achievement = {
  id: string
  name: string
  description: string
  tier: AchievementTier
  category: AchievementCategory
  icon: string
  requirement: {
    type: 'total_sets' | 'total_sessions' | 'streak_weeks' | 'balance_score' | 'weekly_sets'
    value: number
  }
}

export type UnlockedAchievement = {
  achievementId: string
  unlockedAt: string
}
