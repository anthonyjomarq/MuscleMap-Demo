import { View, Text, StyleSheet, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Stack } from 'expo-router'
import { AnatomyMuscleMap } from '@/features/progress/components/anatomy/AnatomyMuscleMap'
import { useMuscleIntensity } from '@/features/progress/hooks/useMuscleIntensity'
import { colors, spacing, fontSize } from '@/constants/theme'

export default function AnatomyScreen() {
  // Get muscle intensity data from workouts (week view by default)
  const muscleIntensity = useMuscleIntensity('week')

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Stack.Screen options={{ title: 'Muscle Anatomy', headerShown: false }} />

      <View style={styles.header}>
        <Text style={styles.title}>Muscle Anatomy Map</Text>
        <Text style={styles.subtitle}>
          Your workout intensity over the past week
        </Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <AnatomyMuscleMap muscleIntensity={muscleIntensity} width={300} height={600} />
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
    padding: spacing.lg,
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fontSize.md,
    color: colors.text.muted,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    paddingTop: 0,
  },
})
