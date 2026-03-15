import { useState, useCallback, useMemo } from 'react'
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
  Play,
  Edit3,
  Trash2,
  Copy,
  Plus,
  ChevronDown,
  ChevronUp,
  GripVertical,
} from 'lucide-react-native'
import { useAppSelector, useAppDispatch } from '@/store'
import { selectTemplateById } from '@/store/selectors'
import {
  deleteTemplate,
  updateTemplate,
  duplicateTemplate,
  TemplateExercise,
} from '@/store/workoutSlice'
import { EXERCISES } from '@/data/exercises'
import { ExerciseSelectEnhanced } from '@/features/exercises/components/ExerciseSelectEnhanced'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import { haptics } from '@/lib/haptics'

export default function RoutineDetail() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const dispatch = useAppDispatch()
  const template = useAppSelector((state) => selectTemplateById(state, id || ''))

  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState(template?.name || '')
  const [editExercises, setEditExercises] = useState<TemplateExercise[]>(
    template?.exercises || []
  )
  const [expandedExercise, setExpandedExercise] = useState<number | null>(null)
  const [pickerVisible, setPickerVisible] = useState(false)

  const exerciseMap = useMemo(
    () => new Map(EXERCISES.map((e) => [e.id, e])),
    []
  )

  const handleStartRoutine = useCallback(() => {
    if (!template) return
    haptics.success()
    router.back()
  }, [template])

  const handleDelete = useCallback(() => {
    Alert.alert(
      'Delete Routine',
      'Are you sure you want to delete this routine? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(deleteTemplate(id || ''))
            haptics.light()
            router.back()
          },
        },
      ]
    )
  }, [dispatch, id])

  const handleDuplicate = useCallback(() => {
    dispatch(duplicateTemplate(id || ''))
    haptics.success()
    Alert.alert('Duplicated', 'Routine has been duplicated successfully')
  }, [dispatch, id])

  const handleSaveEdit = useCallback(() => {
    // Sanitize name: allow letters, numbers, spaces, hyphens, and basic punctuation
    const sanitizedName = editName.trim().replace(/[^a-zA-Z0-9\s\-_'#]/g, '')

    if (!sanitizedName) {
      Alert.alert('Invalid Name', 'Please enter a valid name using letters, numbers, and basic punctuation')
      return
    }
    if (editExercises.length === 0) {
      Alert.alert('No Exercises', 'Please add at least one exercise')
      return
    }

    dispatch(
      updateTemplate({
        id: id || '',
        name: sanitizedName,
        exercises: editExercises,
        createdAt: template?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
    )
    haptics.success()
    setIsEditing(false)
  }, [dispatch, id, editName, editExercises])

  const handleCancelEdit = useCallback(() => {
    setEditName(template?.name || '')
    setEditExercises(template?.exercises || [])
    setIsEditing(false)
    setExpandedExercise(null)
  }, [template])

  const handleAddExercise = useCallback((exerciseId: string) => {
    const newExercise: TemplateExercise = {
      exerciseId,
      sets: 3,
      reps: 10,
      warmupSets: 1,
      workingSets: 3,
      restSeconds: 90,
    }
    setEditExercises((prev) => [...prev, newExercise])
    setExpandedExercise(editExercises.length) // Expand newly added
    setPickerVisible(false)
    haptics.light()
  }, [editExercises.length])

  const handleRemoveExercise = useCallback((index: number) => {
    setEditExercises((prev) => prev.filter((_, i) => i !== index))
    setExpandedExercise(null)
    haptics.light()
  }, [])

  const handleUpdateExercise = useCallback(
    (index: number, updates: Partial<TemplateExercise>) => {
      setEditExercises((prev) => {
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
    setEditExercises(data)
    setExpandedExercise(null)
    haptics.success()
  }, [])

  const renderExerciseItem = useCallback(
    ({ item: ex, drag, isActive, getIndex }: RenderItemParams<TemplateExercise>) => {
      const index = getIndex() ?? 0
      const exercise = exerciseMap.get(ex.exerciseId)
      const isExpanded = expandedExercise === index

      if (isActive) {
        return (
          <ScaleDecorator activeScale={0.95}>
            <View style={styles.exerciseCardDragging}>
              <GripVertical size={18} color={colors.accent} />
              <Text style={styles.exerciseNameDragging}>
                {exercise?.name || ex.exerciseId}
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
                  {exercise?.name || ex.exerciseId}
                </Text>
                <Text style={styles.exerciseDetails}>
                  {ex.warmupSets > 0 && `${ex.warmupSets} warmup + `}
                  {ex.workingSets} sets × {ex.reps} reps
                  {ex.restSeconds > 0 && ` • ${Math.floor(ex.restSeconds / 60)}:${(ex.restSeconds % 60).toString().padStart(2, '0')} rest`}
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

                <View style={styles.editRow}>
                  <View style={styles.editField}>
                    <Text style={styles.editLabel}>Target Weight</Text>
                    <TextInput
                      style={styles.weightInput}
                      value={ex.weight?.toString() || ''}
                      onChangeText={(v) =>
                        handleUpdateExercise(index, {
                          weight: v ? parseInt(v, 10) : undefined,
                        })
                      }
                      keyboardType="number-pad"
                      placeholder="Optional"
                      placeholderTextColor={colors.text.muted}
                    />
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
    [exerciseMap, expandedExercise, handleUpdateExercise, handleRemoveExercise]
  )

  if (!template) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <ChevronLeft size={24} color={colors.text.primary} />
          </Pressable>
          <Text style={styles.headerTitle}>Routine Not Found</Text>
          <View style={styles.backButton} />
        </View>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>This routine doesn't exist</Text>
        </View>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable
          onPress={isEditing ? handleCancelEdit : () => router.back()}
          style={styles.backButton}
        >
          {isEditing ? (
            <Text style={styles.cancelText}>Cancel</Text>
          ) : (
            <ChevronLeft size={24} color={colors.text.primary} />
          )}
        </Pressable>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {isEditing ? 'Edit Routine' : template.name}
        </Text>
        {isEditing ? (
          <Pressable onPress={handleSaveEdit} style={styles.backButton}>
            <Text style={styles.saveText}>Save</Text>
          </Pressable>
        ) : (
          <Pressable onPress={() => setIsEditing(true)} style={styles.backButton}>
            <Edit3 size={20} color={colors.accent} />
          </Pressable>
        )}
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Routine Name (Edit Mode) */}
        {isEditing && (
          <View style={styles.nameSection}>
            <Text style={styles.label}>Routine Name</Text>
            <TextInput
              style={styles.nameInput}
              value={editName}
              onChangeText={setEditName}
              placeholder="Enter routine name"
              placeholderTextColor={colors.text.muted}
            />
          </View>
        )}

        {/* Exercises */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Exercises ({isEditing ? editExercises.length : template.exercises.length})
            </Text>
          </View>

          {isEditing ? (
            <DraggableFlatList
              data={editExercises}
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
          ) : (
            template.exercises.map((ex, index) => {
              const exercise = exerciseMap.get(ex.exerciseId)
              return (
                <View key={`${ex.exerciseId}-${index}`} style={styles.exerciseCard}>
                  <View style={styles.exerciseHeader}>
                    <View style={styles.exerciseInfo}>
                      <Text style={styles.exerciseName}>
                        {exercise?.name || ex.exerciseId}
                      </Text>
                      <Text style={styles.exerciseDetails}>
                        {ex.warmupSets > 0 && `${ex.warmupSets} warmup + `}
                        {ex.workingSets} sets × {ex.reps} reps
                        {ex.restSeconds > 0 && ` • ${Math.floor(ex.restSeconds / 60)}:${(ex.restSeconds % 60).toString().padStart(2, '0')} rest`}
                      </Text>
                    </View>
                  </View>
                </View>
              )
            })
          )}

          {/* Add Exercise Button (Edit Mode) */}
          {isEditing && (
            <Pressable
              style={styles.addExerciseButton}
              onPress={() => setPickerVisible(true)}
            >
              <Plus size={20} color={colors.accent} />
              <Text style={styles.addExerciseText}>Add Exercise</Text>
            </Pressable>
          )}
        </View>

        {/* Actions (View Mode) */}
        {!isEditing && (
          <View style={styles.actionsSection}>
            <Pressable style={styles.startButton} onPress={handleStartRoutine}>
              <Play size={20} color={colors.bg.primary} />
              <Text style={styles.startButtonText}>Start Routine</Text>
            </Pressable>

            <View style={styles.secondaryActions}>
              <Pressable style={styles.secondaryButton} onPress={handleDuplicate}>
                <Copy size={18} color={colors.accent} />
                <Text style={styles.secondaryButtonText}>Duplicate</Text>
              </Pressable>
              <Pressable style={styles.secondaryButton} onPress={handleDelete}>
                <Trash2 size={18} color={colors.danger} />
                <Text style={[styles.secondaryButtonText, { color: colors.danger }]}>
                  Delete
                </Text>
              </Pressable>
            </View>
          </View>
        )}
      </ScrollView>

      <ExerciseSelectEnhanced
        visible={pickerVisible}
        onSelect={handleAddExercise}
        onClose={() => setPickerVisible(false)}
      />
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
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    minWidth: 60,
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
  cancelText: {
    color: colors.text.muted,
    fontSize: fontSize.md,
  },
  saveText: {
    color: colors.accent,
    fontSize: fontSize.md,
    fontWeight: '600',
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
  nameSection: {
    gap: spacing.sm,
  },
  label: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  nameInput: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    color: colors.text.primary,
    fontSize: fontSize.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  section: {
    gap: spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  sectionTitle: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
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
  weightInput: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.sm,
    padding: spacing.sm,
    color: colors.text.primary,
    fontSize: fontSize.md,
    borderWidth: 1,
    borderColor: colors.border,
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
  actionsSection: {
    gap: spacing.md,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
  },
  startButtonText: {
    color: colors.bg.primary,
    fontSize: fontSize.md,
    fontWeight: '700',
  },
  secondaryActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  secondaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  secondaryButtonText: {
    color: colors.accent,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
})
