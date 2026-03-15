import { calculateXP, getRankFromXP, getXPProgress, getNextRank, getStreakMultiplier, RANKS } from '../xpSystem'
import { WorkoutSessionWithSets } from '@/types'

function getWeekDates(weekOffset: number): string[] {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const dayOfWeek = now.getDay()
  const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek
  const monday = new Date(now)
  monday.setDate(now.getDate() + diff + weekOffset * 7)

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  })
}

const createSession = (date: string, numSets: number = 3): WorkoutSessionWithSets => ({
  id: `session-${date}`,
  date,
  sets: Array.from({ length: numSets }, (_, i) => ({
    id: `set-${date}-${i}`,
    sessionId: `session-${date}`,
    exerciseId: 'bench-press',
    weight: 100,
    reps: 10,
    createdAt: '',
    updatedAt: '',
  })),
  duration: 60,
  createdAt: '',
  updatedAt: '',
})

describe('getStreakMultiplier', () => {
  it('returns 1.0 for 0 consecutive weeks', () => {
    expect(getStreakMultiplier(0)).toBe(1.0)
  })

  it('returns 1.05 for 1 consecutive week', () => {
    expect(getStreakMultiplier(1)).toBe(1.05)
  })

  it('returns 1.10 for 2 consecutive weeks', () => {
    expect(getStreakMultiplier(2)).toBe(1.10)
  })

  it('caps at 1.25 for 5+ consecutive weeks', () => {
    expect(getStreakMultiplier(5)).toBe(1.25)
    expect(getStreakMultiplier(10)).toBe(1.25)
    expect(getStreakMultiplier(100)).toBe(1.25)
  })
})

describe('calculateXP', () => {
  it('returns zero for no sessions', () => {
    const xp = calculateXP([])
    expect(xp.workouts).toBe(0)
    expect(xp.sets).toBe(0)
    expect(xp.weeklyBonus).toBe(0)
    expect(xp.total).toBe(0)
  })

  it('awards 25 XP per workout', () => {
    const thisWeek = getWeekDates(0)
    const sessions = [createSession(thisWeek[0], 1)]
    const xp = calculateXP(sessions)
    expect(xp.workouts).toBe(25)
  })

  it('awards 5 XP per set', () => {
    const thisWeek = getWeekDates(0)
    const sessions = [createSession(thisWeek[0], 5)]
    const xp = calculateXP(sessions)
    expect(xp.sets).toBe(25)
  })

  it('awards bronze tier bonus for 3 workouts this week', () => {
    const thisWeek = getWeekDates(0)
    const sessions = [
      createSession(thisWeek[0]),
      createSession(thisWeek[1]),
      createSession(thisWeek[2]),
    ]
    const xp = calculateXP(sessions)
    expect(xp.weeklyBonus).toBe(20)
  })

  it('awards silver tier bonus for 4 workouts this week', () => {
    const thisWeek = getWeekDates(0)
    const sessions = [
      createSession(thisWeek[0]),
      createSession(thisWeek[1]),
      createSession(thisWeek[2]),
      createSession(thisWeek[3]),
    ]
    const xp = calculateXP(sessions)
    expect(xp.weeklyBonus).toBe(40)
  })

  it('awards gold tier bonus for 5+ workouts this week', () => {
    const thisWeek = getWeekDates(0)
    const sessions = [
      createSession(thisWeek[0]),
      createSession(thisWeek[1]),
      createSession(thisWeek[2]),
      createSession(thisWeek[3]),
      createSession(thisWeek[4]),
    ]
    const xp = calculateXP(sessions)
    expect(xp.weeklyBonus).toBe(60)
  })

  it('calculates total correctly with all components', () => {
    const thisWeek = getWeekDates(0)
    const sessions = [createSession(thisWeek[0], 5)]
    const xp = calculateXP(sessions)
    // workouts: 1*25=25, sets: 5*5=25, weeklyBonus: 0, multiplier: 1.0
    expect(xp.total).toBe(50)
  })
})

describe('getRankFromXP', () => {
  it('returns novice for 0 XP', () => {
    expect(getRankFromXP(0).rank).toBe('novice')
  })

  it('returns novice for XP below 500', () => {
    expect(getRankFromXP(499).rank).toBe('novice')
  })

  it('returns warrior at 500 XP', () => {
    expect(getRankFromXP(500).rank).toBe('warrior')
  })

  it('returns gladiator at 1500 XP', () => {
    expect(getRankFromXP(1500).rank).toBe('gladiator')
  })

  it('returns champion at 3500 XP', () => {
    expect(getRankFromXP(3500).rank).toBe('champion')
  })

  it('returns titan at 7000 XP', () => {
    expect(getRankFromXP(7000).rank).toBe('titan')
  })

  it('returns conqueror at 12000 XP', () => {
    expect(getRankFromXP(12000).rank).toBe('conqueror')
  })

  it('returns legend at 20000 XP', () => {
    expect(getRankFromXP(20000).rank).toBe('legend')
  })

  it('returns immortal at 35000 XP', () => {
    expect(getRankFromXP(35000).rank).toBe('immortal')
  })

  it('returns immortal for very high XP', () => {
    expect(getRankFromXP(100000).rank).toBe('immortal')
  })

  it('returns correct rank info with name and color', () => {
    const rank = getRankFromXP(5000)
    expect(rank.rank).toBe('champion')
    expect(rank.name).toBe('Champion')
    expect(rank.color).toBe('#a855f7')
  })
})

describe('getXPProgress', () => {
  it('returns correct progress at rank start', () => {
    const progress = getXPProgress(500)
    expect(progress.current).toBe(0)
    expect(progress.required).toBe(1000)
    expect(progress.percentage).toBe(0)
  })

  it('returns correct progress mid-rank', () => {
    const progress = getXPProgress(1000)
    expect(progress.current).toBe(500)
    expect(progress.required).toBe(1000)
    expect(progress.percentage).toBe(50)
  })

  it('returns 100% at max rank', () => {
    const progress = getXPProgress(50000)
    expect(progress.percentage).toBe(100)
    expect(progress.required).toBe(0)
  })

  it('calculates percentage correctly', () => {
    const progress = getXPProgress(2500)
    expect(progress.current).toBe(1000)
    expect(progress.required).toBe(2000)
    expect(progress.percentage).toBe(50)
  })

  it('clamps percentage at 100', () => {
    const progress = getXPProgress(35000)
    expect(progress.percentage).toBeLessThanOrEqual(100)
  })
})

describe('getNextRank', () => {
  it('returns warrior for novice', () => {
    expect(getNextRank('novice')?.rank).toBe('warrior')
  })

  it('returns gladiator for warrior', () => {
    expect(getNextRank('warrior')?.rank).toBe('gladiator')
  })

  it('returns null for immortal (max rank)', () => {
    expect(getNextRank('immortal')).toBeNull()
  })

  it('returns correct rank info for next rank', () => {
    const next = getNextRank('titan')
    expect(next?.rank).toBe('conqueror')
    expect(next?.name).toBe('Conqueror')
    expect(next?.minXP).toBe(12000)
  })

  it('follows correct progression chain', () => {
    const progression = ['novice', 'warrior', 'gladiator', 'champion', 'titan', 'conqueror', 'legend', 'immortal'] as const
    for (let i = 0; i < progression.length - 1; i++) {
      expect(getNextRank(progression[i])?.rank).toBe(progression[i + 1])
    }
  })
})

describe('RANKS constant', () => {
  it('has 8 ranks', () => {
    expect(RANKS).toHaveLength(8)
  })

  it('has ascending minXP values', () => {
    for (let i = 1; i < RANKS.length; i++) {
      expect(RANKS[i].minXP).toBeGreaterThan(RANKS[i - 1].minXP)
    }
  })

  it('has minXP equal to previous maxXP', () => {
    for (let i = 1; i < RANKS.length; i++) {
      expect(RANKS[i].minXP).toBe(RANKS[i - 1].maxXP)
    }
  })

  it('starts at 0 XP', () => {
    expect(RANKS[0].minXP).toBe(0)
  })

  it('ends with Infinity maxXP', () => {
    expect(RANKS[RANKS.length - 1].maxXP).toBe(Infinity)
  })
})
