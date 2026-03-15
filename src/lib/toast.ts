import { Alert, Platform, ToastAndroid } from 'react-native'

type ToastType = 'success' | 'error' | 'info'

export function showToast(message: string, type: ToastType = 'info'): void {
  if (Platform.OS === 'android') {
    ToastAndroid.show(message, ToastAndroid.SHORT)
  } else {
    const title = type === 'error' ? 'Error' : type === 'success' ? 'Success' : 'Info'
    Alert.alert(title, message)
  }
}

export const toast = {
  success: (message: string) => showToast(message, 'success'),
  error: (message: string) => showToast(message, 'error'),
  info: (message: string) => showToast(message, 'info'),
}
