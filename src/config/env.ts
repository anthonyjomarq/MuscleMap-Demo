import Constants from 'expo-constants'

interface EnvConfig {
  firebaseApiKey: string | null
  firebaseAuthDomain: string | null
  firebaseProjectId: string | null
  firebaseStorageBucket: string | null
  firebaseMessagingSenderId: string | null
  firebaseAppId: string | null
  sentryDsn: string | null
  googlePlayLicenseKey: string | null
  googleAnalyticsId: string | null
  appEnv: string
}

const expoConfig = Constants.expoConfig

export const env: EnvConfig = {
  firebaseApiKey: expoConfig?.extra?.firebaseApiKey ?? null,
  firebaseAuthDomain: expoConfig?.extra?.firebaseAuthDomain ?? null,
  firebaseProjectId: expoConfig?.extra?.firebaseProjectId ?? null,
  firebaseStorageBucket: expoConfig?.extra?.firebaseStorageBucket ?? null,
  firebaseMessagingSenderId: expoConfig?.extra?.firebaseMessagingSenderId ?? null,
  firebaseAppId: expoConfig?.extra?.firebaseAppId ?? null,
  sentryDsn: process.env.EXPO_PUBLIC_SENTRY_DSN ?? expoConfig?.extra?.sentryDsn ?? null,
  googlePlayLicenseKey: expoConfig?.extra?.googlePlayLicenseKey ?? null,
  googleAnalyticsId: expoConfig?.extra?.googleAnalyticsId ?? null,
  appEnv: expoConfig?.extra?.appEnv ?? 'development',
}

export const isDevelopment = env.appEnv === 'development'
export const isProduction = env.appEnv === 'production'
