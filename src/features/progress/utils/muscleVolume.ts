// Re-export domain logic — consumers can import from here or directly from @/domain/recovery
export type { MuscleState, MuscleTarget, MuscleRecoveryInfo } from '@/domain/recovery'
export {
  MUSCLE_RECOVERY_HOURS,
  MUSCLE_WEEKLY_TARGETS,
  calculateEffectiveVolume,
  getLastTrainedDate,
  getMuscleState,
  getMuscleRecoveryInfo,
} from '@/domain/recovery'
