import { getIntensityColor, INTENSITY_GRADIENT } from '../intensity'

describe('getIntensityColor', () => {
  it('returns none color for 0 intensity', () => {
    expect(getIntensityColor(0)).toBe(INTENSITY_GRADIENT[0])
  })

  it('returns low color for intensity 1-19', () => {
    expect(getIntensityColor(1)).toBe(INTENSITY_GRADIENT[20])
    expect(getIntensityColor(10)).toBe(INTENSITY_GRADIENT[20])
    expect(getIntensityColor(19)).toBe(INTENSITY_GRADIENT[20])
  })

  it('returns medium color for intensity 20-39', () => {
    expect(getIntensityColor(20)).toBe(INTENSITY_GRADIENT[40])
    expect(getIntensityColor(30)).toBe(INTENSITY_GRADIENT[40])
    expect(getIntensityColor(39)).toBe(INTENSITY_GRADIENT[40])
  })

  it('returns high color for intensity 40-59', () => {
    expect(getIntensityColor(40)).toBe(INTENSITY_GRADIENT[60])
    expect(getIntensityColor(50)).toBe(INTENSITY_GRADIENT[60])
    expect(getIntensityColor(59)).toBe(INTENSITY_GRADIENT[60])
  })

  it('returns higher color for intensity 60-79', () => {
    expect(getIntensityColor(60)).toBe(INTENSITY_GRADIENT[80])
    expect(getIntensityColor(70)).toBe(INTENSITY_GRADIENT[80])
    expect(getIntensityColor(79)).toBe(INTENSITY_GRADIENT[80])
  })

  it('returns max color for intensity 80+', () => {
    expect(getIntensityColor(80)).toBe(INTENSITY_GRADIENT[100])
    expect(getIntensityColor(90)).toBe(INTENSITY_GRADIENT[100])
    expect(getIntensityColor(100)).toBe(INTENSITY_GRADIENT[100])
  })

  it('handles edge cases correctly', () => {
    // Boundary values
    expect(getIntensityColor(0)).toBe(INTENSITY_GRADIENT[0])
    expect(getIntensityColor(20)).toBe(INTENSITY_GRADIENT[40])
    expect(getIntensityColor(40)).toBe(INTENSITY_GRADIENT[60])
    expect(getIntensityColor(60)).toBe(INTENSITY_GRADIENT[80])
    expect(getIntensityColor(80)).toBe(INTENSITY_GRADIENT[100])
  })

  it('handles values above 100', () => {
    expect(getIntensityColor(150)).toBe(INTENSITY_GRADIENT[100])
  })
})

describe('INTENSITY_GRADIENT', () => {
  it('has all required intensity levels', () => {
    expect(INTENSITY_GRADIENT).toHaveProperty('0')
    expect(INTENSITY_GRADIENT).toHaveProperty('20')
    expect(INTENSITY_GRADIENT).toHaveProperty('40')
    expect(INTENSITY_GRADIENT).toHaveProperty('60')
    expect(INTENSITY_GRADIENT).toHaveProperty('80')
    expect(INTENSITY_GRADIENT).toHaveProperty('100')
  })

  it('all values are valid color strings', () => {
    Object.values(INTENSITY_GRADIENT).forEach(color => {
      expect(typeof color).toBe('string')
      expect(color.length).toBeGreaterThan(0)
    })
  })
})
