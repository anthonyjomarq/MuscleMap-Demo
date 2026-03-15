import { View, Text, StyleSheet } from 'react-native'
import { useAppSelector } from '@/store'
import { selectSessionsArray } from '@/store/selectors'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export function WeeklySummary() {
  const sessions = useAppSelector(selectSessionsArray)

  // Get the start of the current week (Monday)
  const now = new Date()
  const dayOfWeek = now.getDay()
  const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek
  const monday = new Date(now)
  monday.setDate(now.getDate() + mondayOffset)
  monday.setHours(0, 0, 0, 0)

  // Check which days have workouts this week
  const workoutDays = new Set<number>()

  // Format Monday as YYYY-MM-DD for comparison (avoids timezone issues)
  const mondayStr = `${monday.getFullYear()}-${String(monday.getMonth() + 1).padStart(2, '0')}-${String(monday.getDate()).padStart(2, '0')}`

  sessions.forEach((session) => {
    // session.date is already in YYYY-MM-DD format, compare strings directly
    if (session.date >= mondayStr) {
      // Parse the date parts to get the day of week
      const [year, month, day] = session.date.split('-').map(Number)
      const sessionDate = new Date(year, month - 1, day)
      const dayIndex = sessionDate.getDay()
      // Convert Sunday (0) to 6, Monday (1) to 0, etc.
      const normalizedIndex = dayIndex === 0 ? 6 : dayIndex - 1
      workoutDays.add(normalizedIndex)
    }
  })

  // Get today's index
  const todayIndex = dayOfWeek === 0 ? 6 : dayOfWeek - 1

  return (
    <View style={styles.container}>
      <View style={styles.daysRow}>
        {DAYS.map((day, index) => {
          const hasWorkout = workoutDays.has(index)
          const isToday = index === todayIndex
          const isPast = index < todayIndex

          return (
            <View key={day} style={styles.dayColumn}>
              <Text style={[styles.dayLabel, isToday && styles.dayLabelToday]}>{day}</Text>
              <View
                style={[
                  styles.dayDot,
                  hasWorkout && styles.dayDotActive,
                  isToday && !hasWorkout && styles.dayDotToday,
                  isPast && !hasWorkout && styles.dayDotMissed,
                ]}
              />
            </View>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayColumn: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  dayLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '500',
  },
  dayLabelToday: {
    color: colors.accent,
    fontWeight: '600',
  },
  dayDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.bg.tertiary,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  dayDotActive: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  dayDotToday: {
    borderColor: colors.accent,
    backgroundColor: colors.bg.tertiary,
  },
  dayDotMissed: {
    backgroundColor: colors.bg.tertiary,
    opacity: 0.5,
  },
})
