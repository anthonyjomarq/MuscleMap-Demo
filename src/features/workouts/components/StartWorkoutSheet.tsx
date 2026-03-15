import React, { useState, useRef } from 'react'
import {
  View,
  Text,
  Modal,
  StyleSheet,
  Pressable,
  FlatList,
  Animated,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import { X, BookOpen, Dumbbell, Plus } from 'lucide-react-native'
import { useAppSelector, useAppDispatch } from '@/store'
import { selectTemplatesArray } from '@/store/selectors'
import { startActiveWorkout } from '@/store/workoutSlice'
import type { ActiveWorkoutExercise } from '@/store/workoutSlice'
import { getExerciseById } from '@/data/exercises'
import { PROGRAMS } from '@/data/programs'
import { PickerCard } from './PickerCard'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import type { WorkoutTemplate } from '@/store/workoutSlice'
import type { Program } from '@/data/programs'

type Tab = 'routines' | 'programs'

type Props = {
  visible: boolean
  onClose: () => void
}

export function StartWorkoutSheet({ visible, onClose }: Props): React.ReactElement {
  const [activeTab, setActiveTab] = useState<Tab>('routines')
  const fadeAnim = useRef(new Animated.Value(1)).current
  const templates = useAppSelector(selectTemplatesArray)
  const dispatch = useAppDispatch()

  const switchTab = (tab: Tab): void => {
    if (tab === activeTab) return
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 0, duration: 100, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start()
    setActiveTab(tab)
  }

  const navigateAfterClose = (path: string): void => {
    onClose()
    setTimeout(() => router.push(path), 350)
  }

  const handleRoutinePress = (id: string): void => {
    const template = templates.find((t) => t.id === id)
    if (!template || template.exercises.length === 0) {
      onClose()
      return
    }
    const exercises: ActiveWorkoutExercise[] = template.exercises.map((te) => ({
      exerciseId: te.exerciseId,
      exerciseName: getExerciseById(te.exerciseId)?.name,
      restTimerEnabled: true,
      restSeconds: te.restSeconds,
      warmupSets: te.warmupSets,
      sets: [
        ...Array.from({ length: te.warmupSets }, () => ({
          weight: 0,
          reps: 0,
          completed: false,
          isWarmup: true,
        })),
        ...Array.from({ length: te.workingSets }, () => ({
          weight: te.weight ?? 0,
          reps: te.reps,
          completed: false,
        })),
      ],
    }))
    dispatch(startActiveWorkout({ title: template.name, exercises }))
    onClose()
  }

  const handleProgramPress = (id: string): void => {
    navigateAfterClose(`/program/${id}`)
  }

  const handleNewRoutine = (): void => {
    navigateAfterClose('/routines?mode=new')
  }

  const handleStartEmpty = (): void => {
    dispatch(startActiveWorkout({ title: 'Workout', exercises: [] }))
    onClose()
  }

  const renderRoutine = ({ item }: { item: WorkoutTemplate }) => (
    <PickerCard
      icon={<BookOpen size={20} color={colors.accent} />}
      title={item.name}
      subtitle={`${item.exercises.length} exercise${item.exercises.length !== 1 ? 's' : ''}`}
      onPress={() => handleRoutinePress(item.id)}
      accessibilityLabel={`${item.name}, ${item.exercises.length} exercises`}
    />
  )

  const renderProgram = ({ item }: { item: Program }) => (
    <PickerCard
      icon={<Dumbbell size={20} color={colors.accent} />}
      title={item.name}
      subtitle={`${item.level} · ${item.frequency}`}
      onPress={() => handleProgramPress(item.id)}
      accessibilityLabel={`${item.name}, ${item.level}, ${item.frequency}`}
    />
  )

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Start Workout</Text>
          <Pressable onPress={onClose} style={styles.closeBtn} accessibilityLabel="Close" accessibilityRole="button">
            <X size={20} color={colors.text.primary} />
          </Pressable>
        </View>

        {/* Start Empty Workout */}
        <View style={styles.startEmptyContainer}>
          <Pressable
            style={styles.startEmptyButton}
            onPress={handleStartEmpty}
            accessibilityLabel="Start empty workout"
            accessibilityRole="button"
          >
            <Text style={styles.startEmptyButtonText}>Start Empty Workout</Text>
          </Pressable>
        </View>

        {/* Tab pills */}
        <View style={styles.tabs}>
          {(['routines', 'programs'] as Tab[]).map((tab) => (
            <Pressable
              key={tab}
              style={[styles.tabPill, activeTab === tab && styles.tabPillActive]}
              onPress={() => switchTab(tab)}
              accessibilityRole="tab"
              accessibilityState={{ selected: activeTab === tab }}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                {tab === 'routines' ? 'My Routines' : 'Programs'}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Content */}
        <Animated.View style={[styles.listWrap, { opacity: fadeAnim }]}>
          {activeTab === 'routines' ? (
            <FlatList
              data={templates}
              keyExtractor={(item) => item.id}
              renderItem={renderRoutine}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                <View style={styles.emptyState}>
                  <BookOpen size={40} color={colors.text.muted} />
                  <Text style={styles.emptyTitle}>No routines yet</Text>
                  <Text style={styles.emptySubtitle}>
                    Create a routine to start faster.
                  </Text>
                </View>
              }
              ListFooterComponent={
                <Pressable
                  style={({ pressed }) => [styles.newRoutineRow, pressed && styles.newRoutinePressed]}
                  onPress={handleNewRoutine}
                  accessibilityLabel="Create new routine"
                  accessibilityRole="button"
                >
                  <Plus size={18} color={colors.accent} />
                  <Text style={styles.newRoutineText}>+ New Routine</Text>
                </Pressable>
              }
            />
          ) : (
            <FlatList
              data={PROGRAMS}
              keyExtractor={(item) => item.id}
              renderItem={renderProgram}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
            />
          )}
        </Animated.View>
      </SafeAreaView>
    </Modal>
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
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    flex: 1,
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  closeBtn: {
    padding: spacing.xs,
    borderRadius: radius.sm,
    backgroundColor: colors.bg.tertiary,
  },
  startEmptyContainer: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  startEmptyButton: {
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  startEmptyButtonText: {
    color: colors.bg.primary,
    fontSize: fontSize.md,
    fontWeight: '700',
  },
  tabs: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  tabPill: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: 100,
    backgroundColor: colors.bg.secondary,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  tabPillActive: {
    backgroundColor: colors.accent + '20',
    borderColor: colors.accent,
  },
  tabText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  tabTextActive: {
    color: colors.accent,
  },
  listWrap: {
    flex: 1,
  },
  listContent: {
    padding: spacing.md,
    gap: spacing.sm,
    paddingBottom: spacing.xl,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    gap: spacing.sm,
  },
  emptyTitle: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
    marginTop: spacing.sm,
  },
  emptySubtitle: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    textAlign: 'center',
  },
  newRoutineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    marginTop: spacing.xs,
  },
  newRoutinePressed: {
    opacity: 0.6,
  },
  newRoutineText: {
    color: colors.accent,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
})
