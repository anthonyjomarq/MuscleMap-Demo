jest.mock('expo-haptics', () => ({
  impactAsync: jest.fn(() => Promise.reject(new Error('Haptics not available'))),
  notificationAsync: jest.fn(() => Promise.reject(new Error('Haptics not available'))),
  selectionAsync: jest.fn(() => Promise.reject(new Error('Haptics not available'))),
  ImpactFeedbackStyle: { Light: 'light', Medium: 'medium' },
  NotificationFeedbackType: { Success: 'success', Error: 'error', Warning: 'warning' },
}))

import { haptics, setHapticsEnabled } from '../haptics'

beforeEach(() => {
  setHapticsEnabled(true)
})

describe('haptics', () => {
  it('does not throw when haptics hardware is unavailable', () => {
    expect(() => haptics.light()).not.toThrow()
    expect(() => haptics.medium()).not.toThrow()
    expect(() => haptics.success()).not.toThrow()
    expect(() => haptics.error()).not.toThrow()
    expect(() => haptics.warning()).not.toThrow()
    expect(() => haptics.selection()).not.toThrow()
  })
})
