import { useMemo } from 'react'
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router, useLocalSearchParams } from 'expo-router'
import { ChevronLeft, Clock, Dumbbell, Flame, FileText } from 'lucide-react-native'
import { useAppSelector } from '@/store'
import { selectSessionsWithSets } from '@/store/selectors'
import { EXERCISES } from '@/data/exercises'
import { MUSCLES } from '@/data/muscles'
import { parseLocalDate, toDateString } from '@/lib/dates'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

export default function WorkoutDetail() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const sessions = useAppSelector(selectSessionsWithSets)
  const weightUnit = useAppSelector((state) => state.settings.weightUnit)

  const session = useMemo(() => {
    return sessions.find((s) => s.id === id)
  }, [sessions, id])

  const exerciseMap = useMemo(
    () => new Map(EXERCISES.map((e) => [e.id, e])),
    []
  )

  if (!session) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <ChevronLeft size={24} color={colors.text.primary} />
          </Pressable>
          <Text style={styles.headerTitle}>Workout</Text>
          <View style={styles.backButton} />
        </View>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>Workout not found</Text>
        </View>
      </SafeAreaView>
    )
  }

  const formatDate = (dateStr: string) => {
    const today = toDateString(new Date())
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const yesterdayStr = toDateString(yesterday)

    if (dateStr === today) return 'Today'
    if (dateStr === yesterdayStr) return 'Yesterday'

    return parseLocalDate(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    })
  }

  const groupedSets = useMemo(() => {
    return session.sets.reduce((acc, set) => {
      if (!acc[set.exerciseId]) {
        acc[set.exerciseId] = []
      }
      acc[set.exerciseId].push(set)
      return acc
    }, {} as Record<string, typeof session.sets>)
  }, [session.sets])

  const totalVolume = useMemo(() => {
    return session.sets.reduce((acc, set) => acc + set.weight * set.reps, 0)
  }, [session.sets])

  const musclesWorked = useMemo(() => {
    const muscles = new Set<string>()
    for (const set of session.sets) {
      const exercise = exerciseMap.get(set.exerciseId)
      if (exercise) {
        for (const muscle of exercise.primaryMuscles) {
          muscles.add(MUSCLES[muscle]?.name || muscle)
        }
      }
    }
    return Array.from(muscles)
  }, [session.sets, exerciseMap])

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.text.primary} />
        </Pressable>
        <Text style={styles.headerTitle}>Workout Details</Text>
        <View style={styles.backButton} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Date Header */}
        <Text style={styles.dateText}>{formatDate(session.date)}</Text>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Clock size={20} color={colors.accent} />
            </View>
            <Text style={styles.statValue}>
              {session.duration ? `${Math.round(session.duration / 60)}` : '—'}
            </Text>
            <Text style={styles.statLabel}>minutes</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Dumbbell size={20} color={colors.split.push} />
            </View>
            <Text style={styles.statValue}>{session.sets.length}</Text>
            <Text style={styles.statLabel}>sets</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statIcon}>
              <Flame size={20} color={colors.split.pull} />
            </View>
            <Text style={styles.statValue}>
              {totalVolume > 1000
                ? `${(totalVolume / 1000).toFixed(1)}k`
                : totalVolume.toLocaleString()}
            </Text>
            <Text style={styles.statLabel}>{weightUnit}</Text>
          </View>
        </View>

        {/* Muscles Worked */}
        {musclesWorked.length > 0 && (
          <View style={styles.musclesSection}>
            <Text style={styles.sectionTitle}>Muscles Worked</Text>
            <View style={styles.muscleChips}>
              {musclesWorked.map((muscle) => (
                <View key={muscle} style={styles.muscleChip}>
                  <Text style={styles.muscleChipText}>{muscle}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Note */}
        {session.note && (
          <View style={styles.noteSection}>
            <Text style={styles.sectionTitle}>Note</Text>
            <View style={styles.noteCard}>
              <FileText size={16} color={colors.text.muted} />
              <Text style={styles.noteText}>{session.note}</Text>
            </View>
          </View>
        )}

        {/* Exercises */}
        <View style={styles.exercisesSection}>
          <Text style={styles.sectionTitle}>Exercises</Text>
          {Object.entries(groupedSets).map(([exerciseId, sets]) => {
            const exercise = exerciseMap.get(exerciseId)
            return (
              <View key={exerciseId} style={styles.exerciseCard}>
                <Text style={styles.exerciseName}>
                  {exercise?.name || exerciseId}
                </Text>
                <View style={styles.setsTable}>
                  <View style={styles.setsHeader}>
                    <Text style={styles.setHeaderText}>SET</Text>
                    <Text style={styles.setHeaderText}>{weightUnit.toUpperCase()}</Text>
                    <Text style={styles.setHeaderText}>REPS</Text>
                  </View>
                  {sets.map((set, idx) => (
                    <View key={set.id} style={styles.setRow}>
                      <Text style={styles.setNumber}>{idx + 1}</Text>
                      <Text style={styles.setValue}>{set.weight}</Text>
                      <Text style={styles.setValue}>{set.reps}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    gap: spacing.lg,
    paddingBottom: 100,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: colors.text.muted,
    fontSize: fontSize.md,
  },
  dateText: {
    color: colors.text.primary,
    fontSize: fontSize.xl,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: 'center',
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.bg.tertiary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    color: colors.text.primary,
    fontSize: fontSize.xl,
    fontWeight: '700',
  },
  statLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
  },
  musclesSection: {
    gap: spacing.sm,
  },
  sectionTitle: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  muscleChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  muscleChip: {
    backgroundColor: colors.accent + '20',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
  },
  muscleChipText: {
    color: colors.accent,
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  noteSection: {
    gap: spacing.sm,
  },
  noteCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  noteText: {
    flex: 1,
    color: colors.text.secondary,
    fontSize: fontSize.sm,
    lineHeight: 20,
  },
  exercisesSection: {
    gap: spacing.sm,
  },
  exerciseCard: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  exerciseName: {
    color: colors.accent,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  setsTable: {
    gap: spacing.xs,
  },
  setsHeader: {
    flexDirection: 'row',
    paddingVertical: spacing.xs,
  },
  setHeaderText: {
    flex: 1,
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textAlign: 'center',
  },
  setRow: {
    flexDirection: 'row',
    paddingVertical: spacing.sm,
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.sm,
    marginBottom: spacing.xs,
  },
  setNumber: {
    flex: 1,
    color: colors.text.muted,
    fontSize: fontSize.md,
    fontWeight: '600',
    textAlign: 'center',
  },
  setValue: {
    flex: 1,
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
    textAlign: 'center',
  },
})
