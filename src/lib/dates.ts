/**
 * Parse a "YYYY-MM-DD" string as local midnight.
 * Using `new Date("2026-03-01")` parses as UTC midnight, which shifts dates
 * by -1 day for users west of UTC. This function avoids that.
 */
export function parseLocalDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function getWeekStart(date: Date = new Date()): Date {
  const d = new Date(date)
  const day = d.getDay()
  const diff = day === 0 ? -6 : 1 - day
  d.setDate(d.getDate() + diff)
  d.setHours(0, 0, 0, 0)
  return d
}

export function toDateString(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function isInCurrentWeek(dateStr: string): boolean {
  const weekStart = getWeekStart()
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekEnd.getDate() + 7)

  const date = parseLocalDate(dateStr)
  return date >= weekStart && date < weekEnd
}

export function formatRelativeDate(dateStr: string): string {
  const today = toDateString(new Date())
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayStr = toDateString(yesterday)

  if (dateStr === today) return 'Today'
  if (dateStr === yesterdayStr) return 'Yesterday'

  const date = parseLocalDate(dateStr)
  return date.toLocaleDateString('en-US', { weekday: 'short' })
}

export function getDayName(dateStr: string): string {
  const date = parseLocalDate(dateStr)
  return date.toLocaleDateString('en-US', { weekday: 'long' })
}
