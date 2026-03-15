import { getWeeklyComparison, getMuscleGroupDistribution, getWeakPoints } from '../analyticsCalculations'
import { WorkoutSessionWithSets, Exercise, MuscleGroup } from '@/types'
import { getWeekStart, toDateString } from '@/lib/dates'

// ---------------------------------------------------------------------------
// Factories
// ---------------------------------------------------------------------------

const makeSet = (
  exerciseId: string,
  weight: number,
  reps: number,
  sessionId = 'session-1'
) => ({
  id: `set-${exerciseId}-${weight}-${reps}`,
  exerciseId,
  sessionId,
  weight,
  reps,
  createdAt: '2026-01-01',
  updatedAt: '2026-01-01',
})

const makeSession = (
  date: string,
  sets: { exerciseId: string; weight: number; reps: number }[]
): WorkoutSessionWithSets => ({
  id: `session-${date}`,
  date,
  duration: 3600,
  createdAt: date,
  updatedAt: date,
  sets: sets.map(({ exerciseId, weight, reps }) =>
    makeSet(exerciseId, weight, reps, `session-${date}`)
  ),
})

const makeExercise = (
  id: string,
  primary: MuscleGroup[],
  secondary: MuscleGroup[] = []
): Exercise => ({
  id,
  name: id,
  category: 'compound',
  primaryMuscles: primary,
  secondaryMuscles: secondary,
})

// ---------------------------------------------------------------------------
// Date helpers — computed fresh at test time so tests never need updating
// ---------------------------------------------------------------------------

function thisWeekMonday(): string {
  return toDateString(getWeekStart(new Date()))
}

function lastWeekMonday(): string {
  const d = new Date(getWeekStart(new Date()).getTime() - 7 * 24 * 60 * 60 * 1000)
  return toDateString(d)
}

function lastWeekFriday(): string {
  const d = new Date(getWeekStart(new Date()).getTime() - 3 * 24 * 60 * 60 * 1000)
  return toDateString(d)
}

function twoWeeksAgoMonday(): string {
  const d = new Date(getWeekStart(new Date()).getTime() - 14 * 24 * 60 * 60 * 1000)
  return toDateString(d)
}

// ---------------------------------------------------------------------------
// getWeeklyComparison
// ---------------------------------------------------------------------------

describe('getWeeklyComparison', () => {
  it('returns zeros and null when there are no sessions', () => {
    const result = getWeeklyComparison([])
    expect(result.currentWeekWorkouts).toBe(0)
    expect(result.previousWeekWorkouts).toBe(0)
    expect(result.currentWeekVolume).toBe(0)
    expect(result.previousWeekVolume).toBe(0)
    expect(result.workoutChange).toBe(0)
    expect(result.volumeChangePercent).toBeNull()
  })

  it('includes a session from Monday of the current calendar week', () => {
    const sessions = [makeSession(thisWeekMonday(), [{ exerciseId: 'bench', weight: 100, reps: 5 }])]
    const result = getWeeklyComparison(sessions)
    expect(result.currentWeekWorkouts).toBe(1)
    expect(result.currentWeekVolume).toBe(500)
    expect(result.previousWeekWorkouts).toBe(0)
  })

  it('includes sessions from the full previous calendar week (Mon–Sun)', () => {
    const sessions = [
      makeSession(lastWeekMonday(), [{ exerciseId: 'squat', weight: 100, reps: 5 }]),
      makeSession(lastWeekFriday(), [{ exerciseId: 'squat', weight: 120, reps: 3 }]),
    ]
    const result = getWeeklyComparison(sessions)
    expect(result.previousWeekWorkouts).toBe(2)
    expect(result.previousWeekVolume).toBe(860) // 500 + 360
    expect(result.currentWeekWorkouts).toBe(0)
  })

  it('excludes sessions from two weeks ago', () => {
    const sessions = [
      makeSession(twoWeeksAgoMonday(), [{ exerciseId: 'bench', weight: 100, reps: 10 }]),
    ]
    const result = getWeeklyComparison(sessions)
    expect(result.currentWeekWorkouts).toBe(0)
    expect(result.previousWeekWorkouts).toBe(0)
    expect(result.currentWeekVolume).toBe(0)
    expect(result.previousWeekVolume).toBe(0)
  })

  it('computes workoutChange even when previous week had 0 workouts', () => {
    const sessions = [
      makeSession(thisWeekMonday(), [{ exerciseId: 'bench', weight: 100, reps: 8 }]),
      makeSession(thisWeekMonday(), [{ exerciseId: 'squat', weight: 80, reps: 10 }]),
      makeSession(thisWeekMonday(), [{ exerciseId: 'ohp', weight: 60, reps: 8 }]),
    ]
    const result = getWeeklyComparison(sessions)
    expect(result.currentWeekWorkouts).toBe(3)
    expect(result.previousWeekWorkouts).toBe(0)
    expect(result.workoutChange).toBe(3) // not 0
  })

  it('returns null volumeChangePercent when previous week has no volume', () => {
    const sessions = [
      makeSession(thisWeekMonday(), [{ exerciseId: 'bench', weight: 100, reps: 5 }]),
    ]
    const result = getWeeklyComparison(sessions)
    expect(result.volumeChangePercent).toBeNull()
  })

  it('calculates volumeChangePercent correctly when both weeks have data', () => {
    const sessions = [
      makeSession(lastWeekMonday(), [{ exerciseId: 'bench', weight: 100, reps: 1 }]), // 100 vol
      makeSession(thisWeekMonday(), [{ exerciseId: 'bench', weight: 150, reps: 1 }]), // 150 vol
    ]
    const result = getWeeklyComparison(sessions)
    expect(result.previousWeekVolume).toBe(100)
    expect(result.currentWeekVolume).toBe(150)
    expect(result.volumeChangePercent).toBe(50)
  })

  it('returns negative volumeChangePercent when current week volume is lower', () => {
    const sessions = [
      makeSession(lastWeekMonday(), [{ exerciseId: 'bench', weight: 200, reps: 1 }]), // 200 vol
      makeSession(thisWeekMonday(), [{ exerciseId: 'bench', weight: 100, reps: 1 }]), // 100 vol
    ]
    const result = getWeeklyComparison(sessions)
    expect(result.volumeChangePercent).toBe(-50)
  })

  it('returns negative workoutChange when fewer workouts than last week', () => {
    const sessions = [
      makeSession(lastWeekMonday(), [{ exerciseId: 'bench', weight: 100, reps: 1 }]),
      makeSession(lastWeekFriday(), [{ exerciseId: 'squat', weight: 100, reps: 1 }]),
      makeSession(thisWeekMonday(), [{ exerciseId: 'ohp', weight: 100, reps: 1 }]),
    ]
    const result = getWeeklyComparison(sessions)
    expect(result.workoutChange).toBe(-1)
  })

  it('rounds volumeChangePercent to nearest integer', () => {
    // 100 → 133.333... = +33%
    const sessions = [
      makeSession(lastWeekMonday(), [{ exerciseId: 'bench', weight: 300, reps: 1 }]),
      makeSession(thisWeekMonday(), [{ exerciseId: 'bench', weight: 400, reps: 1 }]),
    ]
    const result = getWeeklyComparison(sessions)
    expect(result.volumeChangePercent).toBe(33)
  })
})

// ---------------------------------------------------------------------------
// getWeakPoints
// ---------------------------------------------------------------------------

describe('getWeakPoints', () => {
  /**
   * Pre-fills one representative muscle for every group at the safe (week)
   * threshold so only the explicitly overridden muscles are weak.
   * This prevents unrelated groups from flooding the top-3 result.
   */
  const safeCounts = (overrides: Record<string, number> = {}): Record<string, number> => ({
    chest: 2,       // chest group
    frontDelts: 2,  // shoulders group
    biceps: 2,      // biceps group
    triceps: 2,     // triceps group
    forearms: 2,    // forearms group
    lats: 2,        // back group
    lowerBack: 2,   // lowerBack group
    abs: 2,         // abs group
    quads: 2,       // quads group
    hamstrings: 2,  // hamstrings group
    glutes: 2,      // glutes group
    calves: 2,      // calves group
    ...overrides,
  })

  it('returns empty array when period is all (section hidden)', () => {
    expect(getWeakPoints({}, 'all')).toEqual([])
    expect(getWeakPoints(safeCounts(), 'all')).toEqual([])
  })

  it('uses threshold < 2 for week — flags groups with 0 or 1 sets, not 2+', () => {
    const counts = safeCounts({ biceps: 1, forearms: 0 })
    const result = getWeakPoints(counts, 'week')
    expect(result).not.toContain('chest')    // 2 >= 2, not weak
    expect(result).toContain('forearms')      // 0 < 2, weak
    expect(result).toContain('biceps')        // 1 < 2, weak
  })

  it('uses threshold < 8 for month — flags groups with < 8 sets', () => {
    // Use safe month counts: all groups at 8 except chest (5) and biceps (8)
    const monthSafe = (overrides: Record<string, number> = {}): Record<string, number> => ({
      chest: 8, frontDelts: 8, biceps: 8, triceps: 8, forearms: 8,
      lats: 8, lowerBack: 8, abs: 8, quads: 8, hamstrings: 8, glutes: 8, calves: 8,
      ...overrides,
    })
    const result = getWeakPoints(monthSafe({ chest: 5 }), 'month')
    expect(result).toContain('chest')       // 5 < 8, weak
    expect(result).not.toContain('biceps')  // 8 >= 8, not weak
  })

  it('a group with 5 sets is not weak in week view but is in month view', () => {
    const weekCounts = safeCounts({ chest: 5 })
    expect(getWeakPoints(weekCounts, 'week')).not.toContain('chest')   // 5 >= 2

    const monthSafe = (o: Record<string, number> = {}) => ({
      chest: 8, frontDelts: 8, biceps: 8, triceps: 8, forearms: 8,
      lats: 8, lowerBack: 8, abs: 8, quads: 8, hamstrings: 8, glutes: 8, calves: 8, ...o,
    })
    expect(getWeakPoints(monthSafe({ chest: 5 }), 'month')).toContain('chest')  // 5 < 8
  })

  it('sorts by set count ascending so most neglected muscles surface first', () => {
    // biceps=0 (weakest), chest=1 (weak) — biceps must appear before chest
    const counts = safeCounts({ biceps: 0, chest: 1 })
    const result = getWeakPoints(counts, 'week')
    expect(result.indexOf('biceps')).toBeLessThan(result.indexOf('chest'))
  })

  it('surfaces the 3 most neglected when more than 3 groups are weak', () => {
    // 5 groups are weak: biceps(0), calves(0), chest(1), triceps(1), forearms(1)
    const counts = safeCounts({ biceps: 0, calves: 0, chest: 1, triceps: 1, forearms: 1 })
    const result = getWeakPoints(counts, 'week')
    expect(result).toHaveLength(3)
    // The two 0-set groups must be in the top 3
    expect(result).toContain('biceps')
    expect(result).toContain('calves')
  })

  it('returns at most 3 results', () => {
    expect(getWeakPoints({}, 'week').length).toBeLessThanOrEqual(3)
  })

  it('returns empty when all groups meet the week threshold', () => {
    expect(getWeakPoints(safeCounts(), 'week')).toEqual([])
  })

  it('includes forearms when undertrained on week view', () => {
    const result = getWeakPoints(safeCounts({ forearms: 0 }), 'week')
    expect(result).toContain('forearms')
  })

  it('includes forearms when undertrained on month view', () => {
    const monthSafe = (o: Record<string, number> = {}) => ({
      chest: 8, frontDelts: 8, biceps: 8, triceps: 8, forearms: 8,
      lats: 8, lowerBack: 8, abs: 8, quads: 8, hamstrings: 8, glutes: 8, calves: 8, ...o,
    })
    expect(getWeakPoints(monthSafe({ forearms: 3 }), 'month')).toContain('forearms') // 3 < 8
  })

  it('excludes forearms when adequately trained for the week', () => {
    expect(getWeakPoints(safeCounts({ forearms: 2 }), 'week')).not.toContain('forearms')
  })

  it('aggregates sub-muscles into their group (lats + rhomboids + traps = back)', () => {
    // back group total = lats(1) + rhomboids(0) + traps(0) = 1 < 2 → weak
    const counts = safeCounts({ lats: 1 })  // lats drops from 2 → 1
    expect(getWeakPoints(counts, 'week')).toContain('back')
  })

  it('does not flag a group when its sub-muscle total meets the threshold', () => {
    // lats(1) + rhomboids(1) = 2 → back total = 2, not < 2
    const counts = safeCounts({ lats: 1, rhomboids: 1 })
    expect(getWeakPoints(counts, 'week')).not.toContain('back')
  })
})

// ---------------------------------------------------------------------------
// getMuscleGroupDistribution
// ---------------------------------------------------------------------------

describe('getMuscleGroupDistribution', () => {
  const benchPress = makeExercise('bench-press', ['chest'], ['triceps', 'frontDelts'])
  const barbellRow = makeExercise('barbell-row', ['lats', 'rhomboids'], ['biceps', 'rearDelts'])
  const squat = makeExercise('squat', ['quads', 'glutes'], ['hamstrings'])

  // Deadlift: primary muscles span both pull (lats) AND legs (hamstrings, glutes)
  // The dominant category is determined by weighted contribution
  const deadlift = makeExercise(
    'deadlift',
    ['lats', 'hamstrings', 'glutes'],  // pull: 1.0, legs: 2.0 → dominant = legs
    ['traps', 'forearms']              // pull: +0.8, so pull total = 1.8 vs legs = 2.0
  )

  it('categorizes a set by its primary push muscle', () => {
    const sessions = [
      makeSession('2026-01-01', [{ exerciseId: 'bench-press', weight: 100, reps: 5 }]),
    ]
    const dist = getMuscleGroupDistribution(sessions, [benchPress])
    const push = dist.find((d) => d.group === 'push')!
    expect(push.sets).toBe(1)
    expect(dist.find((d) => d.group === 'pull')!.sets).toBe(0)
    expect(dist.find((d) => d.group === 'legs')!.sets).toBe(0)
    expect(dist.find((d) => d.group === 'core')!.sets).toBe(0)
  })

  it('categorizes a compound set by dominant weighted muscle group', () => {
    // Deadlift: legs contribution (2.0) > pull contribution (1.8) → legs
    const sessions = [
      makeSession('2026-01-01', [{ exerciseId: 'deadlift', weight: 100, reps: 5 }]),
    ]
    const dist = getMuscleGroupDistribution(sessions, [deadlift])
    expect(dist.find((d) => d.group === 'legs')!.sets).toBe(1)
    expect(dist.find((d) => d.group === 'pull')!.sets).toBe(0)
  })

  it('uses secondary muscles as category fallback when no primary matches', () => {
    // Hypothetical exercise: primary muscle not in any category, secondary is 'chest' (push)
    // We cast as any to bypass TypeScript's MuscleGroup restriction for this edge-case test
    const oddExercise = {
      id: 'odd',
      name: 'odd',
      category: 'isolation',
      primaryMuscles: [] as MuscleGroup[],
      secondaryMuscles: ['chest'] as MuscleGroup[],
    } as Exercise
    const sessions = [
      makeSession('2026-01-01', [{ exerciseId: 'odd', weight: 50, reps: 10 }]),
    ]
    const dist = getMuscleGroupDistribution(sessions, [oddExercise])
    expect(dist.find((d) => d.group === 'push')!.sets).toBe(1)
  })

  it('skips sets for unknown exercise IDs', () => {
    const sessions = [
      makeSession('2026-01-01', [{ exerciseId: 'unknown-exercise', weight: 100, reps: 5 }]),
    ]
    const dist = getMuscleGroupDistribution(sessions, [benchPress])
    expect(dist.every((d) => d.sets === 0)).toBe(true)
  })

  it('percentages sum to 100 when there is data', () => {
    const sessions = [
      makeSession('2026-01-01', [
        { exerciseId: 'bench-press', weight: 100, reps: 5 },
        { exerciseId: 'barbell-row', weight: 80, reps: 8 },
        { exerciseId: 'squat', weight: 120, reps: 6 },
      ]),
    ]
    const dist = getMuscleGroupDistribution(sessions, [benchPress, barbellRow, squat])
    const total = dist.reduce((sum, d) => sum + d.percentage, 0)
    // Allow ±1 for rounding
    expect(total).toBeGreaterThanOrEqual(99)
    expect(total).toBeLessThanOrEqual(101)
  })

  it('returns 0 percentage for all groups when there are no sessions', () => {
    const dist = getMuscleGroupDistribution([], [benchPress])
    expect(dist.every((d) => d.percentage === 0)).toBe(true)
  })

  it('counts multiple sets per session correctly', () => {
    const sessions = [
      makeSession('2026-01-01', [
        { exerciseId: 'bench-press', weight: 100, reps: 5 },
        { exerciseId: 'bench-press', weight: 100, reps: 5 },
        { exerciseId: 'bench-press', weight: 100, reps: 5 },
        { exerciseId: 'barbell-row', weight: 80, reps: 8 },
      ]),
    ]
    const dist = getMuscleGroupDistribution(sessions, [benchPress, barbellRow])
    expect(dist.find((d) => d.group === 'push')!.sets).toBe(3)
    expect(dist.find((d) => d.group === 'pull')!.sets).toBe(1)
  })
})
