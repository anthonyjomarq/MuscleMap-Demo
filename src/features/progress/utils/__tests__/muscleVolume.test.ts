import {
  calculateEffectiveVolume,
  getLastTrainedDate,
  getMuscleState,
  getMuscleRecoveryInfo,
  MUSCLE_RECOVERY_HOURS,
  MUSCLE_WEEKLY_TARGETS,
  MuscleState,
} from '../muscleVolume'
import { WorkoutSessionWithSets, Exercise, MuscleGroup } from '@/types'

// Helper to get a date string N days ago (so tests never go stale)
function daysAgo(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

// Helper to create sessions
function makeSession(
  date: string,
  exercises: { exerciseId: string; sets: number }[]
): WorkoutSessionWithSets {
  const sets = exercises.flatMap((ex, exIdx) =>
    Array.from({ length: ex.sets }, (_, i) => ({
      id: `set-${exIdx}-${i}`,
      sessionId: `session-${date}`,
      exerciseId: ex.exerciseId,
      weight: 100,
      reps: 10,
      createdAt: '',
      updatedAt: '',
    }))
  )
  return { id: `session-${date}`, date, sets, duration: 3600, createdAt: '', updatedAt: '' }
}

const EXERCISES: Exercise[] = [
  {
    id: 'bench-press',
    name: 'Bench Press',
    category: 'compound',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['frontDelts', 'triceps'],
  },
  {
    id: 'squat',
    name: 'Squat',
    category: 'compound',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'lowerBack'],
  },
  {
    id: 'bicep-curl',
    name: 'Bicep Curl',
    category: 'isolation',
    primaryMuscles: ['biceps'],
    secondaryMuscles: ['forearms'],
  },
  {
    id: 'lat-pulldown',
    name: 'Lat Pulldown',
    category: 'compound',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['biceps', 'rearDelts'],
  },
]

describe('calculateEffectiveVolume', () => {
  it('returns empty map for no sessions', () => {
    const result = calculateEffectiveVolume([], EXERCISES, 7)
    expect(result.size).toBe(0)
  })

  it('counts primary muscles at 1.0 weight', () => {
    const sessions = [makeSession(daysAgo(1), [{ exerciseId: 'bench-press', sets: 4 }])]
    const result = calculateEffectiveVolume(sessions, EXERCISES, 7)
    expect(result.get('chest')).toBe(4)
  })

  it('counts secondary muscles at 0.4 weight', () => {
    const sessions = [makeSession(daysAgo(1), [{ exerciseId: 'bench-press', sets: 5 }])]
    const result = calculateEffectiveVolume(sessions, EXERCISES, 7)
    expect(result.get('frontDelts')).toBe(2) // 5 * 0.4 = 2
    expect(result.get('triceps')).toBe(2) // 5 * 0.4 = 2
  })

  it('accumulates volume across multiple sessions', () => {
    const sessions = [
      makeSession(daysAgo(2), [{ exerciseId: 'bench-press', sets: 3 }]),
      makeSession(daysAgo(1), [{ exerciseId: 'bench-press', sets: 3 }]),
    ]
    const result = calculateEffectiveVolume(sessions, EXERCISES, 7)
    expect(result.get('chest')).toBe(6)
  })

  it('accumulates volume from different exercises targeting same muscle', () => {
    const sessions = [
      makeSession(daysAgo(1), [
        { exerciseId: 'lat-pulldown', sets: 4 },
        { exerciseId: 'bicep-curl', sets: 3 },
      ]),
    ]
    const result = calculateEffectiveVolume(sessions, EXERCISES, 7)
    // biceps: 4 * 0.4 (secondary from lat pulldown) + 3 * 1.0 (primary from curl) = 1.6 + 3 = 4.6
    expect(result.get('biceps')).toBeCloseTo(4.6)
  })

  it('ignores sessions outside the window', () => {
    // Session from 30 days ago should be excluded from 7 day window
    const oldDate = new Date()
    oldDate.setDate(oldDate.getDate() - 30)
    const y = oldDate.getFullYear()
    const m = String(oldDate.getMonth() + 1).padStart(2, '0')
    const d = String(oldDate.getDate()).padStart(2, '0')
    const dateStr = `${y}-${m}-${d}`

    const sessions = [makeSession(dateStr, [{ exerciseId: 'bench-press', sets: 5 }])]
    const result = calculateEffectiveVolume(sessions, EXERCISES, 7)
    expect(result.get('chest')).toBeUndefined()
  })

  it('ignores sets for unknown exercises', () => {
    const sessions: WorkoutSessionWithSets[] = [{
      id: 'session-1',
      date: '2026-02-25',
      sets: [{ id: 'set-1', sessionId: 'session-1', exerciseId: 'unknown-exercise', weight: 100, reps: 10, createdAt: '', updatedAt: '' }],
      duration: 3600,
      createdAt: '',
      updatedAt: '',
    }]
    const result = calculateEffectiveVolume(sessions, EXERCISES, 7)
    expect(result.size).toBe(0)
  })
})

describe('getLastTrainedDate', () => {
  it('returns null when muscle was never trained', () => {
    const result = getLastTrainedDate('chest', [], EXERCISES)
    expect(result).toBeNull()
  })

  it('returns the most recent date for a primary muscle', () => {
    const older = daysAgo(3)
    const newer = daysAgo(1)
    const sessions = [
      makeSession(older, [{ exerciseId: 'bench-press', sets: 3 }]),
      makeSession(newer, [{ exerciseId: 'bench-press', sets: 3 }]),
    ]
    const result = getLastTrainedDate('chest', sessions, EXERCISES)
    expect(result).toBe(newer)
  })

  it('returns the most recent date for a secondary muscle', () => {
    const date = daysAgo(1)
    const sessions = [makeSession(date, [{ exerciseId: 'bench-press', sets: 3 }])]
    const result = getLastTrainedDate('triceps', sessions, EXERCISES)
    expect(result).toBe(date)
  })

  it('handles unsorted sessions correctly', () => {
    const older = daysAgo(5)
    const newer = daysAgo(1)
    const sessions = [
      makeSession(newer, [{ exerciseId: 'bench-press', sets: 3 }]),
      makeSession(older, [{ exerciseId: 'bench-press', sets: 3 }]),
    ]
    const result = getLastTrainedDate('chest', sessions, EXERCISES)
    expect(result).toBe(newer)
  })
})

describe('getMuscleState', () => {
  it('returns undertrained when volume below min and recovered', () => {
    const state = getMuscleState(5, { min: 10, max: 16 }, 96, 72)
    expect(state).toBe('undertrained')
  })

  it('returns ready when volume at target and recovered', () => {
    const state = getMuscleState(12, { min: 10, max: 16 }, 96, 72)
    expect(state).toBe('ready')
  })

  it('returns recovering when within recovery window and volume normal', () => {
    const state = getMuscleState(12, { min: 10, max: 16 }, 24, 72)
    expect(state).toBe('recovering')
  })

  it('returns fatigued when volume above max and not recovered', () => {
    const state = getMuscleState(20, { min: 10, max: 16 }, 24, 72)
    expect(state).toBe('fatigued')
  })

  it('returns overreached when volume far above max and not recovered', () => {
    // overreached = volume > max * 1.3
    const state = getMuscleState(22, { min: 10, max: 16 }, 24, 72)
    expect(state).toBe('overreached')
  })

  it('returns ready when never trained (null hours since)', () => {
    const state = getMuscleState(0, { min: 10, max: 16 }, null, 72)
    expect(state).toBe('undertrained')
  })

  it('returns ready when at max volume and recovered', () => {
    const state = getMuscleState(16, { min: 10, max: 16 }, 96, 72)
    expect(state).toBe('ready')
  })
})

describe('MUSCLE_RECOVERY_HOURS', () => {
  it('has 48h for small muscles', () => {
    expect(MUSCLE_RECOVERY_HOURS.biceps).toBe(48)
    expect(MUSCLE_RECOVERY_HOURS.triceps).toBe(48)
    expect(MUSCLE_RECOVERY_HOURS.calves).toBe(48)
    expect(MUSCLE_RECOVERY_HOURS.abs).toBe(48)
  })

  it('has 72h for large muscles', () => {
    expect(MUSCLE_RECOVERY_HOURS.chest).toBe(72)
    expect(MUSCLE_RECOVERY_HOURS.lats).toBe(72)
    expect(MUSCLE_RECOVERY_HOURS.quads).toBe(72)
    expect(MUSCLE_RECOVERY_HOURS.hamstrings).toBe(72)
    expect(MUSCLE_RECOVERY_HOURS.glutes).toBe(72)
  })
})

describe('MUSCLE_WEEKLY_TARGETS', () => {
  it('has targets for chest', () => {
    expect(MUSCLE_WEEKLY_TARGETS.chest).toEqual({ min: 10, max: 16 })
  })

  it('has targets for all muscle groups', () => {
    const allMuscles: MuscleGroup[] = [
      'chest', 'lats', 'rhomboids', 'traps', 'lowerBack',
      'frontDelts', 'sideDelts', 'rearDelts',
      'biceps', 'triceps', 'forearms',
      'abs', 'obliques', 'glutes', 'quads', 'hamstrings', 'calves',
    ]
    for (const muscle of allMuscles) {
      const target = MUSCLE_WEEKLY_TARGETS[muscle]
      expect(target).toBeDefined()
      expect(target.min).toBeGreaterThan(0)
      expect(target.max).toBeGreaterThan(target.min)
    }
  })
})

describe('getMuscleRecoveryInfo', () => {
  it('returns info for all muscle groups', () => {
    const result = getMuscleRecoveryInfo([], EXERCISES)
    expect(result.length).toBe(17) // all MuscleGroup values
  })

  it('returns undertrained state for all muscles when no sessions', () => {
    const result = getMuscleRecoveryInfo([], EXERCISES)
    for (const info of result) {
      expect(info.state).toBe('undertrained')
      expect(info.effectiveSets).toBe(0)
      expect(info.lastTrainedDate).toBeNull()
    }
  })

  it('calculates correct state for trained muscles', () => {
    // Today's date for the session
    const today = new Date()
    const y = today.getFullYear()
    const m = String(today.getMonth() + 1).padStart(2, '0')
    const d = String(today.getDate()).padStart(2, '0')
    const dateStr = `${y}-${m}-${d}`

    const sessions = [
      makeSession(dateStr, [{ exerciseId: 'bench-press', sets: 12 }]),
    ]
    const result = getMuscleRecoveryInfo(sessions, EXERCISES)
    const chestInfo = result.find((r) => r.muscle === 'chest')
    expect(chestInfo).toBeDefined()
    expect(chestInfo!.effectiveSets).toBe(12)
    // Trained today = within recovery window
    expect(chestInfo!.state).toBe('recovering')
  })
})
