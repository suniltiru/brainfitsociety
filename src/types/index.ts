/**
 * Types Module Index
 * 
 * Enterprise-level type definitions for the application.
 * Centralized exports avoiding conflicts between modules.
 */

// ===============================
// DOMAIN TYPES (Core Business Logic)
// ===============================
export type {
  // Base Entity
  BaseEntity,
  
  // User Types
  User,
  UserProfile,
  
  // Authentication Types
  AuthTokens,
  AuthState,
  LoginCredentials,
  AuthResponse,
  SessionInfo,
  
  // Navigation Types  
  RootStackParamList,
  NavigationProp,
  RouteProp,
  
  // System Types
  UserPreferences,
  
  // Fitness Types
  Exercise,
  WorkoutSession,
  ProgressMetric,
  
  // Other Domain Types
  UserStatus,
  UserSubscription,
  NotificationPreferences,
  PrivacyPreferences,
  RefreshTokenRequest,
  RefreshTokenResponse
} from './domain.types';

// ===============================
// API LAYER TYPES
// ===============================
export type {
  HttpMethod,
  RequestConfig,
  ApiResponse,
  ApiError,
  ErrorCode,
  ErrorDetails,
  PaginationMeta,
  ResponseMeta,
  QueryParams,
  SearchParams,
  ServiceConfig,
  ServiceHealth,
  CacheConfig,
  BatchRequest,
  BatchResponse,
  ValidationError
} from './api.types';

// ===============================
// UTILITY TYPES  
// ===============================
export type {
  Brand,
  DeepPartial,
  DeepRequired,
  DeepReadonly,
  RequireFields,
  OptionalFields,
  NonEmptyArray,
  Prettify,
  Result,
  Success,
  Failure,
  Option,
  Some,
  None,
  ValidationResult,
  Lazy,
  Memoized,
  Debounced,
  Throttled
} from './utility.types';

// ===============================
// BRANDED TYPES (from utility)
// ===============================
export type {
  UserId,
  WorkoutId,
  ExerciseId,
  SessionId,
  EmailAddress,
  PhoneNumber,
  Timestamp,
  Duration,
  Weight,
  Distance,
  Percentage,
  Score
} from './utility.types';

// ===============================
// TYPE GUARDS AND HELPERS
// ===============================
export { 
  isString,
  isNumber,
  isBoolean,
  isObject,
  isArray,
  isFunction,
  isPromise,
  isNotNull,
  isNotUndefined,
  isNotNullish,
  assertIsString,
  assertIsNumber,
  assertIsObject,
  assertIsArray
} from './utility.types';

export {
  isApiResponse,
  isApiError,
  isPaginatedResponse
} from './api.types';

// ===============================
// BRAND CONSTRUCTORS
// ===============================
export {
  createUserId,
  createWorkoutId,
  createExerciseId,
  createEmailAddress,
  createPhoneNumber,
  createTimestamp
} from './utility.types';

// ===============================
// LEGACY TYPES (Backward Compatibility)
// ===============================
export * from './api';
