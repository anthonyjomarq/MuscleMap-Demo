import * as Haptics from 'expo-haptics'

let enabled = true

export function setHapticsEnabled(value: boolean): void {
  enabled = value
}

function safeHaptic(fn: () => Promise<void>): void {
  if (!enabled) return
  try { fn().catch(() => {}) } catch {}
}

export const haptics = {
  light: () => safeHaptic(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  medium: () => safeHaptic(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)),
  success: () => safeHaptic(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
  error: () => safeHaptic(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)),
  warning: () => safeHaptic(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)),
  selection: () => safeHaptic(() => Haptics.selectionAsync()),
}
