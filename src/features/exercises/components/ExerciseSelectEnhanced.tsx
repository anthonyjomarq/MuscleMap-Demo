import { useState, useMemo, useCallback } from 'react'
import {
  View,
  Text,
  Modal,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ChevronLeft, Search, Dumbbell, Target, Plus } from 'lucide-react-native'
import { EXERCISES } from '@/data/exercises'
import { MUSCLES } from '@/data/muscles'
import { haptics } from '@/lib/haptics'
import { generateId } from '@/lib/uuid'
import { canCreateCustomExercise, FREE_CUSTOM_EXERCISE_LIMIT } from '../utils/customExercises'
import { useAppSelector, useAppDispatch } from '@/store'
import { selectCustomExercisesArray } from '@/store/selectors'
import { addCustomExercise } from '@/store/workoutSlice'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import { Exercise, ExerciseCategory, MuscleGroup } from '@/types'
import { CreateCustomExerciseModal } from './CreateCustomExerciseModal'

type Props = {
  visible: boolean
  onSelect: (exerciseId: string) => void
  onClose: () => void
}

type FilterMode = 'chooser' | 'muscle' | 'type' | 'all'
type ExerciseType = 'compound' | 'isolation'

// Muscle groups organized for quick selection
const MUSCLE_GROUPS: { label: string; muscles: MuscleGroup[] }[] = [
  { label: 'Chest', muscles: ['chest'] },
  { label: 'Back', muscles: ['lats', 'rhomboids', 'traps', 'lowerBack'] },
  { label: 'Shoulders', muscles: ['frontDelts', 'sideDelts', 'rearDelts'] },
  { label: 'Arms', muscles: ['biceps', 'triceps', 'forearms'] },
  { label: 'Legs', muscles: ['quads', 'hamstrings', 'glutes', 'calves'] },
  { label: 'Core', muscles: ['abs', 'obliques'] },
]

const CATEGORY_LABELS: Record<ExerciseCategory, string> = {
  compound: 'Compound',
  isolation: 'Isolation',
  bodyweight: 'Bodyweight',
  cardio: 'Cardio',
}

type ListItem =
  | { type: 'header'; category: ExerciseCategory | 'custom' }
  | { type: 'exercise'; exercise: Exercise; isCustom: boolean }

const { height: SCREEN_HEIGHT } = Dimensions.get('window')
const SHEET_HEIGHT = SCREEN_HEIGHT * 0.85

export function ExerciseSelectEnhanced({ visible, onSelect, onClose }: Props) {
  const insets = useSafeAreaInsets()
  const dispatch = useAppDispatch()
  const customExercises = useAppSelector(selectCustomExercisesArray)
  const [filterMode, setFilterMode] = useState<FilterMode>('chooser')
  const [selectedMuscles, setSelectedMuscles] = useState<MuscleGroup[]>([])
  const [selectedType, setSelectedType] = useState<ExerciseType | null>(null)
  const [search, setSearch] = useState('')
  const [createModalVisible, setCreateModalVisible] = useState(false)

  const allExercises = useMemo(() => [...EXERCISES, ...customExercises], [customExercises])
  const customExerciseIds = useMemo(() => new Set(customExercises.map((e) => e.id)), [customExercises])

  const resetAndClose = useCallback(() => {
    setFilterMode('chooser')
    setSelectedMuscles([])
    setSelectedType(null)
    setSearch('')
    onClose()
  }, [onClose])

  const handleSelect = useCallback((exerciseId: string) => {
    haptics.light()
    onSelect(exerciseId)
    resetAndClose()
  }, [onSelect, resetAndClose])

  const handleBack = useCallback(() => {
    if (filterMode !== 'chooser') {
      setFilterMode('chooser')
      setSelectedMuscles([])
      setSelectedType(null)
      setSearch('')
    } else {
      resetAndClose()
    }
  }, [filterMode, resetAndClose])

  const handleMuscleGroupSelect = useCallback((muscles: MuscleGroup[]) => {
    haptics.light()
    setSelectedMuscles(muscles)
    setFilterMode('muscle')
  }, [])

  const handleTypeSelect = useCallback((type: ExerciseType) => {
    haptics.light()
    setSelectedType(type)
    setFilterMode('type')
  }, [])

  const handleCreateExercise = useCallback((exercise: {
    name: string
    category: ExerciseCategory
    primaryMuscles: MuscleGroup[]
    secondaryMuscles: MuscleGroup[]
  }) => {
    const newExercise: Exercise = {
      id: `custom-${generateId()}`,
      name: exercise.name,
      category: exercise.category,
      primaryMuscles: exercise.primaryMuscles,
      secondaryMuscles: exercise.secondaryMuscles,
    }
    dispatch(addCustomExercise(newExercise))
    setCreateModalVisible(false)
    handleSelect(newExercise.id)
  }, [dispatch, handleSelect])

  const filteredExercises = useMemo(() => {
    let exercises = allExercises

    // Filter by muscle groups
    if (selectedMuscles.length > 0) {
      exercises = exercises.filter((e) =>
        e.primaryMuscles.some((m) => selectedMuscles.includes(m)) ||
        e.secondaryMuscles.some((m) => selectedMuscles.includes(m))
      )
    }

    // Filter by exercise type
    if (selectedType) {
      if (selectedType === 'compound') {
        exercises = exercises.filter((e) => e.category === 'compound' || e.category === 'bodyweight')
      } else {
        exercises = exercises.filter((e) => e.category === 'isolation')
      }
    }

    // Filter by search
    if (search.trim()) {
      const query = search.toLowerCase()
      exercises = exercises.filter((e) => e.name.toLowerCase().includes(query))
    }

    return exercises
  }, [allExercises, selectedMuscles, selectedType, search])

  const listData = useMemo(() => {
    const items: ListItem[] = []

    // Custom exercises first
    const customFiltered = filteredExercises.filter((e) => customExerciseIds.has(e.id))
    if (customFiltered.length > 0) {
      items.push({ type: 'header', category: 'custom' as ExerciseCategory | 'custom' })
      for (const exercise of customFiltered) {
        items.push({ type: 'exercise', exercise, isCustom: true })
      }
    }

    // Then built-in by category
    const categoryOrder: ExerciseCategory[] = ['compound', 'bodyweight', 'isolation', 'cardio']
    for (const category of categoryOrder) {
      const categoryExercises = filteredExercises.filter(
        (e) => e.category === category && !customExerciseIds.has(e.id)
      )
      if (categoryExercises.length > 0) {
        items.push({ type: 'header', category })
        for (const exercise of categoryExercises) {
          items.push({ type: 'exercise', exercise, isCustom: false })
        }
      }
    }
    return items
  }, [filteredExercises, customExerciseIds])

  const renderExerciseItem = useCallback(({ item }: { item: ListItem }) => {
    if (item.type === 'header') {
      return (
        <Text style={styles.categoryHeader}>
          {item.category === 'custom' ? 'Custom' : CATEGORY_LABELS[item.category]}
        </Text>
      )
    }

    const { exercise, isCustom } = item
    return (
      <Pressable
        style={({ pressed }) => [styles.exerciseItem, pressed && styles.exerciseItemPressed]}
        onPress={() => handleSelect(exercise.id)}
      >
        <View style={styles.exerciseNameRow}>
          <Text style={styles.exerciseName}>{exercise.name}</Text>
          {isCustom && (
            <View style={styles.customBadge}>
              <Text style={styles.customBadgeText}>Custom</Text>
            </View>
          )}
        </View>
        <View style={styles.muscleBadges}>
          {exercise.primaryMuscles.map((muscle) => (
            <View key={muscle} style={styles.muscleBadge}>
              <Text style={styles.muscleBadgeText}>{MUSCLES[muscle]?.name || muscle}</Text>
            </View>
          ))}
        </View>
      </Pressable>
    )
  }, [handleSelect])

  if (!visible) return null

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={resetAndClose}
      statusBarTranslucent
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <Pressable style={styles.backdrop} onPress={resetAndClose} />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 20) + 60 }]}>
          <View style={styles.handle} />

          {/* Header */}
          <View style={styles.header}>
            {filterMode !== 'chooser' && (
              <Pressable onPress={handleBack} style={styles.backButton}>
                <ChevronLeft size={24} color={colors.text.primary} />
              </Pressable>
            )}
            <Text style={[styles.title, filterMode === 'chooser' && styles.titleCentered]}>
              {filterMode === 'chooser' ? 'Add Exercise' :
               filterMode === 'muscle' ? `${MUSCLE_GROUPS.find(g =>
                 g.muscles.some(m => selectedMuscles.includes(m)))?.label || 'Muscle'} Exercises` :
               filterMode === 'type' ? `${selectedType === 'compound' ? 'Compound' : 'Isolation'} Exercises` :
               'All Exercises'}
            </Text>
            <Pressable onPress={resetAndClose} hitSlop={8} style={styles.closeButtonContainer}>
              <Text style={styles.closeButton}>✕</Text>
            </Pressable>
          </View>

          {/* Chooser Screen */}
          {filterMode === 'chooser' && (
            <View style={styles.chooserContainer}>
              {/* Quick Search */}
              <Pressable
                style={styles.quickSearchButton}
                onPress={() => setFilterMode('all')}
              >
                <Search size={20} color={colors.text.muted} />
                <Text style={styles.quickSearchText}>Search all exercises...</Text>
              </Pressable>

              {/* Create Custom Exercise */}
              <Pressable
                style={[
                  styles.createExerciseButton,
                  !canCreateCustomExercise(customExercises.length) && styles.createExerciseButtonDisabled,
                ]}
                onPress={() => {
                  if (canCreateCustomExercise(customExercises.length)) {
                    setCreateModalVisible(true)
                    haptics.light()
                  }
                }}
                disabled={!canCreateCustomExercise(customExercises.length)}
              >
                <Plus size={20} color={canCreateCustomExercise(customExercises.length) ? colors.accent : colors.text.muted} />
                <View style={styles.createExerciseContent}>
                  <Text style={[
                    styles.createExerciseText,
                    !canCreateCustomExercise(customExercises.length) && styles.createExerciseTextDisabled,
                  ]}>
                    Create Exercise
                  </Text>
                  <Text style={styles.createExerciseCount}>
                    {customExercises.length}/{FREE_CUSTOM_EXERCISE_LIMIT} custom exercises
                  </Text>
                </View>
              </Pressable>

              {/* By Muscle Group */}
              <View style={styles.chooserSection}>
                <View style={styles.chooserSectionHeader}>
                  <Target size={18} color={colors.accent} />
                  <Text style={styles.chooserSectionTitle}>By Muscle Group</Text>
                </View>
                <View style={styles.muscleGrid}>
                  {MUSCLE_GROUPS.map((group) => (
                    <Pressable
                      key={group.label}
                      style={({ pressed }) => [
                        styles.muscleChip,
                        pressed && styles.muscleChipPressed
                      ]}
                      onPress={() => handleMuscleGroupSelect(group.muscles)}
                    >
                      <Text style={styles.muscleChipText}>{group.label}</Text>
                      <Text style={styles.muscleChipCount}>
                        {allExercises.filter(e =>
                          e.primaryMuscles.some(m => group.muscles.includes(m))
                        ).length}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              {/* By Exercise Type */}
              <View style={styles.chooserSection}>
                <View style={styles.chooserSectionHeader}>
                  <Dumbbell size={18} color={colors.accent} />
                  <Text style={styles.chooserSectionTitle}>By Exercise Type</Text>
                </View>
                <View style={styles.typeButtons}>
                  <Pressable
                    style={({ pressed }) => [
                      styles.typeButton,
                      pressed && styles.typeButtonPressed
                    ]}
                    onPress={() => handleTypeSelect('compound')}
                  >
                    <Text style={styles.typeButtonTitle}>Compound</Text>
                    <Text style={styles.typeButtonDesc}>Multi-joint movements</Text>
                  </Pressable>
                  <Pressable
                    style={({ pressed }) => [
                      styles.typeButton,
                      pressed && styles.typeButtonPressed
                    ]}
                    onPress={() => handleTypeSelect('isolation')}
                  >
                    <Text style={styles.typeButtonTitle}>Isolation</Text>
                    <Text style={styles.typeButtonDesc}>Single-joint movements</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          )}

          {/* Exercise List Screen */}
          {filterMode !== 'chooser' && (
            <>
              <TextInput
                style={styles.searchInput}
                placeholder="Search exercises..."
                placeholderTextColor={colors.text.muted}
                value={search}
                onChangeText={setSearch}
                autoCorrect={false}
                autoCapitalize="none"
                autoFocus={filterMode === 'all'}
              />
              <FlatList
                data={listData}
                renderItem={renderExerciseItem}
                keyExtractor={(item) =>
                  item.type === 'header' ? `header-${item.category}` : item.exercise.id
                }
                style={styles.list}
                contentContainerStyle={styles.listContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                  <View style={styles.emptyContainer}>
                    <Dumbbell size={48} color={colors.text.muted} />
                    <Text style={styles.emptyText}>No exercises found</Text>
                    <Text style={styles.emptySubtext}>Try adjusting your filters</Text>
                  </View>
                }
              />
            </>
          )}
        </View>
      </KeyboardAvoidingView>

      <CreateCustomExerciseModal
        visible={createModalVisible}
        onCreate={handleCreateExercise}
        onClose={() => setCreateModalVisible(false)}
        currentCount={customExercises.length}
        maxCount={FREE_CUSTOM_EXERCISE_LIMIT}
      />
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  sheet: {
    backgroundColor: colors.bg.primary,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    height: SHEET_HEIGHT,
    paddingBottom: spacing.lg,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
    minHeight: 44,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -spacing.sm,
  },
  title: {
    flex: 1,
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
  },
  titleCentered: {
    textAlign: 'center',
  },
  closeButtonContainer: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButton: {
    color: colors.text.muted,
    fontSize: fontSize.lg,
  },
  chooserContainer: {
    flex: 1,
    padding: spacing.md,
    gap: spacing.lg,
  },
  quickSearchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  quickSearchText: {
    color: colors.text.muted,
    fontSize: fontSize.md,
  },
  createExerciseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent + '10',
    borderWidth: 1,
    borderColor: colors.accent + '40',
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
    borderStyle: 'dashed',
  },
  createExerciseButtonDisabled: {
    backgroundColor: colors.bg.secondary,
    borderColor: colors.border,
    opacity: 0.6,
  },
  createExerciseContent: {
    flex: 1,
  },
  createExerciseText: {
    color: colors.accent,
    fontSize: fontSize.md,
    fontWeight: '500',
  },
  createExerciseTextDisabled: {
    color: colors.text.muted,
  },
  createExerciseCount: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    marginTop: 2,
  },
  chooserSection: {
    gap: spacing.sm,
  },
  chooserSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  chooserSectionTitle: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  muscleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  muscleChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  muscleChipPressed: {
    backgroundColor: colors.accent + '20',
    borderColor: colors.accent,
  },
  muscleChipText: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  muscleChipCount: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    backgroundColor: colors.bg.tertiary,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  typeButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  typeButton: {
    flex: 1,
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: 'center',
  },
  typeButtonPressed: {
    backgroundColor: colors.accent + '20',
    borderColor: colors.accent,
  },
  typeButtonTitle: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  typeButtonDesc: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
  },
  searchInput: {
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.text.primary,
    fontSize: fontSize.md,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
  },
  categoryHeader: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  exerciseItem: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.xs,
  },
  exerciseItemPressed: {
    backgroundColor: colors.bg.tertiary,
  },
  exerciseNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  exerciseName: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '500',
    flex: 1,
  },
  customBadge: {
    backgroundColor: colors.accent + '20',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  customBadgeText: {
    color: colors.accent,
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  muscleBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  muscleBadge: {
    backgroundColor: colors.bg.tertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  muscleBadgeText: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xl * 2,
    gap: spacing.sm,
  },
  emptyText: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
    marginTop: spacing.sm,
  },
  emptySubtext: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
})
