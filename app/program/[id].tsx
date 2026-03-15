import { useState } from 'react'
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useLocalSearchParams, router } from 'expo-router'
import {
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Play,
  Clock,
  Calendar,
  Dumbbell,
  RefreshCw,
  Link,
} from 'lucide-react-native'
import {
  getProgramById,
  ProgramDay,
  ProgramExercise,
  ProgramItem,
  Superset,
  isSuperset,
} from '@/data/programs'
import { findExerciseByName } from '@/data/exercises'
import { SubstitutionPicker } from '@/features/workouts/components/SubstitutionPicker'
import { useAppDispatch } from '@/store'
import { startActiveWorkout, addTemplate } from '@/store/workoutSlice'
import type { ActiveWorkoutExercise, WorkoutTemplate, TemplateExercise } from '@/store/workoutSlice'
import { generateId } from '@/lib/uuid'
import { toast } from '@/lib/toast'
import { haptics } from '@/lib/haptics'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

export default function ProgramDetail() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const program = getProgramById(id || '')

  const dispatch = useAppDispatch()
  const [expandedDay, setExpandedDay] = useState<number | null>(0)

  if (!program) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <ChevronLeft size={24} color={colors.text.primary} />
          </Pressable>
          <Text style={styles.headerTitle}>Program Not Found</Text>
          <View style={styles.backButton} />
        </View>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Program not found</Text>
        </View>
      </SafeAreaView>
    )
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return colors.success
      case 'Intermediate':
        return colors.warning
      case 'Advanced':
        return colors.danger
      default:
        return colors.text.muted
    }
  }

  const programExerciseToActive = (ex: ProgramExercise, supersetGroupId?: string): ActiveWorkoutExercise | null => {
    const match = findExerciseByName(ex.name)
    if (!match) return null
    return {
      exerciseId: match.id,
      exerciseName: ex.name,
      restTimerEnabled: true,
      restSeconds: ex.restSeconds,
      warmupSets: ex.warmupSets,
      supersetGroupId,
      sets: [
        ...Array.from({ length: ex.warmupSets }, () => ({
          weight: 0,
          reps: 0,
          completed: false,
          isWarmup: true,
        })),
        ...Array.from({ length: ex.workingSets }, () => ({
          weight: 0,
          reps: 0,
          completed: false,
        })),
      ],
    }
  }

  const handleStartDay = (dayIndex: number): void => {
    const day = program.days[dayIndex]
    if (day.exercises.length === 0) {
      router.back()
      return
    }
    const exercises: ActiveWorkoutExercise[] = []
    let supersetCounter = 0
    for (const item of day.exercises) {
      if (isSuperset(item)) {
        supersetCounter++
        const groupId = `superset-${supersetCounter}`
        for (const ex of item.exercises) {
          const active = programExerciseToActive(ex, groupId)
          if (active) exercises.push(active)
        }
      } else {
        const active = programExerciseToActive(item)
        if (active) exercises.push(active)
      }
    }
    if (exercises.length === 0) {
      router.back()
      return
    }
    haptics.success()
    dispatch(startActiveWorkout({ title: `${program.name} — ${day.name}`, exercises }))
    router.navigate('/(tabs)/workouts')
  }

  const handleSaveToRoutines = (dayIndex: number): void => {
    const day = program.days[dayIndex]

    function mapProgramExerciseToTemplate(ex: ProgramExercise): TemplateExercise | null {
      const match = findExerciseByName(ex.name)
      if (!match) return null
      return {
        exerciseId: match.id,
        sets: ex.workingSets,
        reps: parseInt(ex.reps, 10) || 8,
        warmupSets: ex.warmupSets,
        workingSets: ex.workingSets,
        restSeconds: ex.restSeconds,
        substitutions: ex.substitutions ? [...ex.substitutions] : undefined,
      }
    }

    const exercises = day.exercises
      .flatMap((item): (TemplateExercise | null)[] => {
        if (isSuperset(item)) {
          return item.exercises.map(mapProgramExerciseToTemplate)
        }
        return [mapProgramExerciseToTemplate(item)]
      })
      .filter((e): e is TemplateExercise => e !== null)

    const template: WorkoutTemplate = {
      id: generateId(),
      name: `${program.name} — ${day.name}`,
      exercises,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    dispatch(addTemplate(template))
    haptics.success()
    toast.success('Saved to My Routines')
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.text.primary} />
        </Pressable>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {program.name}
        </Text>
        <View style={styles.backButton} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Program Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <View style={styles.programIcon}>
              <Dumbbell size={28} color={colors.accent} />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.programName}>{program.name}</Text>
              <View
                style={[
                  styles.levelBadge,
                  { backgroundColor: getLevelColor(program.level) + '20' },
                ]}
              >
                <Text style={[styles.levelText, { color: getLevelColor(program.level) }]}>
                  {program.level}
                </Text>
              </View>
            </View>
          </View>

          <Text style={styles.description}>{program.description}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Calendar size={18} color={colors.accent} />
              <View>
                <Text style={styles.statValue}>{program.frequency}</Text>
                <Text style={styles.statLabel}>Frequency</Text>
              </View>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Clock size={18} color={colors.accent} />
              <View>
                <Text style={styles.statValue}>~{program.timePerSession} min</Text>
                <Text style={styles.statLabel}>Per Session</Text>
              </View>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Dumbbell size={18} color={colors.accent} />
              <View>
                <Text style={styles.statValue}>{program.weeks} weeks</Text>
                <Text style={styles.statLabel}>Duration</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Workout Days */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Workout Days</Text>

          {program.days.map((day, index) => (
            <DayCard
              key={index}
              day={day}
              dayIndex={index}
              isExpanded={expandedDay === index}
              onToggle={() => setExpandedDay(expandedDay === index ? null : index)}
              onStart={() => handleStartDay(index)}
              onSaveToRoutines={() => handleSaveToRoutines(index)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

// Count total exercises including those in supersets
function countExercises(items: ProgramItem[]): number {
  return items.reduce((total, item) => {
    if (isSuperset(item)) {
      return total + item.exercises.length
    }
    return total + 1
  }, 0)
}

interface DayCardProps {
  day: ProgramDay
  dayIndex: number
  isExpanded: boolean
  onToggle: () => void
  onStart: () => void
  onSaveToRoutines: () => void
}

function DayCard({ day, dayIndex, isExpanded, onToggle, onStart, onSaveToRoutines }: DayCardProps) {
  const exerciseCount = countExercises(day.exercises)
  let itemIndex = 0

  return (
    <View style={styles.dayCard}>
      <Pressable style={styles.dayHeader} onPress={onToggle}>
        <View style={styles.dayInfo}>
          <View style={styles.dayNumber}>
            <Text style={styles.dayNumberText}>{dayIndex + 1}</Text>
          </View>
          <View>
            <Text style={styles.dayName}>{day.name}</Text>
            <Text style={styles.dayExerciseCount}>{exerciseCount} exercises</Text>
          </View>
        </View>
        <View style={styles.dayActions}>
          <Pressable style={styles.startDayButton} onPress={onStart}>
            <Play size={16} color={colors.bg.primary} />
          </Pressable>
          {isExpanded ? (
            <ChevronUp size={20} color={colors.text.muted} />
          ) : (
            <ChevronDown size={20} color={colors.text.muted} />
          )}
        </View>
      </Pressable>

      {isExpanded && (
        <View style={styles.exercisesList}>
          {day.exercises.map((item, idx) => {
            if (isSuperset(item)) {
              const startIndex = itemIndex
              itemIndex += item.exercises.length
              return <SupersetRow key={idx} superset={item} startIndex={startIndex} />
            } else {
              const currentIndex = itemIndex
              itemIndex += 1
              return <ExerciseRow key={idx} exercise={item} index={currentIndex} />
            }
          })}
          <Pressable
            style={styles.saveToRoutinesButton}
            onPress={onSaveToRoutines}
            accessibilityLabel="Save this day to My Routines"
            accessibilityRole="button"
          >
            <Text style={styles.saveToRoutinesButtonText}>Save to My Routines</Text>
          </Pressable>
        </View>
      )}
    </View>
  )
}

interface SupersetRowProps {
  superset: Superset
  startIndex: number
}

function SupersetRow({ superset, startIndex }: SupersetRowProps) {
  const [showDetails, setShowDetails] = useState(false)

  const formatRest = (seconds: number) => {
    const min = Math.floor(seconds / 60)
    const sec = seconds % 60
    return sec > 0 ? `${min}:${sec.toString().padStart(2, '0')}` : `${min}:00`
  }

  return (
    <View style={styles.supersetContainer}>
      <Pressable style={styles.supersetHeader} onPress={() => setShowDetails(!showDetails)}>
        <View style={styles.supersetBadge}>
          <Link size={12} color={colors.accent} />
          <Text style={styles.supersetBadgeText}>Superset</Text>
        </View>
        <Text style={styles.supersetTime}>~{superset.timeEstimate} min</Text>
      </Pressable>

      {superset.exercises.map((exercise, idx) => (
        <View key={idx} style={styles.supersetExerciseRow}>
          <View style={styles.exerciseMain}>
            <Text style={styles.exerciseIndex}>{startIndex + idx + 1}</Text>
            <View style={styles.exerciseInfo}>
              <View style={styles.exerciseNameRow}>
                <Text style={styles.exerciseName}>{exercise.name}</Text>
              </View>
              <View style={styles.exerciseDetails}>
                <Text style={styles.exerciseDetail}>
                  {exercise.workingSets} × {exercise.reps}
                </Text>
                {exercise.warmupSets > 0 && (
                  <Text style={styles.warmupBadge}>+{exercise.warmupSets} warmup</Text>
                )}
                {(exercise.earlySetRpe || exercise.lastSetRpe) && (
                  <Text style={styles.rpeBadge}>
                    RPE {exercise.earlySetRpe || exercise.lastSetRpe}
                    {exercise.earlySetRpe && exercise.lastSetRpe && exercise.earlySetRpe !== exercise.lastSetRpe
                      ? `-${exercise.lastSetRpe}`
                      : ''}
                  </Text>
                )}
              </View>
            </View>
          </View>

          {showDetails && exercise.substitutions && exercise.substitutions.length > 0 && (
            <View style={styles.supersetSubsSection}>
              <View style={styles.subsList}>
                {exercise.substitutions.map((sub, i) => (
                  <View key={i} style={styles.subChip}>
                    <RefreshCw size={10} color={colors.accent} />
                    <Text style={styles.subChipText}>{sub}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>
      ))}

      <View style={styles.supersetFooter}>
        <Text style={styles.supersetRestText}>
          {formatRest(superset.restSeconds)} rest after superset
        </Text>
      </View>
    </View>
  )
}

interface ExerciseRowProps {
  exercise: ProgramExercise
  index: number
  onSubstitute?: (originalName: string, newName: string) => void
}

function ExerciseRow({ exercise, index, onSubstitute }: ExerciseRowProps) {
  const [showDetails, setShowDetails] = useState(false)
  const [showSubPicker, setShowSubPicker] = useState(false)

  const formatRest = (seconds: number) => {
    const min = Math.floor(seconds / 60)
    const sec = seconds % 60
    return sec > 0 ? `${min}:${sec.toString().padStart(2, '0')}` : `${min}:00`
  }

  const handleSubstitute = (newName: string) => {
    if (onSubstitute) {
      onSubstitute(exercise.name, newName)
    }
    setShowSubPicker(false)
  }

  return (
    <>
      <Pressable style={styles.exerciseRow} onPress={() => setShowDetails(!showDetails)}>
        <View style={styles.exerciseMain}>
          <Text style={styles.exerciseIndex}>{index + 1}</Text>
          <View style={styles.exerciseInfo}>
            <View style={styles.exerciseNameRow}>
              <Text style={styles.exerciseName}>{exercise.name}</Text>
              <Text style={styles.exerciseTime}>~{exercise.timeEstimate} min</Text>
            </View>
            <View style={styles.exerciseDetails}>
              <Text style={styles.exerciseDetail}>
                {exercise.workingSets} × {exercise.reps}
              </Text>
              {exercise.warmupSets > 0 && (
                <Text style={styles.warmupBadge}>+{exercise.warmupSets} warmup</Text>
              )}
              {(exercise.earlySetRpe || exercise.lastSetRpe) && (
                <Text style={styles.rpeBadge}>
                  RPE {exercise.earlySetRpe || exercise.lastSetRpe}
                  {exercise.earlySetRpe && exercise.lastSetRpe && exercise.earlySetRpe !== exercise.lastSetRpe
                    ? `-${exercise.lastSetRpe}`
                    : ''}
                </Text>
              )}
              {!exercise.earlySetRpe && !exercise.lastSetRpe && exercise.rpe && (
                <Text style={styles.rpeBadge}>RPE {exercise.rpe}</Text>
              )}
              <Text style={styles.exerciseDetail}>{formatRest(exercise.restSeconds)} rest</Text>
            </View>
          </View>
        </View>

        {showDetails && (
          <View style={styles.detailsContainer}>
            {/* Sets breakdown */}
            <View style={styles.setsBreakdown}>
              <View style={styles.setItem}>
                <Text style={styles.setLabel}>Warm-up</Text>
                <Text style={styles.setValue}>{exercise.warmupSets} sets</Text>
              </View>
              <View style={styles.setItem}>
                <Text style={styles.setLabel}>Working</Text>
                <Text style={styles.setValue}>{exercise.workingSets} sets</Text>
              </View>
              {(exercise.earlySetRpe || exercise.lastSetRpe) && (
                <>
                  <View style={styles.setItem}>
                    <Text style={styles.setLabel}>Early RPE</Text>
                    <Text style={styles.setValue}>~{exercise.earlySetRpe || '-'}</Text>
                  </View>
                  <View style={styles.setItem}>
                    <Text style={styles.setLabel}>Last RPE</Text>
                    <Text style={styles.setValue}>~{exercise.lastSetRpe || '-'}</Text>
                  </View>
                </>
              )}
            </View>

            {/* Substitutions */}
            {exercise.substitutions && exercise.substitutions.length > 0 && (
              <Pressable
                style={styles.subsSection}
                onPress={() => setShowSubPicker(true)}
              >
                <View style={styles.subsTitleRow}>
                  <Text style={styles.subsTitle}>Substitutions</Text>
                  <Text style={styles.subsTapHint}>Tap to swap</Text>
                </View>
                <View style={styles.subsList}>
                  {exercise.substitutions.map((sub, i) => (
                    <View key={i} style={styles.subChip}>
                      <RefreshCw size={12} color={colors.accent} />
                      <Text style={styles.subChipText}>{sub}</Text>
                    </View>
                  ))}
                </View>
              </Pressable>
            )}
          </View>
        )}
      </Pressable>

      <SubstitutionPicker
        visible={showSubPicker}
        exerciseName={exercise.name}
        suggestedSubstitutions={exercise.substitutions}
        onSelect={handleSubstitute}
        onClose={() => setShowSubPicker(false)}
      />
    </>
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
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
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
    flex: 1,
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
    textAlign: 'center',
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    paddingBottom: 100,
    gap: spacing.lg,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundText: {
    color: colors.text.muted,
    fontSize: fontSize.md,
  },
  infoCard: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  programIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: colors.accent + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoContent: {
    flex: 1,
    gap: spacing.xs,
  },
  programName: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  levelBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 4,
  },
  levelText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  description: {
    color: colors.text.secondary,
    fontSize: fontSize.sm,
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: colors.border,
  },
  statValue: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  statLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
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
    marginBottom: spacing.xs,
  },
  dayCard: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  dayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  dayInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  dayNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.accent + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayNumberText: {
    color: colors.accent,
    fontSize: fontSize.md,
    fontWeight: '700',
  },
  dayName: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  dayExerciseCount: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    marginTop: 2,
  },
  dayActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  startDayButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exercisesList: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  exerciseRow: {
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  exerciseMain: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  exerciseIndex: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    fontWeight: '600',
    width: 20,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  exerciseName: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: '500',
    flex: 1,
  },
  exerciseTime: {
    color: colors.accent,
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  exerciseDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: 4,
  },
  exerciseDetail: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
  },
  warmupBadge: {
    color: colors.warning,
    fontSize: fontSize.xs,
    fontWeight: '500',
  },
  rpeBadge: {
    color: colors.success,
    fontSize: fontSize.xs,
    fontWeight: '500',
  },
  detailsContainer: {
    marginTop: spacing.sm,
    marginLeft: 32,
    gap: spacing.sm,
  },
  setsBreakdown: {
    flexDirection: 'row',
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.sm,
    padding: spacing.sm,
  },
  setItem: {
    flex: 1,
    alignItems: 'center',
  },
  setLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    marginBottom: 2,
  },
  setValue: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  subsSection: {
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.sm,
    padding: spacing.sm,
  },
  subsTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  subsTitle: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  subsTapHint: {
    color: colors.accent,
    fontSize: fontSize.xs,
    fontWeight: '500',
  },
  subsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  subChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.accent + '15',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.sm,
  },
  subChipText: {
    color: colors.accent,
    fontSize: fontSize.xs,
    fontWeight: '500',
  },
  // Superset styles
  supersetContainer: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.accent + '08',
  },
  supersetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
  },
  supersetBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.accent + '20',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  supersetBadgeText: {
    color: colors.accent,
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  supersetTime: {
    color: colors.accent,
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  supersetExerciseRow: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderLeftWidth: 3,
    borderLeftColor: colors.accent + '40',
    marginLeft: spacing.md,
  },
  supersetSubsSection: {
    marginTop: spacing.xs,
    marginLeft: 32,
  },
  supersetFooter: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
    paddingTop: spacing.xs,
  },
  supersetRestText: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontStyle: 'italic',
  },
  saveToRoutinesButton: {
    margin: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.accent + '15',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.accent + '40',
    alignItems: 'center',
  },
  saveToRoutinesButtonText: {
    color: colors.accent,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
})
