import { View, Text, ScrollView, StyleSheet } from 'react-native'
import { useAppSelector } from '@/store'
import { selectSessionsWithSets } from '@/store/selectors'
import { EXERCISES } from '@/data/exercises'
import { getAnatomyMuscleIds } from '../utils/muscleMappings'
import { getIntensityColor } from '../utils/intensity'
import { parseLocalDate } from '@/lib/dates'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

type MuscleGroupData = {
  groupName: string
  totalSets: number
  totalVolume: number
  lastTrained: string | null
  exercises: Set<string>
  intensity: number
}

const MUSCLE_GROUP_MAP: Record<string, string[]> = {
  'Chest': ['front-pec-upper-left', 'front-pec-upper-right', 'front-pec-mid', 'front-pec-lower'],
  'Shoulders': ['front-deltoid-left', 'front-deltoid-right', 'back-rear-delt-left', 'back-rear-delt-right'],
  'Biceps': ['front-biceps'],
  'Triceps': ['front-triceps', 'front-triceps-2', 'back-triceps-left', 'back-triceps-right'],
  'Forearms': ['front-forearm-left', 'front-forearm-right', 'back-forearm', 'back-forearm-right'],
  'Back': ['back-upper-back', 'back-mid-back', 'back-lower-back'],
  'Traps': ['front-trapezius', 'back-trapezius'],
  'Lats': ['back-upper-back', 'back-mid-back'],
  'Abs': ['front-abs'],
  'Obliques': ['front-obliques', 'front-obliques-2'],
  'Glutes': ['back-glutes', 'back-glutes-2', 'back-glutes-right'],
  'Quads': ['front-quad-center', 'front-quad-outer', 'front-quad-inner'],
  'Hamstrings': ['back-hamstrings-left', 'back-hamstrings-right'],
  'Calves': ['back-calves-left', 'back-calves-right', 'front-tibialis-left', 'front-tibialis-right'],
}

function getRelativeTime(date: Date): string {
  const now = Date.now()
  const diff = now - date.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days}d ago`
  if (days < 30) return `${Math.floor(days / 7)}w ago`
  return `${Math.floor(days / 30)}mo ago`
}

function formatVolume(volume: number): string {
  if (volume >= 1000000) return `${(volume / 1000000).toFixed(1)}M`
  if (volume >= 1000) return `${(volume / 1000).toFixed(1)}K`
  return Math.round(volume).toString()
}

export function MuscleBreakdown() {
  const sessions = useAppSelector(selectSessionsWithSets)
  const weightUnit = useAppSelector((state) => state.settings.weightUnit)

  const now = Date.now()
  const monthMs = 30 * 24 * 60 * 60 * 1000
  const recentSessions = sessions.filter((session) => {
    const sessionDate = parseLocalDate(session.date).getTime()
    return now - sessionDate <= monthMs
  })

  const muscleGroupData = new Map<string, MuscleGroupData>()
  const muscleVolume: Record<string, number> = {}
  let maxVolume = 0
  const exerciseMap = new Map(EXERCISES.map((e) => [e.id, e]))

  recentSessions.forEach((session) => {
    session.sets.forEach((set) => {
      const exercise = exerciseMap.get(set.exerciseId)
      if (!exercise) return

      const weight = set.weight ?? 0
      const reps = set.reps ?? 0
      const volume = weight * reps
      if (!isFinite(volume) || volume <= 0) return
      const sessionDate = parseLocalDate(session.date)

      const processMuscles = (exerciseMuscles: string[], multiplier: number) => {
        exerciseMuscles.forEach((exerciseMuscle) => {
          const anatomyMuscles = getAnatomyMuscleIds(exerciseMuscle)
          anatomyMuscles.forEach((anatomyMuscleId) => {
            const adjustedVolume = volume * multiplier
            muscleVolume[anatomyMuscleId] = (muscleVolume[anatomyMuscleId] || 0) + adjustedVolume
            maxVolume = Math.max(maxVolume, muscleVolume[anatomyMuscleId])
          })
        })
      }

      processMuscles(exercise.primaryMuscles, 1.0)
      processMuscles(exercise.secondaryMuscles, 0.4)
    })
  })

  Object.entries(MUSCLE_GROUP_MAP).forEach(([groupName, muscleIds]) => {
    let groupVolume = 0
    let groupSets = 0
    let lastTrainedDate: string | null = null
    const groupExercises = new Set<string>()

    recentSessions.forEach((session) => {
      session.sets.forEach((set) => {
        const exercise = EXERCISES.find((e) => e.id === set.exerciseId)
        if (!exercise) return

        const allExerciseMuscles = [
          ...exercise.primaryMuscles.flatMap(getAnatomyMuscleIds),
          ...exercise.secondaryMuscles.flatMap(getAnatomyMuscleIds),
        ]

        const hasOverlap = allExerciseMuscles.some((m) => muscleIds.includes(m))
        if (hasOverlap) {
          const isPrimary = exercise.primaryMuscles.some((em) =>
            getAnatomyMuscleIds(em).some((m) => muscleIds.includes(m))
          )
          const multiplier = isPrimary ? 1.0 : 0.4
          groupVolume += set.weight * set.reps * multiplier
          groupSets += 1
          groupExercises.add(exercise.name)

          const sessionDate = parseLocalDate(session.date)
          if (!lastTrainedDate || sessionDate > new Date(lastTrainedDate)) {
            lastTrainedDate = session.date
          }
        }
      })
    })

    if (groupSets > 0) {
      const avgIntensity = muscleIds.reduce((sum, id) => sum + (muscleVolume[id] || 0), 0) / muscleIds.length
      const intensity = maxVolume > 0 ? (avgIntensity / maxVolume) * 100 : 0

      muscleGroupData.set(groupName, {
        groupName,
        totalSets: groupSets,
        totalVolume: groupVolume,
        lastTrained: lastTrainedDate,
        exercises: groupExercises,
        intensity,
      })
    }
  })

  const muscleList = Array.from(muscleGroupData.values()).sort((a, b) => b.totalVolume - a.totalVolume)

  if (muscleList.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No muscle data this month</Text>
        <Text style={styles.emptySubtext}>Log workouts to see muscle breakdown</Text>
      </View>
    )
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {muscleList.map((muscle) => (
        <View key={muscle.groupName} style={styles.card}>
          <View style={styles.row}>
            <View style={styles.leftSection}>
              <View style={styles.nameRow}>
                <View style={[styles.indicator, { backgroundColor: getIntensityColor(muscle.intensity) }]} />
                <Text style={styles.muscleName}>{muscle.groupName}</Text>
              </View>
              <View style={styles.stats}>
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{muscle.totalSets}</Text>
                  <Text style={styles.statLabel}>sets</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{formatVolume(muscle.totalVolume)}</Text>
                  <Text style={styles.statLabel}>{weightUnit}</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{muscle.exercises.size}</Text>
                  <Text style={styles.statLabel}>exercises</Text>
                </View>
              </View>
            </View>
            <View style={styles.rightSection}>
              <Text style={styles.lastTrained}>
                {muscle.lastTrained ? getRelativeTime(new Date(muscle.lastTrained)) : 'Never'}
              </Text>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    gap: spacing.sm,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  emptyText: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  emptySubtext: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
  card: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
  },
  leftSection: {
    flex: 1,
    gap: spacing.sm,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  indicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  muscleName: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  statLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 20,
    backgroundColor: colors.border,
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  lastTrained: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '500',
  },
})
