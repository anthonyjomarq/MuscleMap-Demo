import { View, StyleSheet } from 'react-native'
import Svg, { Path, G, Rect } from 'react-native-svg'
import { MuscleGroup, MuscleVolume } from '@/types'
import { BODY_OUTLINE_FRONT, BODY_OUTLINE_BACK, FRONT_PATHS, BACK_PATHS } from '@/data/bodyPaths'
import { colors } from '@/constants/theme'

type Props = {
  muscleVolumes: MuscleVolume[]
  view: 'front' | 'back'
  onMusclePress?: (muscle: MuscleGroup) => void
  selectedMuscle?: MuscleGroup | null
}

export function BodyMap({ muscleVolumes, view, onMusclePress, selectedMuscle }: Props) {
  const paths = view === 'front' ? FRONT_PATHS : BACK_PATHS
  const outline = view === 'front' ? BODY_OUTLINE_FRONT : BODY_OUTLINE_BACK

  const getHeatColor = (muscle: MuscleGroup): string => {
    const volume = muscleVolumes.find((v) => v.muscle === muscle)
    const level = volume?.heatLevel ?? 0
    return colors.heat[level]
  }

  const handlePress = (muscle: MuscleGroup) => {
    onMusclePress?.(muscle)
  }

  return (
    <View style={styles.container}>
      <Svg viewBox="0 0 200 400" style={styles.svg}>
        <Path
          d={outline}
          fill={colors.bg.tertiary}
          stroke={colors.border}
          strokeWidth={0.5}
        />
        {(Object.entries(paths) as [MuscleGroup, string][]).map(([muscle, path]) => (
          <G key={muscle}>
            <Path
              d={path}
              fill={getHeatColor(muscle)}
              stroke={selectedMuscle === muscle ? colors.accent : colors.border}
              strokeWidth={selectedMuscle === muscle ? 1 : 0.3}
            />
            <Path
              d={path}
              fill="transparent"
              stroke="transparent"
              strokeWidth={8}
              onPress={() => handlePress(muscle)}
            />
          </G>
        ))}
      </Svg>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    aspectRatio: 200 / 400,
  },
  svg: {
    flex: 1,
  },
})
