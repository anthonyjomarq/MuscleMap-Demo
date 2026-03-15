import { getExerciseHistory } from '../exerciseHistory'
import { WorkoutSessionWithSets } from '@/types'

const createSession = (
  id: string,
  date: string,
  sets: Array<{ exerciseId: string; weight: number; reps: number; rpe?: number }>
): WorkoutSessionWithSets => ({
  id,
  date,
  sets: sets.map((s, i) => ({ id: `set-${id}-${i}`, sessionId: id, createdAt: '', updatedAt: '', ...s })),
  duration: 60,
  createdAt: '',
  updatedAt: '',
})

describe('getExerciseHistory', () => {
  it('returns empty array for no sessions', () => {
    expect(getExerciseHistory('bench-press', [])).toEqual([])
  })

  it('returns empty array when exercise not found in any session', () => {
    const sessions = [
      createSession('s1', '2024-01-15', [
        { exerciseId: 'squat', weight: 200, reps: 5 },
      ]),
    ]
    expect(getExerciseHistory('bench-press', sessions)).toEqual([])
  })

  it('returns single entry when exercise appears in one session', () => {
    const sessions = [
      createSession('s1', '2024-01-15', [
        { exerciseId: 'bench-press', weight: 135, reps: 8 },
      ]),
    ]
    const result = getExerciseHistory('bench-press', sessions)
    expect(result).toHaveLength(1)
    expect(result[0].date).toBe('2024-01-15')
    expect(result[0].sessionId).toBe('s1')
    expect(result[0].sets).toEqual([{ weight: 135, reps: 8, rpe: undefined }])
  })

  it('returns entries in reverse chronological order (most recent first)', () => {
    const sessions = [
      createSession('s1', '2024-01-10', [
        { exerciseId: 'bench-press', weight: 125, reps: 8 },
      ]),
      createSession('s2', '2024-01-15', [
        { exerciseId: 'bench-press', weight: 135, reps: 8 },
      ]),
      createSession('s3', '2024-01-20', [
        { exerciseId: 'bench-press', weight: 145, reps: 6 },
      ]),
    ]
    const result = getExerciseHistory('bench-press', sessions)
    expect(result[0].date).toBe('2024-01-20')
    expect(result[1].date).toBe('2024-01-15')
    expect(result[2].date).toBe('2024-01-10')
  })

  it('limits to 5 entries by default', () => {
    const sessions = Array.from({ length: 8 }, (_, i) =>
      createSession(`s${i}`, `2024-01-${String(i + 10).padStart(2, '0')}`, [
        { exerciseId: 'bench-press', weight: 100 + i * 5, reps: 8 },
      ])
    )
    const result = getExerciseHistory('bench-press', sessions)
    expect(result).toHaveLength(5)
  })

  it('respects custom limit parameter', () => {
    const sessions = Array.from({ length: 8 }, (_, i) =>
      createSession(`s${i}`, `2024-01-${String(i + 10).padStart(2, '0')}`, [
        { exerciseId: 'bench-press', weight: 100 + i * 5, reps: 8 },
      ])
    )
    expect(getExerciseHistory('bench-press', sessions, 3)).toHaveLength(3)
    expect(getExerciseHistory('bench-press', sessions, 10)).toHaveLength(8)
  })

  it('extracts weight, reps, and rpe from sets', () => {
    const sessions = [
      createSession('s1', '2024-01-15', [
        { exerciseId: 'bench-press', weight: 135, reps: 8, rpe: 7 },
      ]),
    ]
    const result = getExerciseHistory('bench-press', sessions)
    expect(result[0].sets[0]).toEqual({ weight: 135, reps: 8, rpe: 7 })
  })

  it('groups multiple sets per session into one entry', () => {
    const sessions = [
      createSession('s1', '2024-01-15', [
        { exerciseId: 'bench-press', weight: 135, reps: 8 },
        { exerciseId: 'bench-press', weight: 145, reps: 6 },
        { exerciseId: 'bench-press', weight: 155, reps: 4 },
      ]),
    ]
    const result = getExerciseHistory('bench-press', sessions)
    expect(result).toHaveLength(1)
    expect(result[0].sets).toHaveLength(3)
    expect(result[0].sets[0].weight).toBe(135)
    expect(result[0].sets[2].weight).toBe(155)
  })

  it('ignores sessions that do not contain the target exercise', () => {
    const sessions = [
      createSession('s1', '2024-01-10', [
        { exerciseId: 'squat', weight: 200, reps: 5 },
      ]),
      createSession('s2', '2024-01-15', [
        { exerciseId: 'bench-press', weight: 135, reps: 8 },
      ]),
      createSession('s3', '2024-01-20', [
        { exerciseId: 'deadlift', weight: 300, reps: 3 },
      ]),
    ]
    const result = getExerciseHistory('bench-press', sessions)
    expect(result).toHaveLength(1)
    expect(result[0].sessionId).toBe('s2')
  })

  it('handles mixed exercises in a session', () => {
    const sessions = [
      createSession('s1', '2024-01-15', [
        { exerciseId: 'bench-press', weight: 135, reps: 8 },
        { exerciseId: 'squat', weight: 200, reps: 5 },
        { exerciseId: 'bench-press', weight: 145, reps: 6 },
      ]),
    ]
    const result = getExerciseHistory('bench-press', sessions)
    expect(result).toHaveLength(1)
    expect(result[0].sets).toHaveLength(2)
    expect(result[0].sets[0].weight).toBe(135)
    expect(result[0].sets[1].weight).toBe(145)
  })
})
