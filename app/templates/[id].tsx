import { useLocalSearchParams, router } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StyleSheet, View, Text, Pressable } from 'react-native'
import { WORKOUT_TEMPLATES } from '@/data/templates'
import { TemplateDetail } from '@/features/workouts/components/templates/TemplateDetail'
import { colors, spacing, fontSize } from '@/constants/theme'

export default function TemplateDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const template = WORKOUT_TEMPLATES.find((t) => t.id === id)

  if (!template) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Template not found</Text>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    )
  }

  const handleStartWorkout = (dayNumber: number) => {
    router.push('/')
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <TemplateDetail template={template} onStartWorkout={handleStartWorkout} />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  notFoundText: {
    color: colors.text.muted,
    fontSize: fontSize.lg,
  },
  backButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  backButtonText: {
    color: colors.accent,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
})
