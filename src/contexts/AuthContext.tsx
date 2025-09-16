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
  | { type: 'UPDATE_USER'; payload: Partial<User> };

// Auth Context Type
interface AuthContextType {
  state: AuthState;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (userData: Partial<User>) => void;
  clearError: () => void;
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
        error: action.payload,
      };

    case 'AUTH_LOGOUT':
      return initialState;

    case 'UPDATE_USER':
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null,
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
          dispatch({ type: 'AUTH_LOADING', payload: false });
        }
      } catch (error) {
        dispatch({ type: 'AUTH_LOADING', payload: false });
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
  const logout = async (): Promise<void> => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      await SecureStorageService.multiRemove([
        STORAGE_KEYS.auth.token,
        STORAGE_KEYS.auth.refreshToken,
        STORAGE_KEYS.auth.user,
      ]);
      dispatch({ type: 'AUTH_LOGOUT' });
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

  return (
    <AuthContext.Provider value={{ state, login, logout, updateUser, clearError }}>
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
