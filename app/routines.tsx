import { useState, useCallback } from 'react'
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  TextInput,
  Alert,
} from 'react-native'
import DraggableFlatList, {
  ScaleDecorator,
  RenderItemParams,
} from 'react-native-draggable-flatlist'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router, useLocalSearchParams } from 'expo-router'
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Plus,
  Dumbbell,
  X,
  Check,
  Trash2,
  MoreVertical,
  GripVertical,
} from 'lucide-react-native'
import { useAppSelector, useAppDispatch } from '@/store'
import { selectTemplatesArray } from '@/store/selectors'
import { generateId } from '@/lib/uuid'
import {
  addTemplate,
  deleteTemplate,
  duplicateTemplate,
  WorkoutTemplate,
  TemplateExercise,
} from '@/store/workoutSlice'
import { EXERCISES } from '@/data/exercises'
import { ExerciseSelectEnhanced } from '@/features/exercises/components/ExerciseSelectEnhanced'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import { haptics } from '@/lib/haptics'

export default function Routines() {
  const { mode } = useLocalSearchParams<{ mode?: string }>()
  const dispatch = useAppDispatch()
  const templates = useAppSelector(selectTemplatesArray)
  const [showForm, setShowForm] = useState(mode === 'new')
  const [routineName, setRoutineName] = useState('')
  const [selectedExercises, setSelectedExercises] = useState<TemplateExercise[]>([])
  const [pickerVisible, setPickerVisible] = useState(false)
  const [expandedExercise, setExpandedExercise] = useState<number | null>(null)
  const [showOptionsFor, setShowOptionsFor] = useState<string | null>(null)

  const getExerciseName = useCallback((exerciseId: string) => {
    const exercise = EXERCISES.find((e) => e.id === exerciseId)
    return exercise?.name || exerciseId
  }, [])

  const handleAddExercise = useCallback((exerciseId: string) => {
    const newExercise: TemplateExercise = {
      exerciseId,
      sets: 3,
      reps: 10,
      warmupSets: 1,
      workingSets: 3,
      restSeconds: 90,
    }
    setSelectedExercises((prev) => [...prev, newExercise])
    setExpandedExercise(selectedExercises.length) // Expand newly added
    setPickerVisible(false)
    haptics.light()
  }, [selectedExercises.length])

  const handleRemoveExercise = useCallback((index: number) => {
    setSelectedExercises((prev) => prev.filter((_, i) => i !== index))
    setExpandedExercise(null)
    haptics.light()
  }, [])

  const handleUpdateExercise = useCallback(
    (index: number, updates: Partial<TemplateExercise>) => {
      setSelectedExercises((prev) => {
        const updated = [...prev]
        updated[index] = { ...updated[index], ...updates }
        // Update total sets when warmup/working sets change
        if (updates.warmupSets !== undefined || updates.workingSets !== undefined) {
          updated[index].sets = updated[index].warmupSets + updated[index].workingSets
        }
        return updated
      })
    },
    []
  )

  const handleDragBegin = useCallback(() => {
    haptics.medium()
  }, [])

  const handleDragEnd = useCallback(({ data }: { data: TemplateExercise[] }) => {
    setSelectedExercises(data)
    setExpandedExercise(null)
    haptics.success()
  }, [])

  const renderExerciseItem = useCallback(
    ({ item: ex, drag, isActive, getIndex }: RenderItemParams<TemplateExercise>) => {
      const index = getIndex() ?? 0
      const isExpanded = expandedExercise === index

      if (isActive) {
        return (
          <ScaleDecorator activeScale={0.95}>
            <View style={styles.exerciseCardDragging}>
              <GripVertical size={18} color={colors.accent} />
              <Text style={styles.exerciseNameDragging}>
                {getExerciseName(ex.exerciseId)}
              </Text>
            </View>
          </ScaleDecorator>
        )
      }

      return (
        <ScaleDecorator activeScale={0.98}>
          <View style={styles.exerciseCard}>
            <Pressable
              style={styles.exerciseHeader}
              onPress={() => setExpandedExercise(isExpanded ? null : index)}
            >
              <Pressable
                style={styles.dragHandle}
                onLongPress={drag}
                delayLongPress={150}
              >
                <GripVertical size={18} color={colors.text.muted} />
              </Pressable>
              <View style={styles.exerciseInfo}>
                <Text style={styles.exerciseName}>
                  {getExerciseName(ex.exerciseId)}
                </Text>
                <Text style={styles.exerciseDetails}>
                  {ex.warmupSets > 0 && `${ex.warmupSets} warmup + `}
                  {ex.workingSets} sets × {ex.reps} reps
                </Text>
              </View>
              {isExpanded ? (
                <ChevronUp size={20} color={colors.text.muted} />
              ) : (
                <ChevronDown size={20} color={colors.text.muted} />
              )}
            </Pressable>

            {isExpanded && (
              <View style={styles.editControls}>
                <View style={styles.editRow}>
                  <View style={styles.editField}>
                    <Text style={styles.editLabel}>Warmup Sets</Text>
                    <View style={styles.numberInput}>
                      <Pressable
                        style={styles.numberButton}
                        onPress={() =>
                          handleUpdateExercise(index, {
                            warmupSets: Math.max(0, ex.warmupSets - 1),
                          })
                        }
                      >
                        <Text style={styles.numberButtonText}>−</Text>
                      </Pressable>
                      <Text style={styles.numberValue}>{ex.warmupSets}</Text>
                      <Pressable
                        style={styles.numberButton}
                        onPress={() =>
                          handleUpdateExercise(index, {
                            warmupSets: ex.warmupSets + 1,
                          })
                        }
                      >
                        <Text style={styles.numberButtonText}>+</Text>
                      </Pressable>
                    </View>
                  </View>
                  <View style={styles.editField}>
                    <Text style={styles.editLabel}>Working Sets</Text>
                    <View style={styles.numberInput}>
                      <Pressable
                        style={styles.numberButton}
                        onPress={() =>
                          handleUpdateExercise(index, {
                            workingSets: Math.max(1, ex.workingSets - 1),
                          })
                        }
                      >
                        <Text style={styles.numberButtonText}>−</Text>
                      </Pressable>
                      <Text style={styles.numberValue}>{ex.workingSets}</Text>
                      <Pressable
                        style={styles.numberButton}
                        onPress={() =>
                          handleUpdateExercise(index, {
                            workingSets: ex.workingSets + 1,
                          })
                        }
                      >
                        <Text style={styles.numberButtonText}>+</Text>
                      </Pressable>
                    </View>
                  </View>
                </View>

                <View style={styles.editRow}>
                  <View style={styles.editField}>
                    <Text style={styles.editLabel}>Reps</Text>
                    <View style={styles.numberInput}>
                      <Pressable
                        style={styles.numberButton}
                        onPress={() =>
                          handleUpdateExercise(index, {
                            reps: Math.max(1, ex.reps - 1),
                          })
                        }
                      >
                        <Text style={styles.numberButtonText}>−</Text>
                      </Pressable>
                      <Text style={styles.numberValue}>{ex.reps}</Text>
                      <Pressable
                        style={styles.numberButton}
                        onPress={() =>
                          handleUpdateExercise(index, { reps: ex.reps + 1 })
                        }
                      >
                        <Text style={styles.numberButtonText}>+</Text>
                      </Pressable>
                    </View>
                  </View>
                  <View style={styles.editField}>
                    <Text style={styles.editLabel}>Rest (sec)</Text>
                    <View style={styles.numberInput}>
                      <Pressable
                        style={styles.numberButton}
                        onPress={() =>
                          handleUpdateExercise(index, {
                            restSeconds: Math.max(0, ex.restSeconds - 15),
                          })
                        }
                      >
                        <Text style={styles.numberButtonText}>−</Text>
                      </Pressable>
                      <Text style={styles.numberValue}>{ex.restSeconds}</Text>
                      <Pressable
                        style={styles.numberButton}
                        onPress={() =>
                          handleUpdateExercise(index, {
                            restSeconds: ex.restSeconds + 15,
                          })
                        }
                      >
                        <Text style={styles.numberButtonText}>+</Text>
                      </Pressable>
                    </View>
                  </View>
                </View>

                <Pressable
                  style={styles.removeButton}
                  onPress={() => handleRemoveExercise(index)}
                >
                  <Trash2 size={16} color={colors.danger} />
                  <Text style={styles.removeButtonText}>Remove Exercise</Text>
                </Pressable>
              </View>
            )}
          </View>
        </ScaleDecorator>
      )
    },
    [expandedExercise, getExerciseName, handleUpdateExercise, handleRemoveExercise]
  )

  const handleSaveRoutine = useCallback(() => {
    // Sanitize name: allow letters, numbers, spaces, hyphens, and basic punctuation
    const sanitizedName = routineName.trim().replace(/[^a-zA-Z0-9\s\-_'#]/g, '')

    if (!sanitizedName) {
      Alert.alert('Invalid Name', 'Please enter a valid name using letters, numbers, and basic punctuation')
      return
    }
    if (selectedExercises.length === 0) {
      Alert.alert('No Exercises', 'Please add at least one exercise to your routine')
      return
    }

    const now = new Date().toISOString()
    const newTemplate: WorkoutTemplate = {
      id: generateId(),
      name: sanitizedName,
      exercises: selectedExercises,
      createdAt: now,
      updatedAt: now,
    }

    dispatch(addTemplate(newTemplate))
    haptics.success()
    setShowForm(false)
    setRoutineName('')
    setSelectedExercises([])
    setExpandedExercise(null)
  }, [dispatch, routineName, selectedExercises])

  const handleDeleteRoutine = useCallback((id: string) => {
    Alert.alert(
      'Delete Routine',
      'Are you sure you want to delete this routine?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(deleteTemplate(id))
            haptics.light()
          },
        },
      ]
    )
    setShowOptionsFor(null)
  }, [dispatch])

  const handleDuplicateRoutine = useCallback((id: string) => {
    dispatch(duplicateTemplate(id))
    haptics.success()
    setShowOptionsFor(null)
  }, [dispatch])

  const handleCancelForm = useCallback(() => {
    setShowForm(false)
    setRoutineName('')
    setSelectedExercises([])
    setExpandedExercise(null)
  }, [])

  // New Routine Form
  if (showForm) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
          <Pressable onPress={handleCancelForm} style={styles.backButton}>
            <X size={24} color={colors.text.primary} />
          </Pressable>
          <Text style={styles.headerTitle}>New Routine</Text>
          <Pressable onPress={handleSaveRoutine} style={styles.saveButton}>
            <Check size={24} color={colors.accent} />
          </Pressable>
        </View>

        <ScrollView style={styles.scroll} contentContainerStyle={styles.formContent}>
          {/* Routine Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Routine Name</Text>
            <TextInput
              style={styles.textInput}
              value={routineName}
              onChangeText={setRoutineName}
              placeholder="e.g., Push Day, Leg Day"
              placeholderTextColor={colors.text.muted}
            />
          </View>

          {/* Exercises */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>
              Exercises ({selectedExercises.length})
            </Text>

            <DraggableFlatList
              data={selectedExercises}
              keyExtractor={(item, index) => `${item.exerciseId}-${index}`}
              renderItem={renderExerciseItem}
              onDragBegin={handleDragBegin}
              onDragEnd={handleDragEnd}
              autoscrollThreshold={100}
              autoscrollSpeed={300}
              activationDistance={10}
              dragHitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              scrollEnabled={false}
            />

            <Pressable
              style={styles.addExerciseButton}
              onPress={() => setPickerVisible(true)}
            >
              <Plus size={20} color={colors.accent} />
              <Text style={styles.addExerciseText}>Add Exercise</Text>
            </Pressable>
          </View>
        </ScrollView>

        <ExerciseSelectEnhanced
          visible={pickerVisible}
          onSelect={handleAddExercise}
          onClose={() => setPickerVisible(false)}
        />
      </SafeAreaView>
    )
  }

  // Routines List
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.text.primary} />
        </Pressable>
        <Text style={styles.headerTitle}>My Routines</Text>
        <Pressable style={styles.addButton} onPress={() => setShowForm(true)}>
          <Plus size={24} color={colors.accent} />
        </Pressable>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {templates.length === 0 ? (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Dumbbell size={48} color={colors.text.muted} />
            </View>
            <Text style={styles.emptyTitle}>No saved routines</Text>
            <Text style={styles.emptyText}>
              Save your favorite workouts as routines to quickly start them again
            </Text>
            <Pressable style={styles.createButton} onPress={() => setShowForm(true)}>
              <Text style={styles.createButtonText}>Create Routine</Text>
            </Pressable>
          </View>
        ) : (
          templates.map((template) => (
            <Pressable
              key={template.id}
              style={styles.routineCard}
              onPress={() => router.push(`/routine/${template.id}`)}
            >
              <View style={styles.routineInfo}>
                <View style={styles.routineIcon}>
                  <Dumbbell size={20} color={colors.accent} />
                </View>
                <View style={styles.routineText}>
                  <Text style={styles.routineName}>{template.name}</Text>
                  <Text style={styles.routineDetails}>
                    {template.exercises?.length || 0} exercise
                    {(template.exercises?.length || 0) !== 1 ? 's' : ''}
                  </Text>
                </View>
              </View>
              <View style={styles.routineActions}>
                <Pressable
                  style={styles.moreButton}
                  onPress={(e) => {
                    e.stopPropagation()
                    setShowOptionsFor(
                      showOptionsFor === template.id ? null : template.id
                    )
                  }}
                >
                  <MoreVertical size={20} color={colors.text.muted} />
                </Pressable>
                <ChevronRight size={20} color={colors.text.muted} />
              </View>

              {/* Options Menu */}
              {showOptionsFor === template.id && (
                <View style={styles.optionsMenu}>
                  <Pressable
                    style={styles.optionItem}
                    onPress={() => handleDuplicateRoutine(template.id)}
                  >
                    <Text style={styles.optionText}>Duplicate</Text>
                  </Pressable>
                  <Pressable
                    style={styles.optionItem}
                    onPress={() => handleDeleteRoutine(template.id)}
                  >
                    <Text style={[styles.optionText, { color: colors.danger }]}>
                      Delete
                    </Text>
                  </Pressable>
                </View>
              )}
            </Pressable>
          ))
        )}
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
  addButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    gap: spacing.sm,
  },
  formContent: {
    padding: spacing.md,
    gap: spacing.lg,
    paddingBottom: 100,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    marginTop: spacing.xl,
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.bg.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  emptyText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: spacing.lg,
  },
  createButton: {
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
  },
  createButtonText: {
    color: colors.bg.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  routineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    position: 'relative',
  },
  routineInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: spacing.md,
  },
  routineIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.accent + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  routineText: {
    flex: 1,
  },
  routineName: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  routineDetails: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    marginTop: 2,
  },
  routineActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  moreButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionsMenu: {
    position: 'absolute',
    right: spacing.md,
    top: 60,
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  optionItem: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  optionText: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
  },
  inputGroup: {
    gap: spacing.sm,
  },
  inputLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  textInput: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    color: colors.text.primary,
    fontSize: fontSize.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  exerciseCard: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  exerciseCardDragging: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderWidth: 2,
    borderColor: colors.accent,
    marginBottom: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  exerciseNameDragging: {
    color: colors.accent,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.sm,
  },
  dragHandle: {
    padding: spacing.xs,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '500',
  },
  exerciseDetails: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    marginTop: 2,
  },
  editControls: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    padding: spacing.md,
    gap: spacing.md,
    backgroundColor: colors.bg.tertiary,
  },
  editRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  editField: {
    flex: 1,
    gap: spacing.xs,
  },
  editLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '500',
  },
  numberInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  numberButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberButtonText: {
    color: colors.accent,
    fontSize: fontSize.lg,
    fontWeight: '600',
  },
  numberValue: {
    flex: 1,
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
    textAlign: 'center',
  },
  removeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    marginTop: spacing.sm,
  },
  removeButtonText: {
    color: colors.danger,
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  addExerciseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.accent,
    borderStyle: 'dashed',
  },
  addExerciseText: {
    color: colors.accent,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
})
