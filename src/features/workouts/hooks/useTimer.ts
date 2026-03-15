import { useState, useEffect, useRef, useCallback } from 'react'
import { haptics } from '@/lib/haptics'
import { playTimerComplete } from '@/lib/sound'

type TimerState = 'idle' | 'running' | 'paused' | 'completed'

export function useTimer(initialSeconds: number = 90) {
  const [seconds, setSeconds] = useState(initialSeconds)
  const [state, setState] = useState<TimerState>('idle')
  const endTimeRef = useRef<number | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const remainingOnPauseRef = useRef<number>(initialSeconds)

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const startInterval = useCallback(() => {
    clearTimer()
    intervalRef.current = setInterval(() => {
      if (!endTimeRef.current) return
      const remaining = Math.max(0, endTimeRef.current - Date.now())
      const remainingSeconds = Math.ceil(remaining / 1000)

      if (remaining <= 0) {
        clearTimer()
        setSeconds(0)
        setState('completed')
        haptics.success()
        playTimerComplete()
      } else {
        setSeconds(remainingSeconds)
      }
    }, 100)
  }, [clearTimer])

  const start = useCallback(() => {
    if (state === 'idle' || state === 'paused') {
      const remaining = state === 'paused' ? remainingOnPauseRef.current : seconds
      endTimeRef.current = Date.now() + remaining * 1000
      setState('running')
      startInterval()
    }
  }, [state, seconds, startInterval])

  const pause = useCallback(() => {
    if (state === 'running' && endTimeRef.current) {
      clearTimer()
      remainingOnPauseRef.current = Math.max(0, Math.ceil((endTimeRef.current - Date.now()) / 1000))
      setSeconds(remainingOnPauseRef.current)
      setState('paused')
    }
  }, [state, clearTimer])

  const reset = useCallback((newSeconds?: number) => {
    clearTimer()
    const resetTo = newSeconds ?? initialSeconds
    setState('idle')
    setSeconds(resetTo)
    remainingOnPauseRef.current = resetTo
    endTimeRef.current = null
  }, [initialSeconds, clearTimer])

  const resetAndStart = useCallback((newSeconds: number) => {
    clearTimer()
    endTimeRef.current = Date.now() + newSeconds * 1000
    remainingOnPauseRef.current = newSeconds
    setSeconds(newSeconds)
    setState('running')
    startInterval()
  }, [clearTimer, startInterval])

  const skip = useCallback(() => {
    clearTimer()
    setSeconds(0)
    setState('completed')
    endTimeRef.current = null
  }, [clearTimer])

  // Cleanup on unmount only
  useEffect(() => {
    return clearTimer
  }, [clearTimer])

  return {
    seconds,
    state,
    start,
    pause,
    reset,
    resetAndStart,
    skip,
    isRunning: state === 'running',
    isPaused: state === 'paused',
    isCompleted: state === 'completed',
  }
}
