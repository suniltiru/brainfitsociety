/**
 * Domain Types
 * 
 * Enterprise-level business domain types for the application.
 * Organized by domain with proper inheritance and type safety.
 */

// ===============================
// NAVIGATION TYPES
// ===============================

export type RootStackParamList = {
  Splash: undefined;
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  TwoFactorSetup: undefined;
  TwoFactorAuth: {
    method: 'sms' | 'totp' | 'email';
    phone?: string;
    email?: string;
    totpSecret?: string;
    isSetup?: boolean;
  };
  
  // Main Tab Navigation
  MainTabs: undefined;
  
  // Individual screens (now accessed via tabs or as modals)
  Home: undefined;
  Profile: undefined;
  Overview: undefined;
  MyAccount: undefined;
  QRScanner: undefined;
  
  // Test explanation screens
  EmotionsTestExplanation: undefined;
  QuestionsTestExplanation: undefined;
  BehaviorsTestExplanation: undefined;
  
  // Test flow screens
  TestStep1Emotions: undefined;
  TestStep1SelectedEmotions: { selectedEmotions: string[] };
  TestStep2Questions: undefined;
  TestStep3Behaviors: undefined;
  TestStep4Summary: undefined;
  TestSummaryEdit: undefined;
  Dashboard: undefined;
  MyTests: undefined;
  ChangePassword: undefined;
  Favorites: undefined;
  EmotionalThermometer: undefined;
  Settings: undefined;
  Subscription: undefined;
  Invoices: undefined;
  TestFinished: undefined;
};

export type NavigationProp = import('@react-navigation/native').NavigationProp<RootStackParamList>;
export type RouteProp<T extends keyof RootStackParamList> = import('@react-navigation/native').RouteProp<RootStackParamList, T>;

// ===============================
// BASE TYPES
// ===============================

export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
  version?: number;
}

export interface TimestampedEntity {
  createdAt: string;
  updatedAt: string;
}

export interface SoftDeletableEntity extends TimestampedEntity {
  deletedAt?: string;
  isDeleted?: boolean;
}

// ===============================
// USER TYPES
// ===============================

export interface UserProfile {
  bio?: string;
  location?: string;
  website?: string;
  dateOfBirth?: string;
  phone?: string;
  socialLinks?: Record<string, string>;
  interests?: string[];
  skills?: string[];
  goals?: string[];
}

export interface UserSubscription {
  type: 'free' | 'premium' | 'enterprise';
  status: 'active' | 'expired' | 'cancelled' | 'suspended';
  startDate: string;
  endDate?: string;
  renewalDate?: string;
  features: string[];
  limits?: Record<string, number>;
}

export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  sms: boolean;
  inApp: boolean;
  categories: {
    workouts: boolean;
    nutrition: boolean;
    progress: boolean;
    social: boolean;
    updates: boolean;
    marketing: boolean;
  };
}

export interface PrivacyPreferences {
  profileVisibility: 'public' | 'private' | 'friends';
  searchable: boolean;
  showOnlineStatus: boolean;
  analyticsOptOut: boolean;
  dataProcessingConsent: boolean;
}

export interface UserPreferences {
  language: string;
  timezone: string;
  theme: 'light' | 'dark' | 'system';
  currency: string;
  dateFormat: string;
  timeFormat: '12h' | '24h';
  notifications: NotificationPreferences;
  privacy: PrivacyPreferences;
}

export interface User extends BaseEntity {
  email: string;
  firstName: string;
  lastName: string;
  username?: string;
  avatar?: string;
  status?: 'active' | 'inactive' | 'suspended' | 'deleted'; // Made optional for backward compatibility
  emailVerified?: boolean; // Made optional for backward compatibility
  phoneVerified?: boolean;
  profile?: UserProfile; // Made optional for backward compatibility
  subscription?: UserSubscription; // Made optional for backward compatibility
  preferences?: UserPreferences; // Made optional for backward compatibility
  lastLoginAt?: string;
  loginCount?: number;
}

// User-related utility types
export type UserStatus = User['status'];
export type SubscriptionType = UserSubscription['type'];
export type SubscriptionStatus = UserSubscription['status'];
export type PublicUser = Pick<User, 'id' | 'firstName' | 'lastName' | 'username' | 'avatar'>;
export type UserSummary = PublicUser & Pick<User, 'status' | 'lastLoginAt'>;

// ===============================
// Authentication Response Types
export interface AuthResponse {
  user: User;
  tokens?: AuthTokens; // Made optional for backward compatibility
  token: string; // Legacy field for backward compatibility
  refreshToken?: string; // Legacy field for backward compatibility
  permissions?: string[];
  session?: SessionInfo;
}

export interface SessionInfo {
  sessionId: string;
  deviceId: string;
  ipAddress: string;
  userAgent: string;
  loginAt: string;
  expiresAt: string;
}
// ===============================

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  tokenType: 'Bearer';
  expiresIn: number;
  expiresAt: string;
  scope?: string[];
}

export interface SessionInfo {
  sessionId: string;
  deviceId: string;
  deviceName?: string;
  ipAddress: string;
  userAgent: string;
  location?: {
    country?: string;
    city?: string;
    coordinates?: [number, number];
  };
  loginAt: string;
  expiresAt: string;
  lastActivityAt: string;
  isCurrentSession?: boolean;
}

export interface AuthState {
  isLoading: boolean;
  isAuthenticated: boolean;
  isInitialized: boolean;
  user: User | null;
  tokens: AuthTokens | null;
  token: string | null; // Legacy field for backward compatibility
  refreshToken?: string | null; // Legacy field for backward compatibility  
  session: SessionInfo | null;
  permissions: string[];
  error: string | null;
  // 2FA-related state
  requires2FA: boolean;
  twoFAMethod?: string;
  twoFAUserEmail?: string;
  twoFAUserPhone?: string;
}

// Authentication request/response types
export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
  deviceId?: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  username?: string;
  acceptTerms: boolean;
  subscribeNewsletter?: boolean;
  referralCode?: string;
}

export interface LoginResponse {
  user: User;
  tokens: AuthTokens;
  permissions: string[];
  session: SessionInfo;
  isFirstLogin?: boolean;
  requiresPasswordChange?: boolean;
  requiresMFA?: boolean;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  tokens: AuthTokens;
  session?: SessionInfo;
}

// ===============================
// WORKOUT & FITNESS TYPES
// ===============================

export interface Exercise extends BaseEntity {
  name: string;
  description?: string;
  instructions?: string[];
  category: string;
  muscleGroups: string[];
  equipment: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration?: number; // in seconds
  calories?: number;
  imageUrl?: string;
  videoUrl?: string;
  tags: string[];
  isPublic: boolean;
  authorId: string;
}

export interface WorkoutSet {
  id: string;
  exerciseId: string;
  reps?: number;
  weight?: number;
  duration?: number; // in seconds
  distance?: number; // in meters
  restTime?: number; // in seconds
  notes?: string;
  completed: boolean;
}

export interface Workout extends BaseEntity {
  name: string;
  description?: string;
  type: 'strength' | 'cardio' | 'flexibility' | 'sports' | 'custom';
  difficulty: Exercise['difficulty'];
  estimatedDuration: number; // in minutes
  sets: WorkoutSet[];
  tags: string[];
  isTemplate: boolean;
  isPublic: boolean;
  authorId: string;
  completedCount: number;
  averageRating?: number;
}

export interface WorkoutSession extends BaseEntity {
  workoutId: string;
  userId: string;
  startedAt: string;
  completedAt?: string;
  duration?: number; // in minutes
  caloriesBurned?: number;
  sets: WorkoutSet[];
  notes?: string;
  rating?: number;
  status: 'planned' | 'in-progress' | 'completed' | 'cancelled';
}

// ===============================
// PROGRESS & ANALYTICS TYPES
// ===============================

export interface ProgressMetric {
  date: string;
  value: number;
  unit: string;
  category: string;
  notes?: string;
}

export interface ProgressGoal extends BaseEntity {
  userId: string;
  title: string;
  description?: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  category: string;
  targetDate: string;
  status: 'active' | 'completed' | 'paused' | 'cancelled';
  isPublic: boolean;
}

export interface Achievement extends BaseEntity {
  userId: string;
  type: 'workout' | 'streak' | 'goal' | 'milestone' | 'social';
  title: string;
  description: string;
  iconUrl?: string;
  badgeUrl?: string;
  points: number;
  unlockedAt: string;
  isRare: boolean;
  shareableUrl?: string;
}

// ===============================
// SOCIAL TYPES
// ===============================

export interface Follow extends BaseEntity {
  followerId: string;
  followingId: string;
  status: 'pending' | 'accepted' | 'blocked';
}

export interface Comment extends BaseEntity {
  authorId: string;
  parentId?: string; // for replies
  content: string;
  entityType: 'workout' | 'post' | 'achievement';
  entityId: string;
  likesCount: number;
  isLiked?: boolean;
  isEdited: boolean;
}

export interface Like extends BaseEntity {
  userId: string;
  entityType: Comment['entityType'];
  entityId: string;
}

// ===============================
// CONTENT TYPES
// ===============================

export interface MediaFile {
  id: string;
  url: string;
  type: 'image' | 'video' | 'audio';
  mimeType: string;
  size: number;
  dimensions?: {
    width: number;
    height: number;
  };
  duration?: number; // for video/audio
  thumbnailUrl?: string;
  alt?: string;
}

export interface Post extends BaseEntity {
  authorId: string;
  title?: string;
  content: string;
  type: 'text' | 'workout' | 'achievement' | 'progress';
  media?: MediaFile[];
  tags: string[];
  isPublic: boolean;
  commentsCount: number;
  likesCount: number;
  sharesCount: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
}

// ===============================
// UTILITY TYPES
// ===============================

export type EntityStatus = 'active' | 'inactive' | 'suspended' | 'deleted';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type Theme = 'light' | 'dark' | 'system';
export type Currency = 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD';
export type Language = 'en' | 'es' | 'fr' | 'de' | 'pt' | 'it';

// Branded types for type safety
export type UserId = string & { __brand: 'UserId' };
export type WorkoutId = string & { __brand: 'WorkoutId' };
export type ExerciseId = string & { __brand: 'ExerciseId' };
export type SessionId = string & { __brand: 'SessionId' };

// Conditional types for different entity states
export type LoadingEntity<T> = T & { __loading?: boolean };
export type ErrorEntity<T> = T & { __error?: string };
export type CachedEntity<T> = T & { __cached?: boolean; __cacheTime?: number };

// Utility types for forms and API
export type CreateEntityRequest<T extends BaseEntity> = Omit<T, 'id' | 'createdAt' | 'updatedAt' | 'version'>;
export type UpdateEntityRequest<T extends BaseEntity> = Partial<Omit<T, 'id' | 'createdAt' | 'updatedAt'>> & { id: string };
export type EntityResponse<T> = T & { __timestamp?: string };
