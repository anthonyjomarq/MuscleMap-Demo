jest.mock('@/lib/toast', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
    info: jest.fn(),
  },
}))

jest.mock('@react-native-async-storage/async-storage', () => {
  let store: Record<string, string> = {}
  return {
    __esModule: true,
    default: {
      setItem: jest.fn(async (key: string, value: string) => {
        store[key] = value
      }),
      getItem: jest.fn(async (key: string) => store[key] || null),
      removeItem: jest.fn(async (key: string) => {
        delete store[key]
      }),
      clear: jest.fn(async () => {
        store = {}
      }),
      multiRemove: jest.fn(async (keys: string[]) => {
        keys.forEach((k) => delete store[k])
      }),
    },
  }
})

import AsyncStorage from '@react-native-async-storage/async-storage'
import { saveAchievements, loadAchievements } from '../storage'

beforeEach(async () => {
  await AsyncStorage.clear()
  jest.clearAllMocks()
})

describe('saveAchievements / loadAchievements', () => {
  it('persists and restores unlocked achievements', async () => {
    const achievements = [
      { achievementId: 'first-workout', unlockedAt: '2025-01-01T00:00:00.000Z' },
      { achievementId: 'ten-sets', unlockedAt: '2025-01-05T12:00:00.000Z' },
    ]

    await saveAchievements(achievements)
    const loaded = await loadAchievements()

    expect(loaded).toEqual(achievements)
  })

  it('returns empty array when nothing saved', async () => {
    const loaded = await loadAchievements()
    expect(loaded).toEqual([])
  })
})
