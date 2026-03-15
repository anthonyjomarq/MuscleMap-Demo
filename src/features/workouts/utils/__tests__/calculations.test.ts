import { getHeatLevel, calculateBalanceScore, calculateRank } from '../calculations'
import { MuscleVolume } from '@/types'

describe('getHeatLevel', () => {
  it('returns 0 for no sets', () => {
    expect(getHeatLevel(0)).toBe(0)
  })

  it('returns 1 for 1-4 sets', () => {
    expect(getHeatLevel(1)).toBe(1)
    expect(getHeatLevel(4)).toBe(1)
  })

  it('returns 2 for 5-8 sets', () => {
    expect(getHeatLevel(5)).toBe(2)
    expect(getHeatLevel(8)).toBe(2)
  })

  it('returns 3 for 9-12 sets', () => {
    expect(getHeatLevel(9)).toBe(3)
    expect(getHeatLevel(12)).toBe(3)
  })

  it('returns 4 for 13-16 sets', () => {
    expect(getHeatLevel(13)).toBe(4)
    expect(getHeatLevel(16)).toBe(4)
  })

  it('returns 5 for 17+ sets', () => {
    expect(getHeatLevel(17)).toBe(5)
    expect(getHeatLevel(100)).toBe(5)
  })
})

describe('calculateBalanceScore', () => {
  it('returns 0 for empty volumes', () => {
    expect(calculateBalanceScore([])).toBe(0)
  })

  it('returns 0 when all sets are 0', () => {
    const volumes: MuscleVolume[] = [
      { muscle: 'chest', sets: 0, heatLevel: 0 },
      { muscle: 'lats', sets: 0, heatLevel: 0 },
    ]
    expect(calculateBalanceScore(volumes)).toBe(0)
  })

  it('returns 100 for perfectly balanced volumes', () => {
    const volumes: MuscleVolume[] = [
      { muscle: 'chest', sets: 10, heatLevel: 3 },
      { muscle: 'lats', sets: 10, heatLevel: 3 },
      { muscle: 'frontDelts', sets: 10, heatLevel: 3 },
    ]
    expect(calculateBalanceScore(volumes)).toBe(100)
  })

  it('returns lower score for imbalanced volumes', () => {
    const balanced: MuscleVolume[] = [
      { muscle: 'chest', sets: 10, heatLevel: 3 },
      { muscle: 'lats', sets: 10, heatLevel: 3 },
    ]
    const imbalanced: MuscleVolume[] = [
      { muscle: 'chest', sets: 20, heatLevel: 5 },
      { muscle: 'lats', sets: 5, heatLevel: 2 },
    ]
    expect(calculateBalanceScore(imbalanced)).toBeLessThan(calculateBalanceScore(balanced))
  })

  it('clamps score between 0 and 100', () => {
    const extreme: MuscleVolume[] = [
      { muscle: 'chest', sets: 100, heatLevel: 5 },
      { muscle: 'lats', sets: 1, heatLevel: 1 },
    ]
    const score = calculateBalanceScore(extreme)
    expect(score).toBeGreaterThanOrEqual(0)
    expect(score).toBeLessThanOrEqual(100)
  })
})

describe('calculateRank', () => {
  it('returns novice for 0 sessions', () => {
    expect(calculateRank(0, 100)).toBe('novice')
  })

  it('returns warrior for ~3 sessions', () => {
    expect(calculateRank(3, 100)).toBe('warrior')
  })

  it('returns gladiator for ~9 sessions', () => {
    expect(calculateRank(9, 100)).toBe('gladiator')
  })

  it('returns champion for ~20 sessions', () => {
    expect(calculateRank(20, 100)).toBe('champion')
  })

  it('returns titan for ~40 sessions', () => {
    expect(calculateRank(40, 100)).toBe('titan')
  })

  it('returns conqueror for ~70 sessions', () => {
    expect(calculateRank(70, 100)).toBe('conqueror')
  })

  it('returns legend for ~115 sessions', () => {
    expect(calculateRank(115, 100)).toBe('legend')
  })

  it('returns immortal for ~200 sessions', () => {
    expect(calculateRank(200, 100)).toBe('immortal')
  })

  it('progression is monotonic', () => {
    const ranks = ['novice', 'warrior', 'gladiator', 'champion', 'titan', 'conqueror', 'legend', 'immortal']
    let lastRankIndex = -1

    for (let sessions = 0; sessions <= 250; sessions += 10) {
      const rank = calculateRank(sessions, 100)
      const rankIndex = ranks.indexOf(rank)
      expect(rankIndex).toBeGreaterThanOrEqual(lastRankIndex)
      lastRankIndex = rankIndex
    }
  })
})
