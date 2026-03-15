import { checkForPR, getBestWeightPR, getBestRepsPR } from '../prDetection'
import { PersonalRecord } from '@/types'

const makePR = (overrides: Partial<PersonalRecord>): PersonalRecord => ({
  id: 'pr-1',
  exerciseId: 'bench-press',
  type: 'weight',
  value: 100,
  reps: 8,
  weight: 100,
  date: '2026-01-01',
  sessionId: 'session-1',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
  ...overrides,
})

describe('checkForPR', () => {
  describe('no existing PRs', () => {
    it('returns weight PR on first valid set', () => {
      const result = checkForPR('bench-press', 100, 8, [])
      expect(result).toEqual({ isPR: true, type: 'weight' })
    })

    it('returns no PR when weight is 0', () => {
      const result = checkForPR('bench-press', 0, 8, [])
      expect(result).toEqual({ isPR: false })
    })

    it('returns no PR when reps is 0', () => {
      const result = checkForPR('bench-press', 100, 0, [])
      expect(result).toEqual({ isPR: false })
    })

    it('ignores PRs for a different exercise', () => {
      const existingPR = makePR({ exerciseId: 'squat', value: 200 })
      const result = checkForPR('bench-press', 100, 8, [existingPR])
      expect(result).toEqual({ isPR: true, type: 'weight' })
    })
  })

  describe('existing weight PR', () => {
    const existing = makePR({ type: 'weight', value: 100, reps: 8, weight: 100 })

    it('detects weight PR when weight is higher and reps are equal', () => {
      const result = checkForPR('bench-press', 105, 8, [existing])
      expect(result).toEqual({ isPR: true, type: 'weight' })
    })

    it('detects weight PR when weight is higher and reps are more', () => {
      const result = checkForPR('bench-press', 105, 10, [existing])
      expect(result).toEqual({ isPR: true, type: 'weight' })
    })

    it('returns no PR when weight is higher but reps are fewer', () => {
      const result = checkForPR('bench-press', 110, 6, [existing])
      expect(result).toEqual({ isPR: false })
    })

    it('returns no PR when weight is the same and reps are the same', () => {
      const result = checkForPR('bench-press', 100, 8, [existing])
      expect(result).toEqual({ isPR: false })
    })

    it('returns no PR when weight is lower', () => {
      const result = checkForPR('bench-press', 90, 10, [existing])
      expect(result).toEqual({ isPR: false })
    })

    it('detects reps PR when weight is the same but reps are more', () => {
      const result = checkForPR('bench-press', 100, 10, [existing])
      expect(result).toEqual({ isPR: true, type: 'reps' })
    })
  })

  describe('existing reps PR (alongside weight PR)', () => {
    // In practice a reps PR is only created after a weight PR already exists.
    // The reps-comparison path activates when weight doesn't beat the weight PR.
    const weightPR = makePR({ id: 'pr-w', type: 'weight', value: 100, reps: 8, weight: 100 })
    const repsPR = makePR({ id: 'pr-r', type: 'reps', value: 12, reps: 12, weight: 80 })
    const both = [weightPR, repsPR]

    it('detects reps PR when reps beat the reps PR at same or higher weight', () => {
      // weight 80 < 100 so weight PR path skipped; falls to repsPR check
      const result = checkForPR('bench-press', 80, 15, both)
      expect(result).toEqual({ isPR: true, type: 'reps' })
    })

    it('returns no PR when reps match the reps PR exactly', () => {
      const result = checkForPR('bench-press', 80, 12, both)
      expect(result).toEqual({ isPR: false })
    })

    it('returns no PR when reps beat the reps PR but weight is lower', () => {
      const result = checkForPR('bench-press', 70, 20, both)
      expect(result).toEqual({ isPR: false })
    })
  })

  describe('both weight and reps PRs exist', () => {
    const weightPR = makePR({ id: 'pr-w', type: 'weight', value: 120, reps: 5, weight: 120 })
    const repsPR = makePR({ id: 'pr-r', type: 'reps', value: 15, reps: 15, weight: 80 })
    const both = [weightPR, repsPR]

    it('detects weight PR when weight exceeds existing at valid reps', () => {
      const result = checkForPR('bench-press', 125, 5, both)
      expect(result).toEqual({ isPR: true, type: 'weight' })
    })

    it('detects reps PR when reps exceed existing at valid weight', () => {
      const result = checkForPR('bench-press', 80, 18, both)
      expect(result).toEqual({ isPR: true, type: 'reps' })
    })

    it('returns no PR when neither threshold is crossed', () => {
      const result = checkForPR('bench-press', 100, 10, both)
      expect(result).toEqual({ isPR: false })
    })
  })
})

describe('getBestWeightPR', () => {
  it('returns the weight PR for the exercise', () => {
    const weightPR = makePR({ type: 'weight', value: 100 })
    const repsPR = makePR({ id: 'pr-2', type: 'reps', value: 15 })
    expect(getBestWeightPR('bench-press', [weightPR, repsPR])).toBe(weightPR)
  })

  it('returns undefined when no weight PR exists', () => {
    const repsPR = makePR({ type: 'reps', value: 15 })
    expect(getBestWeightPR('bench-press', [repsPR])).toBeUndefined()
  })

  it('returns undefined for a different exercise', () => {
    const pr = makePR({ exerciseId: 'squat' })
    expect(getBestWeightPR('bench-press', [pr])).toBeUndefined()
  })
})

describe('getBestRepsPR', () => {
  it('returns the reps PR for the exercise', () => {
    const weightPR = makePR({ type: 'weight', value: 100 })
    const repsPR = makePR({ id: 'pr-2', type: 'reps', value: 15 })
    expect(getBestRepsPR('bench-press', [weightPR, repsPR])).toBe(repsPR)
  })

  it('returns undefined when no reps PR exists', () => {
    const weightPR = makePR({ type: 'weight', value: 100 })
    expect(getBestRepsPR('bench-press', [weightPR])).toBeUndefined()
  })

  it('returns undefined for a different exercise', () => {
    const pr = makePR({ exerciseId: 'squat', type: 'reps' })
    expect(getBestRepsPR('bench-press', [pr])).toBeUndefined()
  })
})
