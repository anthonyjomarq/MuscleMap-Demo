import { useEffect, useState } from 'react'
import { Text, TextStyle } from 'react-native'
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated'

type Props = {
  value: number
  style?: TextStyle
  decimals?: number
  duration?: number
  useSpringAnimation?: boolean
}

export function AnimatedNumber({
  value,
  style,
  decimals = 0,
  duration = 600,
  useSpringAnimation = false,
}: Props) {
  const [displayValue, setDisplayValue] = useState(value)
  const animatedValue = useSharedValue(0)

  useEffect(() => {
    const updateDisplay = (newValue: number) => {
      setDisplayValue(newValue)
    }

    if (useSpringAnimation) {
      animatedValue.value = withSpring(value, {
        damping: 15,
        stiffness: 100,
      }, () => {
        runOnJS(updateDisplay)(value)
      })
    } else {
      animatedValue.value = withTiming(value, { duration }, () => {
        runOnJS(updateDisplay)(value)
      })
    }
  }, [value, useSpringAnimation, duration])

  return <Text style={style}>{displayValue.toFixed(decimals)}</Text>
}
