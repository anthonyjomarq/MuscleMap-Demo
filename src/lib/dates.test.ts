import { getWeekStart, toDateString, formatRelativeDate, getDayName } from './dates'

// Helper to create dates in local timezone
function createLocalDate(year: number, month: number, day: number): Date {
  return new Date(year, month - 1, day, 12, 0, 0)
}

describe('getWeekStart', () => {
  it('returns Monday for a Wednesday', () => {
    const wednesday = createLocalDate(2024, 1, 10) // Wednesday
    const result = getWeekStart(wednesday)
    expect(result.getDay()).toBe(1) // Monday
  })

  it('returns Monday for a Sunday', () => {
    const sunday = createLocalDate(2024, 1, 14) // Sunday
    const result = getWeekStart(sunday)
    expect(result.getDay()).toBe(1) // Monday
  })

  it('returns same day for a Monday', () => {
    const monday = createLocalDate(2024, 1, 8) // Monday
    const result = getWeekStart(monday)
    expect(result.getDay()).toBe(1) // Monday
  })

  it('resets time to midnight', () => {
    const date = createLocalDate(2024, 1, 10)
    const result = getWeekStart(date)
    expect(result.getHours()).toBe(0)
    expect(result.getMinutes()).toBe(0)
    expect(result.getSeconds()).toBe(0)
  })
})

describe('toDateString', () => {
  it('formats date as YYYY-MM-DD', () => {
    const date = new Date('2024-01-15T12:00:00Z')
    expect(toDateString(date)).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it('pads single digit months and days', () => {
    const date = new Date('2024-01-05T12:00:00Z')
    const result = toDateString(date)
    expect(result).toMatch(/\d{4}-0\d-0\d/)
  })
})

describe('formatRelativeDate', () => {
  it('returns "Today" for today\'s date', () => {
    const today = toDateString(new Date())
    expect(formatRelativeDate(today)).toBe('Today')
  })

  it('returns "Yesterday" for yesterday\'s date', () => {
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const yesterdayStr = toDateString(yesterday)
    expect(formatRelativeDate(yesterdayStr)).toBe('Yesterday')
  })

  it('returns weekday name for other dates', () => {
    const lastWeek = new Date()
    lastWeek.setDate(lastWeek.getDate() - 7)
    const result = formatRelativeDate(toDateString(lastWeek))
    expect(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']).toContain(result)
  })
})

describe('getDayName', () => {
  it('returns a valid full weekday name', () => {
    const validDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const date = createLocalDate(2024, 1, 15)
    const result = getDayName(toDateString(date))
    expect(validDays).toContain(result)
  })

  it('returns different names for different dates', () => {
    const date1 = createLocalDate(2024, 1, 10)
    const date2 = createLocalDate(2024, 1, 11)
    const result1 = getDayName(toDateString(date1))
    const result2 = getDayName(toDateString(date2))
    expect(result1).not.toBe(result2)
  })
})
