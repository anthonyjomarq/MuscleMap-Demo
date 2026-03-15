import {
  getWeekTier,
  getConsecutiveSuccessfulWeeks,
  getWeeklyStreakInfo,
  getWorkoutDaysMap,
  getCalendarDates,
} from '../streakCalculations'
import { WorkoutSessionWithSets } from '@/types'

const createSession = (date: string): WorkoutSessionWithSets => ({
  id: `session-${date}`,
  date,
  sets: [{ id: 'set-1', sessionId: `session-${date}`, exerciseId: 'bench-press', weight: 100, reps: 10, createdAt: '', updatedAt: '' }],
  duration: 60,
  createdAt: '',
  updatedAt: '',
})

// Helper to get dates for a week relative to current week
// weekOffset: 0 = this week, -1 = last week, etc.
function getWeekDates(weekOffset: number): string[] {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const dayOfWeek = now.getDay()
  const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek // Monday = start of week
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

describe('getWeekTier', () => {
  it('returns none for 0 workouts', () => {
    expect(getWeekTier(0)).toBe('none')
  })

  it('returns none for 1-2 workouts', () => {
    expect(getWeekTier(1)).toBe('none')
    expect(getWeekTier(2)).toBe('none')
  })

  it('returns bronze for 3 workouts', () => {
    expect(getWeekTier(3)).toBe('bronze')
  })

  it('returns silver for 4 workouts', () => {
    expect(getWeekTier(4)).toBe('silver')
  })

  it('returns gold for 5+ workouts', () => {
    expect(getWeekTier(5)).toBe('gold')
    expect(getWeekTier(6)).toBe('gold')
    expect(getWeekTier(7)).toBe('gold')
  })
})

describe('getConsecutiveSuccessfulWeeks', () => {
  it('returns 0 for empty sessions', () => {
    expect(getConsecutiveSuccessfulWeeks([], 3)).toBe(0)
  })

  it('returns 0 when current week has fewer than target workouts', () => {
    const thisWeek = getWeekDates(0)
    const sessions = [createSession(thisWeek[0]), createSession(thisWeek[1])]
    expect(getConsecutiveSuccessfulWeeks(sessions, 3)).toBe(0)
  })

  it('returns 1 when only current week meets target', () => {
    const thisWeek = getWeekDates(0)
    const sessions = [
      createSession(thisWeek[0]),
      createSession(thisWeek[1]),
      createSession(thisWeek[2]),
    ]
    expect(getConsecutiveSuccessfulWeeks(sessions, 3)).toBe(1)
  })

  it('returns consecutive weeks when multiple weeks meet target', () => {
    const thisWeek = getWeekDates(0)
    const lastWeek = getWeekDates(-1)
    const twoWeeksAgo = getWeekDates(-2)
    const sessions = [
      createSession(twoWeeksAgo[0]),
      createSession(twoWeeksAgo[2]),
      createSession(twoWeeksAgo[4]),
      createSession(lastWeek[0]),
      createSession(lastWeek[2]),
      createSession(lastWeek[4]),
      createSession(thisWeek[0]),
      createSession(thisWeek[2]),
      createSession(thisWeek[4]),
    ]
    expect(getConsecutiveSuccessfulWeeks(sessions, 3)).toBe(3)
  })

  it('breaks streak when a week does not meet target', () => {
    const thisWeek = getWeekDates(0)
    const lastWeek = getWeekDates(-1)
    const twoWeeksAgo = getWeekDates(-2)
    const sessions = [
      createSession(twoWeeksAgo[0]),
      createSession(twoWeeksAgo[2]),
      createSession(twoWeeksAgo[4]),
      // Last week: only 2 workouts (breaks streak)
      createSession(lastWeek[0]),
      createSession(lastWeek[2]),
      // This week: 3 workouts
      createSession(thisWeek[0]),
      createSession(thisWeek[2]),
      createSession(thisWeek[4]),
    ]
    expect(getConsecutiveSuccessfulWeeks(sessions, 3)).toBe(1)
  })

  it('counts unique days (multiple sessions same day = 1 workout)', () => {
    const thisWeek = getWeekDates(0)
    const sessions = [
      createSession(thisWeek[0]),
      createSession(thisWeek[0]), // same day
      createSession(thisWeek[1]),
      createSession(thisWeek[2]),
    ]
    expect(getConsecutiveSuccessfulWeeks(sessions, 3)).toBe(1)
  })
})

describe('getWeeklyStreakInfo', () => {
  it('returns zero state for empty sessions', () => {
    const info = getWeeklyStreakInfo([])
    expect(info.currentWeekWorkouts).toBe(0)
    expect(info.weeklyTarget).toBe(3)
    expect(info.currentTier).toBe('none')
    expect(info.consecutiveWeeks).toBe(0)
  })

  it('counts workouts in the current week', () => {
    const thisWeek = getWeekDates(0)
    const sessions = [
      createSession(thisWeek[0]),
      createSession(thisWeek[2]),
      createSession(thisWeek[4]),
    ]
    const info = getWeeklyStreakInfo(sessions)
    expect(info.currentWeekWorkouts).toBe(3)
    expect(info.currentTier).toBe('bronze')
  })

  it('uses custom target', () => {
    const thisWeek = getWeekDates(0)
    const sessions = [
      createSession(thisWeek[0]),
      createSession(thisWeek[1]),
      createSession(thisWeek[2]),
      createSession(thisWeek[3]),
    ]
    const info = getWeeklyStreakInfo(sessions, 4)
    expect(info.weeklyTarget).toBe(4)
    expect(info.consecutiveWeeks).toBe(1)
  })

  it('does not count sessions from previous weeks in current week workouts', () => {
    const lastWeek = getWeekDates(-1)
    const sessions = [
      createSession(lastWeek[0]),
      createSession(lastWeek[1]),
      createSession(lastWeek[2]),
    ]
    const info = getWeeklyStreakInfo(sessions)
    expect(info.currentWeekWorkouts).toBe(0)
  })
})

describe('getWorkoutDaysMap', () => {
  it('returns empty map for no sessions', () => {
    const start = new Date('2024-01-01')
    const end = new Date('2024-01-31')
    const map = getWorkoutDaysMap([], start, end)
    expect(map.size).toBe(0)
  })

  it('maps sessions within date range', () => {
    const sessions = [
      createSession('2024-01-15'),
      createSession('2024-01-20'),
      createSession('2024-02-15'),
    ]
    const start = new Date('2024-01-01')
    const end = new Date('2024-01-31')
    const map = getWorkoutDaysMap(sessions, start, end)
    expect(map.size).toBe(2)
    expect(map.has('2024-01-15')).toBe(true)
    expect(map.has('2024-01-20')).toBe(true)
  })
})

describe('getCalendarDates', () => {
  it('returns correct number of dates for 12 weeks', () => {
    const dates = getCalendarDates(12)
    expect(dates).toHaveLength(84)
  })

  it('returns correct number of dates for custom weeks', () => {
    expect(getCalendarDates(4)).toHaveLength(28)
    expect(getCalendarDates(8)).toHaveLength(56)
  })

  it('returns dates in YYYY-MM-DD format', () => {
    const dates = getCalendarDates(1)
    dates.forEach((date) => {
      expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    })
  })

  it('returns dates in chronological order', () => {
    const dates = getCalendarDates(4)
    for (let i = 1; i < dates.length; i++) {
      expect(new Date(dates[i]).getTime()).toBeGreaterThan(new Date(dates[i - 1]).getTime())
    }
  })

  it('ends on or after today', () => {
    const dates = getCalendarDates(12)
    const lastDate = new Date(dates[dates.length - 1])
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const daysDiff = Math.floor((lastDate.getTime() - today.getTime()) / 86400000)
    expect(daysDiff).toBeGreaterThanOrEqual(-6)
    expect(daysDiff).toBeLessThanOrEqual(6)
  })
})
