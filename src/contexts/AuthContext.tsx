// Clean AuthContext - Production-Ready Authentication
import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '../services';
import { STORAGE_KEYS, ERROR_MESSAGES } from '../constants';
import type { User, AuthState, LoginCredentials } from '../types';

// Auth Actions
type AuthAction =
  | { type: 'AUTH_LOADING'; payload: boolean }
  | { type: 'AUTH_SUCCESS'; payload: { user: User; token: string; refreshToken: string } }
  | { type: 'AUTH_ERROR'; payload: string }
  | { type: 'AUTH_LOGOUT' }
  | { type: 'AUTH_INITIALIZED' }
  | { type: 'UPDATE_USER'; payload: Partial<User> }
  | { type: 'REQUIRE_2FA'; payload: { method: string; userEmail?: string; userPhone?: string } }
  | { type: '2FA_SUCCESS' }
  | { type: '2FA_ERROR'; payload: string };

// Auth Context Type
interface AuthContextType {
  state: AuthState;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<{ redirectTo?: string }>;
  updateUser: (userData: Partial<User>) => void;
  clearError: () => void;
  complete2FA: (code: string, method: 'sms' | 'totp' | 'backup') => Promise<void>;
}

// Initial State
const initialState: AuthState = {
  isLoading: false,
  isAuthenticated: false,
  isInitialized: false,
  user: null,
  tokens: null,
  token: null,
  refreshToken: null,
  session: null,
  permissions: [],
  error: null,
  requires2FA: false,
  twoFAMethod: undefined,
  twoFAUserEmail: undefined,
  twoFAUserPhone: undefined,
};

// Auth Reducer
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'AUTH_LOADING':
      return { ...state, isLoading: action.payload, error: null };

    case 'AUTH_SUCCESS':
      return {
        ...state,
        isLoading: false,
        isAuthenticated: true,
        isInitialized: true,
        user: action.payload.user,
        token: action.payload.token,
        refreshToken: action.payload.refreshToken,
        error: null,
      };

    case 'AUTH_ERROR':
      return {
        ...state,
        isLoading: false,
        isAuthenticated: false,
        user: null,
        token: null,
        refreshToken: null,
        requires2FA: false,
        twoFAMethod: undefined,
        twoFAUserEmail: undefined,
        twoFAUserPhone: undefined,
        error: action.payload,
      };

    case 'AUTH_LOGOUT':
      return {
        ...initialState,
        isInitialized: true, // Keep initialized state
      };

    case 'AUTH_INITIALIZED':
      return {
        ...state,
        isLoading: false,
        isInitialized: true,
      };

    case 'UPDATE_USER':
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
      };

    case 'REQUIRE_2FA':
      return {
        ...state,
        isLoading: false,
        requires2FA: true,
        twoFAMethod: action.payload.method,
        twoFAUserEmail: action.payload.userEmail,
        twoFAUserPhone: action.payload.userPhone,
        error: null,
      };

    case '2FA_SUCCESS':
      return {
        ...state,
        isLoading: false,
        requires2FA: false,
        twoFAMethod: undefined,
        twoFAUserEmail: undefined,
        twoFAUserPhone: undefined,
        error: null,
      };

    case '2FA_ERROR':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    default:
      return state;
  }
};

// Create Context
const AuthContext = createContext<AuthContextType | null>(null);

// Storage Service
class SecureStorageService {
  static async setItem(key: string, value: string): Promise<void> {
    await AsyncStorage.setItem(key, value);
  }

  static async getItem(key: string): Promise<string | null> {
    return await AsyncStorage.getItem(key);
  }

  static async removeItem(key: string): Promise<void> {
    await AsyncStorage.removeItem(key);
  }

  static async multiRemove(keys: string[]): Promise<void> {
    await AsyncStorage.multiRemove(keys);
  }
}

// Auth Provider Component
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Initialize auth state
  useEffect(() => {
    const initializeAuth = async () => {
      dispatch({ type: 'AUTH_LOADING', payload: true });

      try {
        const [token, refreshToken, userStr] = await Promise.all([
          SecureStorageService.getItem(STORAGE_KEYS.auth.token),
          SecureStorageService.getItem(STORAGE_KEYS.auth.refreshToken),
          SecureStorageService.getItem(STORAGE_KEYS.auth.user),
        ]);

        if (token && userStr) {
          const user = JSON.parse(userStr);
          dispatch({
            type: 'AUTH_SUCCESS',
            payload: { user, token, refreshToken: refreshToken || '' },
          });
        } else {
          dispatch({ type: 'AUTH_INITIALIZED' });
        }
      } catch (error) {
        dispatch({ type: 'AUTH_INITIALIZED' });
      }
    };

    initializeAuth();
  }, []);

  // Login function
  const login = async (credentials: LoginCredentials): Promise<void> => {
    dispatch({ type: 'AUTH_LOADING', payload: true });

    try {
      const response = await authService.login({
        email: credentials.email,
        password: credentials.password
      });
      
      if (response.success && response.data) {
        // Check if 2FA is required
        if (response.data.requires2FA) {
          dispatch({
            type: 'REQUIRE_2FA',
            payload: {
              method: response.data.user2FAMethod || 'sms',
              userEmail: credentials.email,
              userPhone: response.data.user?.phone,
            },
          });
          return; // Don't complete login yet
        }

        // Complete normal login (no 2FA required)
        const { user, tokens } = response.data;

        // Transform the service user to our app User type
        const appUser: User = {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          avatar: user.avatar,
          createdAt: user.createdAt || new Date().toISOString(),
          updatedAt: user.updatedAt || new Date().toISOString(),
        };

        await Promise.all([
          SecureStorageService.setItem(STORAGE_KEYS.auth.token, tokens.accessToken),
          SecureStorageService.setItem(STORAGE_KEYS.auth.refreshToken, tokens.refreshToken),
          SecureStorageService.setItem(STORAGE_KEYS.auth.user, JSON.stringify(appUser)),
        ]);

        dispatch({ 
          type: 'AUTH_SUCCESS', 
          payload: { 
            user: appUser, 
            token: tokens.accessToken, 
            refreshToken: tokens.refreshToken 
          } 
        });
      } else {
        throw new Error(response.error || ERROR_MESSAGES.unknown);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : ERROR_MESSAGES.unknown;
      dispatch({ type: 'AUTH_ERROR', payload: errorMessage });
      throw error;
    }
  };

  // Logout function
  const logout = async (): Promise<{ redirectTo?: string }> => {
    console.log('🚪 AuthContext: logout() called');
    try {
      const response = await authService.logout();
      console.log('🚪 AuthContext: logout API response:', response);
      
      // Clear local storage
      await SecureStorageService.multiRemove([
        STORAGE_KEYS.auth.token,
        STORAGE_KEYS.auth.refreshToken,
        STORAGE_KEYS.auth.user,
      ]);
      console.log('🚪 AuthContext: local storage cleared');
      
      dispatch({ type: 'AUTH_LOGOUT' });
      console.log('🚪 AuthContext: AUTH_LOGOUT dispatched');
      
      return response.data || { redirectTo: '/login' };
    } catch (error) {
      console.error('🚪 AuthContext: logout error:', error);
      
      // Even if API call fails, clear local data
      await SecureStorageService.multiRemove([
        STORAGE_KEYS.auth.token,
        STORAGE_KEYS.auth.refreshToken,
        STORAGE_KEYS.auth.user,
      ]);
      console.log('🚪 AuthContext: local storage cleared after error');
      
      dispatch({ type: 'AUTH_LOGOUT' });
      console.log('🚪 AuthContext: AUTH_LOGOUT dispatched after error');
      return { redirectTo: '/login' };
    }
  };

  // Update user function
  const updateUser = (userData: Partial<User>): void => {
    dispatch({ type: 'UPDATE_USER', payload: userData });
    
    if (state.user) {
      const updatedUser = { ...state.user, ...userData };
      SecureStorageService.setItem(STORAGE_KEYS.auth.user, JSON.stringify(updatedUser));
    }
  };

  // Clear error function
  const clearError = (): void => {
    if (state.error) {
      dispatch({ type: 'AUTH_LOADING', payload: false });
    }
  };

  // Complete 2FA verification and login
  const complete2FA = async (code: string, method: 'sms' | 'totp' | 'backup'): Promise<void> => {
    dispatch({ type: 'AUTH_LOADING', payload: true });

    try {
      const response = await authService.complete2FALogin(code, method);
      
      if (response.success && response.data) {
        const { user, tokens } = response.data;

        // Transform the service user to our app User type
        const appUser: User = {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          avatar: user.avatar,
          createdAt: user.createdAt || new Date().toISOString(),
          updatedAt: user.updatedAt || new Date().toISOString(),
        };

        await Promise.all([
          SecureStorageService.setItem(STORAGE_KEYS.auth.token, tokens.accessToken),
          SecureStorageService.setItem(STORAGE_KEYS.auth.refreshToken, tokens.refreshToken),
          SecureStorageService.setItem(STORAGE_KEYS.auth.user, JSON.stringify(appUser)),
        ]);

        dispatch({ type: '2FA_SUCCESS' });
        dispatch({ 
          type: 'AUTH_SUCCESS', 
          payload: { 
            user: appUser, 
            token: tokens.accessToken, 
            refreshToken: tokens.refreshToken 
          } 
        });
      } else {
        throw new Error(response.error || '2FA verification failed');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '2FA verification failed';
      dispatch({ type: '2FA_ERROR', payload: errorMessage });
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ state, login, logout, updateUser, clearError, complete2FA }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
