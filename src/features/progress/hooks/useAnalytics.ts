import { useMemo } from 'react'
import { useAppSelector } from '@/store'
import { selectSessionsWithSets } from '@/store/selectors'
import { EXERCISES } from '@/data/exercises'
import {
  filterSessionsByPeriod,
  getWeeklyTotals,
  getMuscleGroupDistribution,
  getVolumeLoad,
} from '../utils/analyticsCalculations'

export function useAnalytics(period: 'week' | 'month' | 'all' = 'week') {
  const sessions = useAppSelector(selectSessionsWithSets)

  const filteredSessions = useMemo(
    () => filterSessionsByPeriod(sessions, period),
    [sessions, period]
  )

  const weeklyTotals = useMemo(
    () => getWeeklyTotals(sessions, 8),
    [sessions]
  )

  const muscleDistribution = useMemo(
    () => getMuscleGroupDistribution(filteredSessions, EXERCISES),
    [filteredSessions]
  )

  const totalSets = useMemo(
    () => filteredSessions.reduce((sum, s) => sum + s.sets.length, 0),
    [filteredSessions]
  )

  const volumeLoad = useMemo(
    () => getVolumeLoad(filteredSessions),
    [filteredSessions]
  )

  const workoutCount = filteredSessions.length

  return {
    weeklyTotals,
    muscleDistribution,
    totalSets,
    volumeLoad,
    workoutCount,
  }
}
