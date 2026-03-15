import { useState, useMemo } from 'react'
import { View, Text, StyleSheet, Pressable, LayoutChangeEvent } from 'react-native'
import { useAppSelector } from '@/store'
import { selectSessionsWithSets } from '@/store/selectors'
import { getCalendarDates, getWorkoutDaysMap } from '../utils/streakCalculations'
import { parseLocalDate } from '@/lib/dates'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import Animated, { FadeIn } from 'react-native-reanimated'

type Props = {
  onDayPress?: (date: string, workoutCount: number) => void
  weeksToShow?: number
  showLegend?: boolean
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function WorkoutCalendar({ onDayPress, weeksToShow = 12, showLegend = true }: Props) {
  const sessions = useAppSelector(selectSessionsWithSets)
  const dates = getCalendarDates(weeksToShow)
  const [containerWidth, setContainerWidth] = useState(0)

  const startDate = parseLocalDate(dates[0])
  const endDate = parseLocalDate(dates[dates.length - 1])
  const workoutMap = getWorkoutDaysMap(sessions, startDate, endDate)

  const weeks: string[][] = useMemo(() => {
    const result: string[][] = []
    for (let i = 0; i < dates.length; i += 7) {
      result.push(dates.slice(i, i + 7))
    }
    return result
  }, [dates])

  // Calculate all dimensions based on container width
  const dimensions = useMemo(() => {
    if (containerWidth === 0) {
      return { cellSize: 0, gap: 0, dayLabelWidth: 0, ready: false }
    }

    const numWeeks = weeks.length
    const padding = spacing.md * 2
    const availableWidth = containerWidth - padding

    // Day label width is proportional to available space (roughly 10% of available width, min 28, max 36)
    const dayLabelWidth = Math.min(36, Math.max(28, Math.floor(availableWidth * 0.1)))

    // Gap between day labels and grid
    const labelGap = spacing.xs

    // Width available for the calendar grid
    const gridWidth = availableWidth - dayLabelWidth - labelGap

    // Gap between cells (proportional to cell size, but constrained)
    const baseGap = Math.max(2, Math.min(4, Math.floor(gridWidth / numWeeks / 6)))

    // Total gaps in grid
    const totalGaps = (numWeeks - 1) * baseGap

    // Cell size
    const cellSize = Math.floor((gridWidth - totalGaps) / numWeeks)

    return {
      cellSize,
      gap: baseGap,
      dayLabelWidth,
      labelGap,
      gridWidth,
      ready: true as const,
    }
  }, [containerWidth, weeks.length])

  // GitHub-style 3-level intensity based on workout count per day
  // Uses brighter colors to celebrate any workout effort
  const getIntensityColor = (workoutCount: number, isToday: boolean): string => {
    if (workoutCount === 0) return colors.calendar.empty
    // Today with workout gets extra bright color for celebration
    if (isToday && workoutCount > 0) return colors.calendar.todayActive
    if (workoutCount === 1) return colors.calendar.level1
    return colors.calendar.level2
  }

  // Get month labels for weeks
  const monthLabels = useMemo(() => {
    const labels: { label: string; weekIndex: number }[] = []
    weeks.forEach((week, weekIndex) => {
      const firstDayOfWeek = week[0]
      const date = parseLocalDate(firstDayOfWeek)
      const dayOfMonth = date.getDate()
      if (dayOfMonth <= 7) {
        labels.push({ label: MONTH_NAMES[date.getMonth()], weekIndex })
      }
    })
    return labels
  }, [weeks])

  const handleLayout = (event: LayoutChangeEvent) => {
    const width = event.nativeEvent.layout.width
    if (width !== containerWidth) {
      setContainerWidth(width)
    }
  }

  if (!dimensions.ready) {
    return <View style={styles.container} onLayout={handleLayout} />
  }

  const { cellSize, gap, dayLabelWidth, labelGap } = dimensions as {
    cellSize: number
    gap: number
    dayLabelWidth: number
    labelGap: number
    gridWidth: number
    ready: true
  }

  return (
    <View style={styles.container} onLayout={handleLayout}>
      {/* Month labels row */}
      <View style={styles.monthLabelsRow}>
        <View style={{ width: dayLabelWidth + labelGap }} />
        <View style={[styles.monthLabelsContainer, { gap }]}>
          {weeks.map((_, weekIndex) => {
            const monthLabel = monthLabels.find(m => m.weekIndex === weekIndex)
            return (
              <View
                key={weekIndex}
                style={{ width: cellSize, alignItems: 'flex-start' }}
              >
                {monthLabel && (
                  <Text style={styles.monthLabel} numberOfLines={1}>
                    {monthLabel.label}
                  </Text>
                )}
              </View>
            )
          })}
        </View>
      </View>

      {/* Calendar grid with day labels */}
      <View style={styles.calendarWithLabels}>
        {/* Day of week labels - aligned to cell centers */}
        <View style={[styles.dayLabels, { width: dayLabelWidth, gap }]}>
          {DAY_NAMES.map((day) => (
            <View
              key={day}
              style={{
                height: cellSize,
                justifyContent: 'center',
              }}
            >
              <Text style={styles.dayLabel} numberOfLines={1}>
                {day}
              </Text>
            </View>
          ))}
        </View>

        {/* Spacer between labels and grid */}
        <View style={{ width: labelGap }} />

        {/* Calendar grid */}
        <View style={[styles.calendar, { gap }]}>
          {weeks.map((week, weekIndex) => (
            <View key={weekIndex} style={[styles.weekColumn, { width: cellSize, gap }]}>
              {week.map((date, dayIndex) => {
                const workoutData = workoutMap.get(date)
                const workoutCount = workoutData?.workoutCount || 0
                // Use local date to avoid timezone issues
                const now = new Date()
                const todayLocal = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
                const isToday = date === todayLocal
                const delay = weekIndex * 7 + dayIndex

                return (
                  <Animated.View
                    key={date}
                    entering={FadeIn.duration(200).delay(delay * 5)}
                  >
                    <Pressable
                      onPress={() => onDayPress?.(date, workoutCount)}
                      style={[
                        styles.day,
                        {
                          width: cellSize,
                          height: cellSize,
                          borderRadius: Math.max(2, Math.floor(cellSize / 5)),
                          backgroundColor: getIntensityColor(workoutCount, isToday),
                        },
                        isToday && styles.dayToday,
                        isToday && workoutCount > 0 && styles.dayTodayActive,
                      ]}
                      accessibilityLabel={`${parseLocalDate(date).toLocaleDateString()}, ${workoutCount} workout${workoutCount !== 1 ? 's' : ''}`}
                      accessibilityRole="button"
                    />
                  </Animated.View>
                )
              })}
            </View>
          ))}
        </View>
      </View>

      {showLegend && (
        <View style={styles.legend}>
          <Text style={styles.legendLabel}>Less</Text>
          <View style={[styles.legendBox, { backgroundColor: colors.calendar.empty }]} />
          <View style={[styles.legendBox, { backgroundColor: colors.calendar.level1 }]} />
          <View style={[styles.legendBox, { backgroundColor: colors.calendar.level2 }]} />
          <Text style={styles.legendLabel}>More</Text>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 150,
  },
  monthLabelsRow: {
    flexDirection: 'row',
  },
  monthLabelsContainer: {
    flexDirection: 'row',
  },
  monthLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xxs,
    fontWeight: '500',
  },
  calendarWithLabels: {
    flexDirection: 'row',
  },
  dayLabels: {
    justifyContent: 'flex-start',
  },
  dayLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xxs,
    fontWeight: '500',
  },
  calendar: {
    flexDirection: 'row',
  },
  weekColumn: {
    flexDirection: 'column',
  },
  day: {
    // Size set dynamically
  },
  dayToday: {
    borderWidth: 2,
    borderColor: colors.accent,
  },
  dayTodayActive: {
    borderColor: colors.success,
    shadowColor: colors.success,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
    elevation: 4,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
    marginTop: spacing.xs,
  },
  legendBox: {
    width: 12,
    height: 12,
    borderRadius: 2,
  },
  legendLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xxs,
  },
})
