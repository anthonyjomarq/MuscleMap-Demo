import { calculatePlates } from '../plateCalculator'

describe('calculatePlates', () => {
  describe('lbs', () => {
    it('returns empty plates for bar weight only (45 lbs)', () => {
      const result = calculatePlates(45, 'lbs')
      expect(result.barWeight).toBe(45)
      expect(result.platesPerSide).toEqual([])
      expect(result.achievableWeight).toBe(45)
    })

    it('calculates plates for 135 lbs (one 45 per side)', () => {
      const result = calculatePlates(135, 'lbs')
      expect(result.barWeight).toBe(45)
      expect(result.platesPerSide).toEqual([{ weight: 45, count: 1 }])
      expect(result.achievableWeight).toBe(135)
    })

    it('calculates plates for 225 lbs (two 45s per side)', () => {
      const result = calculatePlates(225, 'lbs')
      expect(result.platesPerSide).toEqual([{ weight: 45, count: 2 }])
      expect(result.achievableWeight).toBe(225)
    })

    it('calculates mixed plates for 185 lbs', () => {
      const result = calculatePlates(185, 'lbs')
      // 185 - 45 bar = 140 / 2 sides = 70 per side = 45 + 25
      expect(result.platesPerSide).toEqual([
        { weight: 45, count: 1 },
        { weight: 25, count: 1 },
      ])
      expect(result.achievableWeight).toBe(185)
    })

    it('handles weight below bar weight', () => {
      const result = calculatePlates(30, 'lbs')
      expect(result.barWeight).toBe(45)
      expect(result.platesPerSide).toEqual([])
      expect(result.achievableWeight).toBe(45)
    })

    it('handles weight with remainder', () => {
      const result = calculatePlates(46, 'lbs')
      // 46 - 45 = 1, / 2 = 0.5, smallest plate is 2.5 → can't do it
      expect(result.achievableWeight).toBe(45)
      expect(result.remainder).toBe(1)
    })

    it('calculates plates for 50 lbs (2.5 per side)', () => {
      const result = calculatePlates(50, 'lbs')
      expect(result.platesPerSide).toEqual([{ weight: 2.5, count: 1 }])
      expect(result.achievableWeight).toBe(50)
    })
  })

  describe('kg', () => {
    it('returns empty plates for bar weight only (20 kg)', () => {
      const result = calculatePlates(20, 'kg')
      expect(result.barWeight).toBe(20)
      expect(result.platesPerSide).toEqual([])
      expect(result.achievableWeight).toBe(20)
    })

    it('calculates plates for 60 kg', () => {
      const result = calculatePlates(60, 'kg')
      // 60 - 20 = 40 / 2 = 20 per side = one 20 plate
      expect(result.platesPerSide).toEqual([{ weight: 20, count: 1 }])
      expect(result.achievableWeight).toBe(60)
    })

    it('calculates mixed plates for 100 kg', () => {
      const result = calculatePlates(100, 'kg')
      // 100 - 20 = 80 / 2 = 40 per side = 20 + 20 (greedy)
      expect(result.platesPerSide).toEqual([
        { weight: 20, count: 2 },
      ])
      expect(result.achievableWeight).toBe(100)
    })
  })
})
