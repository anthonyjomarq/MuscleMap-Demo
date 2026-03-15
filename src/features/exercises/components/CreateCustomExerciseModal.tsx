import { useState, useCallback } from 'react'
import {
  View,
  Text,
  Modal,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { X } from 'lucide-react-native'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import { ExerciseCategory, MuscleGroup } from '@/types'
import { MUSCLES } from '@/data/muscles'
import { haptics } from '@/lib/haptics'

type Props = {
  visible: boolean
  onCreate: (exercise: {
    name: string
    category: ExerciseCategory
    primaryMuscles: MuscleGroup[]
    secondaryMuscles: MuscleGroup[]
  }) => void
  onClose: () => void
  currentCount: number
  maxCount: number
}

const CATEGORIES: { value: ExerciseCategory; label: string }[] = [
  { value: 'compound', label: 'Compound' },
  { value: 'isolation', label: 'Isolation' },
  { value: 'bodyweight', label: 'Bodyweight' },
]

const MUSCLE_OPTIONS: { value: MuscleGroup; label: string }[] = Object.values(MUSCLES).map((m) => ({
  value: m.id,
  label: m.name,
}))

export function CreateCustomExerciseModal({ visible, onCreate, onClose, currentCount, maxCount }: Props) {
  const insets = useSafeAreaInsets()
  const [name, setName] = useState('')
  const [category, setCategory] = useState<ExerciseCategory>('compound')
  const [primaryMuscles, setPrimaryMuscles] = useState<MuscleGroup[]>([])
  const [secondaryMuscles, setSecondaryMuscles] = useState<MuscleGroup[]>([])

  const resetForm = useCallback(() => {
    setName('')
    setCategory('compound')
    setPrimaryMuscles([])
    setSecondaryMuscles([])
  }, [])

  const handleClose = useCallback(() => {
    resetForm()
    onClose()
  }, [resetForm, onClose])

  const handleCreate = useCallback(() => {
    const trimmed = name.trim()
    if (!trimmed || primaryMuscles.length === 0) return

    onCreate({
      name: trimmed,
      category,
      primaryMuscles,
      secondaryMuscles,
    })
    haptics.success()
    resetForm()
  }, [name, category, primaryMuscles, secondaryMuscles, onCreate, resetForm])

  const toggleMuscle = useCallback((muscle: MuscleGroup, type: 'primary' | 'secondary') => {
    haptics.light()
    if (type === 'primary') {
      setPrimaryMuscles((prev) =>
        prev.includes(muscle) ? prev.filter((m) => m !== muscle) : [...prev, muscle]
      )
      setSecondaryMuscles((prev) => prev.filter((m) => m !== muscle))
    } else {
      setSecondaryMuscles((prev) =>
        prev.includes(muscle) ? prev.filter((m) => m !== muscle) : [...prev, muscle]
      )
      setPrimaryMuscles((prev) => prev.filter((m) => m !== muscle))
    }
  }, [])

  const isValid = name.trim().length > 0 && primaryMuscles.length > 0

  if (!visible) return null

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={handleClose}
      statusBarTranslucent
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <Pressable style={styles.backdrop} onPress={handleClose} />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 20) }]}>
          <View style={styles.handle} />

          <View style={styles.header}>
            <Text style={styles.title}>Create Exercise</Text>
            <Text style={styles.countBadge}>{currentCount}/{maxCount}</Text>
            <Pressable onPress={handleClose} hitSlop={8}>
              <X size={24} color={colors.text.muted} />
            </Pressable>
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.field}>
              <Text style={styles.label}>Exercise Name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Cable Crunch Twist"
                placeholderTextColor={colors.text.muted}
                value={name}
                onChangeText={setName}
                autoCorrect={false}
                maxLength={50}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Category</Text>
              <View style={styles.chipRow}>
                {CATEGORIES.map((cat) => (
                  <Pressable
                    key={cat.value}
                    style={[styles.chip, category === cat.value && styles.chipActive]}
                    onPress={() => { setCategory(cat.value); haptics.light() }}
                  >
                    <Text style={[styles.chipText, category === cat.value && styles.chipTextActive]}>
                      {cat.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Primary Muscles</Text>
              <Text style={styles.hint}>Tap to select (required)</Text>
              <View style={styles.chipRow}>
                {MUSCLE_OPTIONS.map((muscle) => (
                  <Pressable
                    key={muscle.value}
                    style={[
                      styles.chip,
                      primaryMuscles.includes(muscle.value) && styles.chipPrimary,
                      secondaryMuscles.includes(muscle.value) && styles.chipDisabled,
                    ]}
                    onPress={() => toggleMuscle(muscle.value, 'primary')}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        primaryMuscles.includes(muscle.value) && styles.chipTextActive,
                        secondaryMuscles.includes(muscle.value) && styles.chipTextDisabled,
                      ]}
                    >
                      {muscle.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Secondary Muscles</Text>
              <Text style={styles.hint}>Optional</Text>
              <View style={styles.chipRow}>
                {MUSCLE_OPTIONS.map((muscle) => (
                  <Pressable
                    key={muscle.value}
                    style={[
                      styles.chip,
                      secondaryMuscles.includes(muscle.value) && styles.chipSecondary,
                      primaryMuscles.includes(muscle.value) && styles.chipDisabled,
                    ]}
                    onPress={() => toggleMuscle(muscle.value, 'secondary')}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        secondaryMuscles.includes(muscle.value) && styles.chipTextActive,
                        primaryMuscles.includes(muscle.value) && styles.chipTextDisabled,
                      ]}
                    >
                      {muscle.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </ScrollView>

          <Pressable
            style={[styles.createButton, !isValid && styles.createButtonDisabled]}
            onPress={handleCreate}
            disabled={!isValid}
          >
            <Text style={[styles.createButtonText, !isValid && styles.createButtonTextDisabled]}>
              Create Exercise
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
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
    maxHeight: '90%',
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
    gap: spacing.sm,
  },
  title: {
    flex: 1,
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
  },
  countBadge: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    backgroundColor: colors.bg.tertiary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    gap: spacing.lg,
    paddingBottom: spacing.lg,
  },
  field: {
    gap: spacing.xs,
  },
  label: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  hint: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
  },
  input: {
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.text.primary,
    fontSize: fontSize.md,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  chip: {
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  chipActive: {
    backgroundColor: colors.accent + '20',
    borderColor: colors.accent,
  },
  chipPrimary: {
    backgroundColor: colors.accent + '20',
    borderColor: colors.accent,
  },
  chipSecondary: {
    backgroundColor: colors.warning + '20',
    borderColor: colors.warning,
  },
  chipDisabled: {
    opacity: 0.4,
  },
  chipText: {
    color: colors.text.secondary,
    fontSize: fontSize.sm,
  },
  chipTextActive: {
    color: colors.text.primary,
    fontWeight: '500',
  },
  chipTextDisabled: {
    color: colors.text.muted,
  },
  createButton: {
    backgroundColor: colors.accent,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  createButtonDisabled: {
    backgroundColor: colors.bg.tertiary,
  },
  createButtonText: {
    color: colors.bg.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  createButtonTextDisabled: {
    color: colors.text.muted,
  },
})
