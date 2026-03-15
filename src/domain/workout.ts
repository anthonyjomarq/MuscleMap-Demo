import { generateId } from '@/lib/uuid'
import type { WorkoutSession, WorkoutSet } from './types'

export function createSession(dateOverride?: string): WorkoutSession {
  const now = new Date()
  const date =
    dateOverride ||
    `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  const iso = now.toISOString()

  return {
    id: generateId(),
    date,
    duration: 0,
    createdAt: iso,
    updatedAt: iso,
  }
}

export function createSet(
  exerciseId: string,
  sessionId: string,
  weight: number,
  reps: number,
  rpe?: number,
): WorkoutSet {
  const now = new Date().toISOString()
  return {
    id: generateId(),
    exerciseId,
    sessionId,
    weight,
    reps,
    rpe,
    createdAt: now,
    updatedAt: now,
  }
}
