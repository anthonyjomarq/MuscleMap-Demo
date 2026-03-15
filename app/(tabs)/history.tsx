import { useMemo, useState } from 'react'
import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Clock, ChevronDown, ChevronUp } from 'lucide-react-native'
import { useAppSelector } from '@/store'
import { selectSessionsWithSets } from '@/store/selectors'

import { useStats } from '@/features/progress/hooks/useStats'
import { EXERCISES } from '@/data/exercises'
import { MUSCLES } from '@/data/muscles'
import { WorkoutSessionWithSets } from '@/types'
import { isInCurrentWeek, getWeekStart, parseLocalDate, toDateString } from '@/lib/dates'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import { WorkoutCalendar } from '@/features/workouts/components/WorkoutCalendar'
import { StreakCounter } from '@/features/workouts/components/StreakCounter'
import { CalendarLegend } from '@/features/workouts/components/CalendarLegend'
import { WorkoutDayModal } from '@/features/workouts/components/WorkoutDayModal'

type SectionData = {
  title: string
  data: WorkoutSessionWithSets[]
}

function formatDate(dateStr: string): string {
  const today = toDateString(new Date())
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayStr = toDateString(yesterday)

  if (dateStr === today) return 'Today'
  if (dateStr === yesterdayStr) return 'Yesterday'

  const date = parseLocalDate(dateStr)
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

function isInLastWeek(dateStr: string): boolean {
  const lastWeekStart = getWeekStart()
  lastWeekStart.setDate(lastWeekStart.getDate() - 7)
  const lastWeekEnd = getWeekStart()

  const date = parseLocalDate(dateStr)
  return date >= lastWeekStart && date < lastWeekEnd
}

export default function History() {
  const sessions = useAppSelector(selectSessionsWithSets)
  const weightUnit = useAppSelector((state) => state.settings.weightUnit)
  const { consecutiveWeeks, bestConsecutiveWeeks, currentWeekWorkouts, weeklyTarget, currentTier } = useStats()
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const exerciseMap = useMemo(
    () => new Map(EXERCISES.map((e) => [e.id, e])),
    []
  )

  const handleDayPress = (date: string, setCount: number) => {
    if (setCount > 0) {
      setSelectedDate(date)
    }
  }

  const sections = useMemo(() => {
    const sorted = [...sessions].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    )

    const thisWeek: WorkoutSessionWithSets[] = []
    const lastWeek: WorkoutSessionWithSets[] = []
    const earlier: WorkoutSessionWithSets[] = []

    for (const session of sorted) {
      if (isInCurrentWeek(session.date)) {
        thisWeek.push(session)
      } else if (isInLastWeek(session.date)) {
        lastWeek.push(session)
      } else {
        earlier.push(session)
      }
    }

    const result: SectionData[] = []
    if (thisWeek.length > 0) result.push({ title: 'This Week', data: thisWeek })
    if (lastWeek.length > 0) result.push({ title: 'Last Week', data: lastWeek })
    if (earlier.length > 0) result.push({ title: 'Earlier', data: earlier })

    return result
  }, [sessions])

  const getMusclesWorked = (session: WorkoutSessionWithSets): string[] => {
    const muscles = new Set<string>()
    for (const set of session.sets) {
      const exercise = exerciseMap.get(set.exerciseId)
      if (exercise) {
        for (const muscle of exercise.primaryMuscles) {
          const m = MUSCLES[muscle]
          if (m) muscles.add(m.name)
        }
      }
    }
    return Array.from(muscles)
  }

  const renderSession = ({ item }: { item: WorkoutSessionWithSets }) => {
    const muscles = getMusclesWorked(item)
    const isExpanded = expandedSessionId === item.id

    const groupedSets = item.sets.reduce((acc, set) => {
      if (!acc[set.exerciseId]) {
        acc[set.exerciseId] = []
      }
      acc[set.exerciseId].push(set)
      return acc
    }, {} as Record<string, typeof item.sets>)

    return (
      <Pressable
        style={styles.sessionCard}
        onPress={() => setExpandedSessionId(isExpanded ? null : item.id)}
      >
        <View style={styles.sessionHeader}>
          <Text style={styles.sessionDate}>{formatDate(item.date)}</Text>
          <View style={styles.sessionHeaderRight}>
            <Text style={styles.sessionSets}>
              {item.sets.length} {item.sets.length === 1 ? 'set' : 'sets'}
            </Text>
            {isExpanded ? (
              <ChevronUp size={16} color={colors.text.muted} />
            ) : (
              <ChevronDown size={16} color={colors.text.muted} />
            )}
          </View>
        </View>
        {!isExpanded && muscles.length > 0 && (
          <Text style={styles.sessionMuscles} numberOfLines={1}>
            {muscles.join(' · ')}
          </Text>
        )}
        {isExpanded && (
          <View style={styles.exerciseList}>
            {Object.entries(groupedSets).map(([exerciseId, sets]) => {
              const exercise = exerciseMap.get(exerciseId)
              if (!exercise) return null
              return (
                <View key={exerciseId} style={styles.exerciseItem}>
                  <Text style={styles.exerciseName}>{exercise.name}</Text>
                  {sets.map((set, idx) => (
                    <Text key={set.id} style={styles.setDetail}>
                      Set {idx + 1}: {set.weight}{weightUnit} × {set.reps} reps
                      {set.rpe ? ` @ RPE ${set.rpe}` : ''}
                    </Text>
                  ))}
                </View>
              )
            })}
          </View>
        )}
      </Pressable>
    )
  }

  const renderSection = ({ item }: { item: SectionData }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{item.title}</Text>
      {item.data.map((session) => (
        <View key={session.id}>{renderSession({ item: session })}</View>
      ))}
    </View>
  )

  if (sessions.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.headerPadding}>
          <Text style={styles.header}>History</Text>
        </View>
        <View style={styles.emptyState}>
          <Clock size={48} color={colors.text.muted} strokeWidth={1.5} />
          <Text style={styles.emptyText}>No workouts yet</Text>
          <Text style={styles.emptySubtext}>
            Complete a workout to see it here
          </Text>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={sections}
        renderItem={renderSection}
        keyExtractor={(item) => item.title}
        ListHeaderComponent={
          <View>
            <Text style={styles.header}>History</Text>
            <View style={styles.calendarSection}>
              <StreakCounter
                consecutiveWeeks={consecutiveWeeks}
                bestConsecutiveWeeks={bestConsecutiveWeeks}
                currentWeekWorkouts={currentWeekWorkouts}
                weeklyTarget={weeklyTarget}
                currentTier={currentTier}
              />
              <WorkoutCalendar onDayPress={handleDayPress} />
              <CalendarLegend />
            </View>
          </View>
        }
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      />
      <WorkoutDayModal
        visible={selectedDate !== null}
        date={selectedDate || ''}
        onClose={() => setSelectedDate(null)}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  headerPadding: {
    padding: spacing.md,
  },
  header: {
    color: colors.text.primary,
    fontSize: fontSize.xxl,
    fontWeight: '700',
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingBottom: 100,
  },
  emptyText: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
    marginTop: spacing.sm,
  },
  emptySubtext: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
  calendarSection: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  sessionCard: {
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sessionHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  sessionDate: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  sessionSets: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
  sessionMuscles: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    marginTop: spacing.xs,
  },
  exerciseList: {
    marginTop: spacing.md,
    gap: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  exerciseItem: {
    gap: spacing.xs,
  },
  exerciseName: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  setDetail: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    paddingLeft: spacing.sm,
  },
})
