import { useState, useMemo, useCallback } from 'react'
import {
  View,
  Text,
  Modal,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
  Dimensions,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { X, Search, RefreshCw, ChevronRight, Dumbbell } from 'lucide-react-native'
import { EXERCISES, findExerciseByName } from '@/data/exercises'
import { haptics } from '@/lib/haptics'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import { Exercise } from '@/types'

const { height: SCREEN_HEIGHT } = Dimensions.get('window')
const SHEET_HEIGHT = SCREEN_HEIGHT * 0.6

interface SubstitutionPickerProps {
  visible: boolean
  exerciseName: string
  suggestedSubstitutions: [string, string] | undefined
  onSelect: (newExerciseName: string) => void
  onClose: () => void
}

export function SubstitutionPicker({
  visible,
  exerciseName,
  suggestedSubstitutions,
  onSelect,
  onClose,
}: SubstitutionPickerProps) {
  const insets = useSafeAreaInsets()
  const [showSearch, setShowSearch] = useState(false)
  const [search, setSearch] = useState('')

  const resetAndClose = useCallback(() => {
    setShowSearch(false)
    setSearch('')
    onClose()
  }, [onClose])

  const handleSelect = useCallback((newName: string) => {
    haptics.light()
    onSelect(newName)
    resetAndClose()
  }, [onSelect, resetAndClose])

  const filteredExercises = useMemo(() => {
    if (!search.trim()) return []
    const lower = search.toLowerCase()
    return EXERCISES.filter((ex) =>
      ex.name.toLowerCase().includes(lower)
    ).slice(0, 20)
  }, [search])

  // Get exercise info for suggestions
  const getSuggestionInfo = useCallback((name: string) => {
    const exercise = findExerciseByName(name)
    return exercise
  }, [])

  const renderSuggestion = useCallback((name: string, index: number) => {
    const exercise = getSuggestionInfo(name)
    return (
      <Pressable
        key={index}
        style={styles.suggestionItem}
        onPress={() => handleSelect(name)}
      >
        <View style={styles.suggestionIcon}>
          <RefreshCw size={18} color={colors.accent} />
        </View>
        <View style={styles.suggestionContent}>
          <Text style={styles.suggestionName}>{name}</Text>
          {exercise && (
            <Text style={styles.suggestionMuscles}>
              {exercise.primaryMuscles.join(', ')}
            </Text>
          )}
        </View>
        <ChevronRight size={20} color={colors.text.muted} />
      </Pressable>
    )
  }, [getSuggestionInfo, handleSelect])

  const renderExerciseItem = useCallback(({ item }: { item: Exercise }) => (
    <Pressable
      style={styles.exerciseItem}
      onPress={() => handleSelect(item.name)}
    >
      <View style={styles.exerciseIcon}>
        <Dumbbell size={16} color={colors.text.muted} />
      </View>
      <View style={styles.exerciseContent}>
        <Text style={styles.exerciseName}>{item.name}</Text>
        <Text style={styles.exerciseMuscles}>
          {item.primaryMuscles.join(', ')}
        </Text>
      </View>
    </Pressable>
  ), [handleSelect])

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={resetAndClose}
    >
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={resetAndClose} />
        <View style={[styles.sheet, { paddingBottom: insets.bottom }]}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerHandle} />
            <View style={styles.headerContent}>
              <Text style={styles.headerTitle}>Substitute Exercise</Text>
              <Pressable style={styles.closeButton} onPress={resetAndClose}>
                <X size={24} color={colors.text.primary} />
              </Pressable>
            </View>
            <Text style={styles.currentExercise}>
              Current: <Text style={styles.currentExerciseName}>{exerciseName}</Text>
            </Text>
          </View>

          {!showSearch ? (
            <View style={styles.content}>
              {/* Suggested Substitutions */}
              {suggestedSubstitutions && suggestedSubstitutions.length > 0 && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Suggested Alternatives</Text>
                  <View style={styles.suggestions}>
                    {suggestedSubstitutions.map((name, index) => renderSuggestion(name, index))}
                  </View>
                </View>
              )}

              {/* Search for other exercises */}
              <View style={styles.section}>
                <Pressable
                  style={styles.searchButton}
                  onPress={() => setShowSearch(true)}
                >
                  <Search size={20} color={colors.accent} />
                  <Text style={styles.searchButtonText}>Search for other exercises</Text>
                  <ChevronRight size={20} color={colors.text.muted} />
                </Pressable>
              </View>

              {/* Cancel */}
              <Pressable style={styles.cancelButton} onPress={resetAndClose}>
                <Text style={styles.cancelButtonText}>Keep Current Exercise</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.searchContent}>
              {/* Search Input */}
              <View style={styles.searchInputContainer}>
                <Search size={18} color={colors.text.muted} />
                <TextInput
                  style={styles.searchInput}
                  value={search}
                  onChangeText={setSearch}
                  placeholder="Search exercises..."
                  placeholderTextColor={colors.text.muted}
                  autoFocus
                />
                {search.length > 0 && (
                  <Pressable onPress={() => setSearch('')}>
                    <X size={18} color={colors.text.muted} />
                  </Pressable>
                )}
              </View>

              {/* Search Results */}
              <FlatList
                data={filteredExercises}
                keyExtractor={(item) => item.id}
                renderItem={renderExerciseItem}
                style={styles.searchResults}
                contentContainerStyle={styles.searchResultsContent}
                keyboardShouldPersistTaps="handled"
                ListEmptyComponent={
                  search.length > 0 ? (
                    <View style={styles.emptyState}>
                      <Text style={styles.emptyStateText}>No exercises found</Text>
                    </View>
                  ) : (
                    <View style={styles.emptyState}>
                      <Text style={styles.emptyStateText}>Type to search exercises</Text>
                    </View>
                  )
                }
              />

              {/* Back Button */}
              <Pressable
                style={styles.backButton}
                onPress={() => {
                  setShowSearch(false)
                  setSearch('')
                }}
              >
                <Text style={styles.backButtonText}>Back to Suggestions</Text>
              </Pressable>
            </View>
          )}
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  sheet: {
    backgroundColor: colors.bg.secondary,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    maxHeight: SHEET_HEIGHT,
    minHeight: 300,
  },
  header: {
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerHandle: {
    width: 40,
    height: 4,
    backgroundColor: colors.text.muted,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentExercise: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    marginTop: spacing.xs,
  },
  currentExerciseName: {
    color: colors.accent,
    fontWeight: '600',
  },
  content: {
    padding: spacing.md,
  },
  section: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  suggestions: {
    gap: spacing.sm,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.accent + '30',
  },
  suggestionIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.accent + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  suggestionContent: {
    flex: 1,
  },
  suggestionName: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  suggestionMuscles: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    marginTop: 2,
    textTransform: 'capitalize',
  },
  searchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  searchButtonText: {
    flex: 1,
    color: colors.text.secondary,
    fontSize: fontSize.md,
  },
  cancelButton: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    marginTop: spacing.sm,
  },
  cancelButtonText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  searchContent: {
    flex: 1,
    padding: spacing.md,
    paddingTop: 0,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  searchInput: {
    flex: 1,
    color: colors.text.primary,
    fontSize: fontSize.md,
    paddingVertical: spacing.xs,
  },
  searchResults: {
    flex: 1,
  },
  searchResultsContent: {
    paddingBottom: spacing.md,
  },
  exerciseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  exerciseIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.bg.tertiary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  exerciseContent: {
    flex: 1,
  },
  exerciseName: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  exerciseMuscles: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    textTransform: 'capitalize',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  emptyStateText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
  backButton: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  backButtonText: {
    color: colors.accent,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
})
