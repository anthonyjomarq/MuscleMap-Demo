// API Request/Response Types

// Auth
export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  user: ApiUser
  tokens: AuthTokens
}

export interface RegisterRequest {
  email: string
  password: string
  name: string
}

export interface RegisterResponse {
  user: ApiUser
  tokens: AuthTokens
}

export interface SocialAuthRequest {
  provider: 'google' | 'apple'
  token: string
}

export interface RefreshRequest {
  refreshToken: string
}

export interface RefreshResponse {
  accessToken: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  expiresAt: string
}

export interface ApiUser {
  id: string
  email: string
  name: string
  avatarUrl: string | null
  createdAt: string
}

// Sync
export interface SyncPushRequest {
  changes: SyncChange[]
  clientTime: string
}

export interface SyncChange {
  type: 'workout' | 'template' | 'profile' | 'settings' | 'personalRecord'
  action: 'create' | 'update' | 'delete'
  id: string
  data: unknown
  timestamp: string
}

export interface SyncPushResponse {
  accepted: string[]
  rejected: SyncConflict[]
  serverTime: string
}

export interface SyncConflict {
  id: string
  reason: string
  serverVersion: unknown
}

export interface SyncPullRequest {
  since: string | null
}

export interface SyncPullResponse {
  changes: SyncChange[]
  serverTime: string
}

export interface SyncStatus {
  lastSyncAt: string | null
  pendingChanges: number
  isSyncing: boolean
}

// User
export interface ProfileUpdateRequest {
  name?: string
  avatarUrl?: string | null
  fitnessGoals?: string[]
  experienceLevel?: string | null
}

export interface ProfileResponse {
  id: string
  email: string
  name: string
  avatarUrl: string | null
  fitnessGoals: string[]
  experienceLevel: string | null
  createdAt: string
  updatedAt: string
}

// Subscription
export interface SubscriptionResponse {
  tier: 'free' | 'premium'
  isActive: boolean
  expiresAt: string | null
  platform: 'android' | 'ios' | null
  willRenew: boolean
  inGracePeriod: boolean
}

export interface VerifyReceiptRequest {
  platform: 'android' | 'ios'
  receipt: string
  productId: string
}

// Exercises
export interface ExerciseResponse {
  id: string
  name: string
  category: string
  primaryMuscles: string[]
  secondaryMuscles: string[]
  description?: string
  instructions?: string[]
  tips?: string[]
}

// Media
export interface MediaUploadResponse {
  id: string
  url: string
  expiresAt: string
}

// Analytics
export interface AnalyticsEvent {
  name: string
  properties: Record<string, string | number | boolean>
  timestamp: string
}

// Generic API response wrapper
export interface ApiResponse<T> {
  data: T
  error: string | null
}
