import { useEffect } from 'react'
import { Stack } from 'expo-router'
import { View, StyleSheet } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { Provider } from 'react-redux'
import Animated, { FadeIn } from 'react-native-reanimated'
import { store, useAppSelector, useAppDispatch } from '@/store'
import { useHydrate } from '@/hooks/useHydrate'
import { usePersist } from '@/hooks/usePersist'
import { useAchievementChecker } from '@/features/progress/hooks/useAchievementChecker'
import { AchievementToast } from '@/features/progress/components/achievements/AchievementToast'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { clearPendingToast } from '@/store/achievementSlice'
import { ACHIEVEMENTS } from '@/data/achievements'
import { colors, fontSize } from '@/constants/theme'
import { setHapticsEnabled } from '@/lib/haptics'
import { setSoundEnabled } from '@/lib/sound'
import { initSentry, Sentry } from '@/services/sentry'

initSentry()

function AppContent() {
  const { isLoading } = useHydrate()
  const dispatch = useAppDispatch()
  const pendingToastId = useAppSelector((state) => state.achievements.pendingToast)
  const vibrationEnabled = useAppSelector((state) => state.settings.vibrationEnabled)
  const soundEnabled = useAppSelector((state) => state.settings.soundEnabled)

  useEffect(() => {
    setHapticsEnabled(vibrationEnabled)
  }, [vibrationEnabled])

  useEffect(() => {
    setSoundEnabled(soundEnabled)
  }, [soundEnabled])

  usePersist()
  useAchievementChecker()

  const pendingAchievement = pendingToastId
    ? ACHIEVEMENTS.find((a) => a.id === pendingToastId) || null
    : null

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <Animated.Text entering={FadeIn.duration(600)} style={styles.loadingText}>
          MuscleMap
        </Animated.Text>
      </View>
    )
  }

  return (
    <ErrorBoundary>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: colors.bg.primary },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="routines" options={{ headerShown: false }} />
        <Stack.Screen name="routine/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="templates/index" options={{ headerShown: false }} />
        <Stack.Screen name="program/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="workout/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="exercise-history/[id]" options={{ headerShown: false, presentation: 'modal' }} />
      </Stack>
      <AchievementToast
        achievement={pendingAchievement}
        onHide={() => dispatch(clearPendingToast())}
      />
    </ErrorBoundary>
  )
}

function RootLayout() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <Provider store={store}>
        <AppContent />
      </Provider>
    </GestureHandlerRootView>
  )
}

export default Sentry.wrap(RootLayout)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  loading: {
    flex: 1,
    backgroundColor: colors.bg.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: colors.text.primary,
    fontSize: fontSize.xxl,
    fontWeight: '700',
  },
})
