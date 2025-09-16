/**
 * Mock Data for Development and Testing
 * 
 * Centralized dummy data to simulate API responses
 * Easy to maintain and switch between mock and real data
 */

import type { User, AuthResponse, ApiResponse } from '../types';

// ===============================
// MOCK USER DATA
// ===============================

export const MOCK_USERS: User[] = [
  {
    id: '1',
    email: 'john.doe@example.com',
    firstName: 'John',
    lastName: 'Doe',
    avatar: 'https://via.placeholder.com/150/007BFF/FFFFFF?text=JD',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-09-13T14:45:00Z',
  },
  {
    id: '2',
    email: 'jane.smith@example.com',
    firstName: 'Jane',
    lastName: 'Smith',
    avatar: 'https://via.placeholder.com/150/28A745/FFFFFF?text=JS',
    createdAt: '2024-02-20T09:15:00Z',
    updatedAt: '2024-09-12T16:30:00Z',
  },
  {
    id: '3',
    email: 'demo@brainfitsociety.com',
    firstName: 'Demo',
    lastName: 'User',
    avatar: 'https://via.placeholder.com/150/43988E/FFFFFF?text=DU',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-09-13T12:00:00Z',
  }
];

// ===============================
// MOCK AUTHENTICATION RESPONSES
// ===============================

export const MOCK_LOGIN_RESPONSES: Record<string, AuthResponse> = {
  'john.doe@example.com': {
    user: MOCK_USERS[0],
    token: 'mock_jwt_token_john_doe_12345',
    refreshToken: 'mock_refresh_token_john_doe_67890',
  },
  'jane.smith@example.com': {
    user: MOCK_USERS[1],
    token: 'mock_jwt_token_jane_smith_54321',
    refreshToken: 'mock_refresh_token_jane_smith_09876',
  },
  'demo@brainfitsociety.com': {
    user: MOCK_USERS[2],
    token: 'mock_jwt_token_demo_user_11111',
    refreshToken: 'mock_refresh_token_demo_user_22222',
  }
};

// ===============================
// MOCK API RESPONSES
// ===============================

export const createMockApiResponse = <T>(data: T, message?: string): ApiResponse<T> => ({
  success: true,
  data,
  message: message || 'Operation successful',
});

export const createMockErrorResponse = <T = any>(error: string): ApiResponse<T> => ({
  success: false,
  error,
  data: undefined as T,
});

// ===============================
// MOCK DELAYS (Simulate Network)
// ===============================

export const MOCK_API_DELAYS = {
  FAST: 300,     // Fast response (300ms)
  MEDIUM: 800,   // Medium response (800ms) 
  SLOW: 1500,    // Slow response (1.5s)
  TIMEOUT: 5000, // Timeout simulation (5s)
} as const;

export const simulateNetworkDelay = (delay: number = MOCK_API_DELAYS.MEDIUM): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, delay));
};

// ===============================
// MOCK CREDENTIALS
// ===============================

export const VALID_MOCK_CREDENTIALS = [
  { email: 'john.doe@example.com', password: 'password123' },
  { email: 'jane.smith@example.com', password: 'secure456' },
  { email: 'demo@brainfitsociety.com', password: 'demo123' },
] as const;

export const isValidMockCredentials = (email: string, password: string): boolean => {
  return VALID_MOCK_CREDENTIALS.some(
    cred => cred.email === email && cred.password === password
  );
};

// ===============================
// MOCK TEST DATA
// ===============================

export const MOCK_TEST_RESPONSES = {
  wellnessScore: 85,
  emotionalState: 'balanced',
  cognitivePerformance: 78,
  stressLevel: 'low',
  recommendations: [
    'Continue with your mindfulness practice',
    'Consider adding more physical exercise',
    'Maintain regular sleep schedule'
  ]
};

// ===============================
// ENVIRONMENT FLAGS
// ===============================

export const MOCK_CONFIG = {
  // Network simulation
  NETWORK_DELAY_MIN: 500,
  NETWORK_DELAY_MAX: 1500,
  
  // API behavior
  SIMULATE_ERRORS: true,
  ERROR_RATE: 0.1, // 10% chance of errors
  
  // Environment flags  
  USE_MOCK_DATA: process.env.NODE_ENV === 'development', // Use mock data in development
  ENABLE_LOGGING: process.env.NODE_ENV === 'development',
};
