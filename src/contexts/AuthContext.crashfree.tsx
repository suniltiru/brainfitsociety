// Crash-Free AuthContext - Uses MockServiceManager instead of AsyncStorage
import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { mockService, USE_MOCK_DATA } from '../services/MockServiceManager';
import type { User, AuthState, LoginCredentials } from '../types';

// **REMOVED CRASH-CAUSING IMPORTS:**
// ❌ import AsyncStorage from '@react-native-async-storage/async-storage';
// ❌ import { authService } from '../services'; // Uses external APIs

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
      return {
        ...state,
        isLoading: action.payload,
        error: null,
      };

    case 'AUTH_SUCCESS':
      console.log('🔐 AUTH_SUCCESS reducer - setting authenticated to true');
      return {
        ...state,
        isLoading: false,
        isAuthenticated: true,
        isInitialized: true,
        user: action.payload.user,
        token: action.payload.token,
        refreshToken: action.payload.refreshToken,
        tokens: {
          accessToken: action.payload.token,
          refreshToken: action.payload.refreshToken,
          tokenType: 'Bearer',
          expiresIn: 3600,
          expiresAt: new Date(Date.now() + 3600000).toISOString(),
        },
        error: null,
        requires2FA: false,
        twoFAMethod: undefined,
        twoFAUserEmail: undefined,
        twoFAUserPhone: undefined,
      };

    case 'AUTH_ERROR':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case 'AUTH_LOGOUT':
      return {
        ...initialState,
        isInitialized: true,
      };

    case 'AUTH_INITIALIZED':
      return {
        ...state,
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

// Auth Context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Auth Provider
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // **CRASH-FREE INITIALIZATION** - No AsyncStorage
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        console.log(`🔧 Auth initialized in ${USE_MOCK_DATA ? 'MOCK' : 'REAL'} mode`);
        
        // ❌ REMOVED: const token = await AsyncStorage.getItem('userToken');
        // ✅ CRASH-FREE: Use in-memory initialization only
        
        dispatch({ type: 'AUTH_INITIALIZED' });
      } catch (error) {
        console.error('Auth initialization error:', error);
        dispatch({ type: 'AUTH_INITIALIZED' });
      }
    };

    initializeAuth();
  }, []);

  // **CRASH-FREE LOGIN** - Uses MockServiceManager
  const login = async (credentials: LoginCredentials) => {
    console.log('🔐 Crash-free login attempt:', credentials.email);
    dispatch({ type: 'AUTH_LOADING', payload: true });

    try {
      const result = await mockService.login(credentials.email, credentials.password);
      console.log('🔐 Login successful:', { user: result.user?.email, hasToken: !!result.token });
      
      // ❌ REMOVED: await AsyncStorage.setItem('userToken', result.token);
      // ✅ CRASH-FREE: Store in memory only
      
      dispatch({
        type: 'AUTH_SUCCESS',
        payload: {
          user: result.user,
          token: result.token,
          refreshToken: result.refreshToken,
        },
      });
      
      console.log('🔐 Auth state updated - user should be authenticated');
      
    } catch (error: any) {
      console.log('🔐 Login error:', error.message);
      if (error.message === '2FA_REQUIRED') {
        dispatch({
          type: 'REQUIRE_2FA',
          payload: {
            method: 'totp',
            userEmail: credentials.email,
          },
        });
      } else {
        dispatch({
          type: 'AUTH_ERROR',
          payload: error.message || 'Login failed',
        });
      }
    }
  };

  // **CRASH-FREE 2FA** - Uses MockServiceManager
  const complete2FA = async (code: string, method: 'sms' | 'totp' | 'backup') => {
    if (!state.twoFAUserEmail) {
      dispatch({ type: '2FA_ERROR', payload: 'No 2FA session found' });
      return;
    }

    dispatch({ type: 'AUTH_LOADING', payload: true });

    try {
      const result = await mockService.verify2FA(state.twoFAUserEmail, code);
      
      // ❌ REMOVED: await AsyncStorage.setItem('userToken', result.token);
      // ✅ CRASH-FREE: Store in memory only
      
      dispatch({
        type: 'AUTH_SUCCESS',
        payload: {
          user: result.user,
          token: result.token,
          refreshToken: result.token, // Mock doesn't distinguish
        },
      });
      
    } catch (error: any) {
      dispatch({
        type: '2FA_ERROR',
        payload: error.message || '2FA verification failed',
      });
    }
  };

  // **CRASH-FREE LOGOUT** - Uses MockServiceManager
  const logout = async (): Promise<{ redirectTo?: string }> => {
    dispatch({ type: 'AUTH_LOADING', payload: true });

    try {
      await mockService.logout();
      
      // ❌ REMOVED: await AsyncStorage.removeItem('userToken');
      // ✅ CRASH-FREE: Clear memory only
      
      dispatch({ type: 'AUTH_LOGOUT' });
      
      return { redirectTo: 'login' };
    } catch (error) {
      console.error('Logout error:', error);
      // Still logout locally even if server call fails
      dispatch({ type: 'AUTH_LOGOUT' });
      return { redirectTo: 'login' };
    }
  };

  // Update user data
  const updateUser = (userData: Partial<User>) => {
    dispatch({ type: 'UPDATE_USER', payload: userData });
  };

  // Clear error
  const clearError = () => {
    dispatch({ type: 'AUTH_ERROR', payload: '' });
  };

  const contextValue: AuthContextType = {
    state,
    login,
    logout,
    updateUser,
    clearError,
    complete2FA,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook to use auth context
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;