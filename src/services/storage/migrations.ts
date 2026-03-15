import { generateId } from '@/lib/uuid'

type MigrationFn = (data: unknown) => unknown

/**
 * Migration 1→2: Add timestamps to all entities.
 *
 * Note: Set flattening (extracting sets from sessions) is handled in useHydrate.ts
 * because it requires coordinating across multiple storage keys. This migration
 * only adds timestamps to sessions that still have the old shape.
 */
function migrateV1ToV2(data: unknown): unknown {
  if (!Array.isArray(data)) return data

  const now = new Date().toISOString()

  return data.map((item: Record<string, unknown>) => {
    if (!item || typeof item !== 'object') return item

    const migrated = { ...item }

    // Add timestamps if missing
    if (!migrated.createdAt) {
      // Use existing date field if available, otherwise use now
      const dateField = migrated.date as string | undefined
      migrated.createdAt = dateField ? new Date(dateField).toISOString() : now
    }
    if (!migrated.updatedAt) {
      migrated.updatedAt = migrated.createdAt || now
    }

    // For sets nested inside sessions (V1 format), add timestamps to each set
    if (Array.isArray(migrated.sets)) {
      migrated.sets = (migrated.sets as Record<string, unknown>[]).map((set) => {
        if (!set || typeof set !== 'object') return set
        const migratedSet = { ...set }
        if (!migratedSet.sessionId) {
          migratedSet.sessionId = migrated.id
        }
        if (!migratedSet.id) {
          migratedSet.id = generateId()
        }
        if (!migratedSet.createdAt) {
          migratedSet.createdAt = migrated.createdAt
        }
        if (!migratedSet.updatedAt) {
          migratedSet.updatedAt = migrated.createdAt
        }
        return migratedSet
      })
    }

    return migrated
  })
}

// Key format: "fromVersion-toVersion"
const migrations: Record<string, MigrationFn> = {
  '1-2': migrateV1ToV2,
}

export function migrate(fromVersion: number, toVersion: number, data: unknown): unknown | null {
  if (fromVersion === toVersion) {
    return data
  }

  const directKey = `${fromVersion}-${toVersion}`
  if (migrations[directKey]) {
    return migrations[directKey](data)
  }

  // Step-by-step migration
  let currentData = data
  let currentVersion = fromVersion

  while (currentVersion < toVersion) {
    const stepKey = `${currentVersion}-${currentVersion + 1}`
    if (!migrations[stepKey]) {
      return null
    }
    currentData = migrations[stepKey](currentData)
    currentVersion++
  }

  return currentData
}
