import { useState, useCallback } from 'react'
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import { Dumbbell, Play, ChevronRight } from 'lucide-react-native'
import { useAppSelector, useAppDispatch } from '@/store'
import { selectSessionsWithSets } from '@/store/selectors'
import { StartWorkoutSheet } from '@/features/workouts/components/StartWorkoutSheet'
import { ActiveWorkout } from '@/features/workouts/components/ActiveWorkout'
import { parseLocalDate } from '@/lib/dates'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import type { WorkoutSessionWithSets } from '@/domain/types'

export default function Workouts() {
  const sessions = useAppSelector(selectSessionsWithSets)
  const activeWorkout = useAppSelector((state) => state.workout.activeWorkout)
  const dispatch = useAppDispatch()
  const [sheetVisible, setSheetVisible] = useState(false)

  // FIX 1: useActiveWorkout now hydrates from Redux directly — no conversion here
  // FIX 4: clearActiveWorkout is dispatched inside useActiveWorkout, not here
  const handleFinish = useCallback(() => {}, [])
  const handleDiscard = useCallback(() => {}, [])

  if (activeWorkout) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <ActiveWorkout
          onFinish={handleFinish}
          onDiscard={handleDiscard}
          workoutName={activeWorkout.title}
        />
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.header}>Log Workout</Text>

        <Pressable
          style={({ pressed }) => [styles.startButton, pressed && styles.startButtonPressed]}
          onPress={() => setSheetVisible(true)}
        >
          <Text style={styles.startButtonText}>Start Workout</Text>
          <ChevronRight size={18} color={colors.accent} />
        </Pressable>

        <RecentWorkouts sessions={sessions} />
      </ScrollView>

      <StartWorkoutSheet
        visible={sheetVisible}
        onClose={() => setSheetVisible(false)}
      />
    </SafeAreaView>
  )
}

interface RecentWorkoutsProps {
  sessions: WorkoutSessionWithSets[]
}

function RecentWorkouts({ sessions }: RecentWorkoutsProps) {
  const recentSessions = [...sessions]
    .sort((a, b) => (b.date > a.date ? 1 : -1))
    .slice(0, 3)

  if (recentSessions.length === 0) {
    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Workouts</Text>
        <View style={styles.emptyState}>
          <Dumbbell size={48} color={colors.text.muted} />
          <Text style={styles.emptyStateText}>No workouts yet</Text>
          <Text style={styles.emptyStateSubtext}>
            Start your first workout to track your progress
          </Text>
        </View>
      </View>
    )
  }

  const formatDate = (dateStr: string): string => {
    const date = parseLocalDate(dateStr)
    const now = new Date()
    now.setHours(0, 0, 0, 0)
    date.setHours(0, 0, 0, 0)
    const diff = now.getTime() - date.getTime()
    const days = Math.round(diff / (1000 * 60 * 60 * 24))

    if (days === 0) return 'Today'
    if (days === 1) return 'Yesterday'
    if (days < 7) return `${days} days ago`
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Recent Workouts</Text>
      {recentSessions.map((session) => (
        <Pressable
          key={session.id}
          style={styles.recentItem}
          onPress={() => router.push(`/workout/${session.id}`)}
        >
          <View style={styles.recentContent}>
            <Text style={styles.recentDate}>{formatDate(session.date)}</Text>
            <Text style={styles.recentStats}>
              {session.sets.length} sets • {Math.round(session.duration / 60)} min
            </Text>
          </View>
          <View style={styles.repeatButton}>
            <Play size={16} color={colors.accent} />
          </View>
        </Pressable>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    paddingBottom: 120,
    gap: spacing.lg,
  },
  header: {
    color: colors.text.primary,
    fontSize: fontSize.xxl,
    fontWeight: '700',
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.accent + '60',
  },
  startButtonPressed: {
    backgroundColor: colors.bg.tertiary,
  },
  startButtonText: {
    flex: 1,
    color: colors.accent,
    fontSize: fontSize.md,
    fontWeight: '600',
    textAlign: 'center',
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  recentContent: {
    flex: 1,
  },
  recentDate: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '500',
  },
  recentStats: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    marginTop: 2,
  },
  repeatButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.accent + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    gap: spacing.sm,
  },
  emptyStateText: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
    marginTop: spacing.sm,
  },
  emptyStateSubtext: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    textAlign: 'center',
  },
})
