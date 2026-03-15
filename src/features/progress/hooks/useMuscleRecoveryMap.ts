import { useMemo } from 'react'
import { useAppSelector } from '@/store'
import { selectSessionsWithSets, selectCustomExercisesArray } from '@/store/selectors'
import { EXERCISES } from '@/data/exercises'
import { MuscleId, MuscleIntensityData } from '@/types/muscleGroups'
import { MuscleGroup } from '@/types'
import { EXERCISE_TO_ANATOMY_MAP } from '../utils/muscleMappings'
import { getMuscleRecoveryInfo, MuscleState } from '../utils/muscleVolume'
import { colors } from '@/constants/theme'

const STATE_TO_INTENSITY: Record<MuscleState, number> = {
  undertrained: 20,
  ready: 40,
  recovering: 60,
  fatigued: 80,
  overreached: 100,
}

export function getRecoveryColor(state: MuscleState): string {
  return colors.recovery[state]
}

export function useMuscleRecoveryMap(): {
  intensityData: MuscleIntensityData
  recoveryInfo: ReturnType<typeof getMuscleRecoveryInfo>
} {
  const sessions = useAppSelector(selectSessionsWithSets)
  const customExercises = useAppSelector(selectCustomExercisesArray)

  return useMemo(() => {
    const allExercises = [...EXERCISES, ...customExercises]
    const recoveryInfo = getMuscleRecoveryInfo(sessions, allExercises)

    const intensityData: MuscleIntensityData = {}

    for (const info of recoveryInfo) {
      const muscleKey = info.muscle as string
      const anatomyIds = EXERCISE_TO_ANATOMY_MAP[muscleKey]
      if (!anatomyIds) continue

      const intensityValue = STATE_TO_INTENSITY[info.state]
      for (const anatomyId of anatomyIds) {
        intensityData[anatomyId as keyof MuscleIntensityData] = intensityValue
      }
    }

    return { intensityData, recoveryInfo }
  }, [sessions, customExercises])
}
