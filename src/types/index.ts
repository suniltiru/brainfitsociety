// Global Type Definitions for BrainFit Society
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  subscription?: {
    type: 'free' | 'premium' | 'pro';
    expiresAt?: string;
  };
  preferences?: {
    language: string;
    theme: 'light' | 'dark' | 'auto';
    notifications: boolean;
  };
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  isLoading: boolean;
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterCredentials extends LoginCredentials {
  firstName: string;
  lastName: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

export interface TokenResponse {
  token: string;
  refreshToken: string;
}

// Navigation Types
export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  TwoFactorAuth: undefined;
  Home: undefined;
  Dashboard: undefined;
  Welcome: undefined;
  Profile: undefined;
  MyTests: undefined;
  MyAccount: undefined;
  ChangePassword: undefined;
  Favorites: undefined;
  EmotionalThermometer: undefined;
  Settings: undefined;
  Subscription: undefined;
  TestStep1Emotions: undefined;
  TestStep2Questions: undefined;
  TestStep3Behaviors: undefined;
  TestStep4Summary: undefined;
  TestFinished: undefined;
};

// Test Flow Types
export interface EmotionData {
  id: string;
  name: string;
  intensity: number;
  category: 'positive' | 'negative' | 'neutral';
}

export interface QuestionData {
  id: string;
  text: string;
  type: 'scale' | 'multiple-choice' | 'text';
  options?: string[];
  answer?: string | number;
}

export interface BehaviorData {
  id: string;
  name: string;
  frequency: number;
  impact: 'positive' | 'negative';
}

export interface TestSession {
  id: string;
  userId: string;
  emotions: EmotionData[];
  questions: QuestionData[];
  behaviors: BehaviorData[];
  score: number;
  recommendations: string[];
  createdAt: string;
  completedAt?: string;
}

// Dashboard Types
export interface WellnessMetrics {
  score: number;
  trend: 'up' | 'down' | 'stable';
  trendValue: number;
  testsCompleted: number;
  streakDays: number;
  avgMoodScore: number;
}

export interface DashboardWidget {
  id: string;
  type: 'welcome' | 'wellness-score' | 'quick-actions' | 'progress' | 'activity';
  title: string;
  data?: any;
  visible: boolean;
  order: number;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Theme Types
export interface ThemeColors {
  primary: string;
  secondary: string;
  tertiary: string;
  surface: string;
  background: string;
  error: string;
  warning: string;
  success: string;
  info: string;
  onPrimary: string;
  onSurface: string;
  onBackground: string;
  outline: string;
}

export interface ThemeSpacing {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
}

// Form Types
export interface FormFieldProps {
  name: string;
  label?: string;
  placeholder?: string;
  required?: boolean;
  multiline?: boolean;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  error?: string;
  disabled?: boolean;
}

// Component Props Types
export interface BaseComponentProps {
  testID?: string;
  style?: any;
  children?: React.ReactNode;
}

export interface ButtonProps extends BaseComponentProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  icon?: string;
}

export interface ModalProps extends BaseComponentProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
}
