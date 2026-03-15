import { WorkoutSession, WorkoutSessionWithSets } from '../types'

export type WorkoutDayData = {
  date: string
  setCount: number
  volumeLoad: number
  workoutCount: number
}

export type WeekTier = 'none' | 'bronze' | 'silver' | 'gold'

export interface WeeklyStreakInfo {
  currentWeekWorkouts: number
  weeklyTarget: number
  currentTier: WeekTier
  consecutiveWeeks: number
  bestConsecutiveWeeks: number
}

function formatLocalDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function getMonday(date: Date): Date {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  const dayOfWeek = d.getDay()
  const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek
  d.setDate(d.getDate() + diff)
  return d
}

function parseLocalDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function getWeekTier(workoutsInWeek: number): WeekTier {
  if (workoutsInWeek >= 5) return 'gold'
  if (workoutsInWeek >= 4) return 'silver'
  if (workoutsInWeek >= 3) return 'bronze'
  return 'none'
}

function getUniqueWorkoutDaysInWeek(
  sessions: WorkoutSession[],
  weekStart: Date
): number {
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekEnd.getDate() + 7)

  const uniqueDays = new Set<string>()
  for (const session of sessions) {
    const sessionDate = parseLocalDate(session.date)
    if (sessionDate >= weekStart && sessionDate < weekEnd) {
      uniqueDays.add(session.date)
    }
  }
  return uniqueDays.size
}

export function getConsecutiveSuccessfulWeeks(
  sessions: WorkoutSession[],
  target: number
): number {
  if (sessions.length === 0) return 0

  const now = new Date()
  const currentMonday = getMonday(now)

  let consecutiveWeeks = 0
  let weekStart = new Date(currentMonday)

  while (true) {
    const workouts = getUniqueWorkoutDaysInWeek(sessions, weekStart)
    if (workouts >= target) {
      consecutiveWeeks++
      weekStart.setDate(weekStart.getDate() - 7)
    } else {
      break
    }
  }

  return consecutiveWeeks
}

export function getWeeklyStreakInfo(
  sessions: WorkoutSession[],
  target: number = 3
): WeeklyStreakInfo {
  const now = new Date()
  const currentMonday = getMonday(now)

  const currentWeekWorkouts = getUniqueWorkoutDaysInWeek(sessions, currentMonday)
  const currentTier = getWeekTier(currentWeekWorkouts)
  const consecutiveWeeks = getConsecutiveSuccessfulWeeks(sessions, target)

  let bestConsecutiveWeeks = consecutiveWeeks
  if (sessions.length > 0) {
    const sortedDates = sessions
      .map((s) => parseLocalDate(s.date))
      .sort((a, b) => a.getTime() - b.getTime())
    const earliestMonday = getMonday(sortedDates[0])
    const latestMonday = getMonday(sortedDates[sortedDates.length - 1])

    let weekCheck = new Date(earliestMonday)
    let currentRun = 0

    while (weekCheck <= latestMonday) {
      const workouts = getUniqueWorkoutDaysInWeek(sessions, weekCheck)
      if (workouts >= target) {
        currentRun++
        bestConsecutiveWeeks = Math.max(bestConsecutiveWeeks, currentRun)
      } else {
        currentRun = 0
      }
      weekCheck.setDate(weekCheck.getDate() + 7)
    }
  }

  return {
    currentWeekWorkouts,
    weeklyTarget: target,
    currentTier,
    consecutiveWeeks,
    bestConsecutiveWeeks,
  }
}

export function getWorkoutDaysMap(
  sessions: WorkoutSessionWithSets[],
  startDate: Date,
  endDate: Date
): Map<string, WorkoutDayData> {
  const map = new Map<string, WorkoutDayData>()

  const start = new Date(startDate)
  start.setHours(0, 0, 0, 0)

  const end = new Date(endDate)
  end.setHours(23, 59, 59, 999)

  const relevantSessions = sessions.filter((s) => {
    const sessionDate = parseLocalDate(s.date)
    return sessionDate >= start && sessionDate <= end
  })

  relevantSessions.forEach((session) => {
    const dateKey = session.date
    const setCount = session.sets.length
    const volumeLoad = session.sets.reduce(
      (sum, set) => sum + (set.reps || 0) * (set.weight || 0),
      0
    )

    const existing = map.get(dateKey)
    if (existing) {
      existing.setCount += setCount
      existing.volumeLoad += volumeLoad
      existing.workoutCount += 1
    } else {
      map.set(dateKey, { date: dateKey, setCount, volumeLoad, workoutCount: 1 })
    }
  })

  return map
}

export function getCalendarDates(weeksBack: number = 12): string[] {
  const dates: string[] = []
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const dayOfWeek = today.getDay()
  const startOfWeek = new Date(today)
  startOfWeek.setDate(today.getDate() - dayOfWeek)

  const totalDays = weeksBack * 7
  const startDate = new Date(startOfWeek)
  startDate.setDate(startOfWeek.getDate() - totalDays + 7)

  for (let i = 0; i < totalDays; i++) {
    const date = new Date(startDate)
    date.setDate(startDate.getDate() + i)
    dates.push(formatLocalDate(date))
  }

  return dates
}
