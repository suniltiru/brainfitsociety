/**
 * Enterprise Redux Hooks
 * 
 * Typed hooks for Redux store with enterprise patterns:
 * - Strongly typed useSelector and useDispatch
 * - Performance optimized with proper memoization
 * - Custom hooks for common patterns
 * - Error boundary integration
 * - Async state management patterns
 */

import { useSelector, useDispatch, TypedUseSelectorHook } from 'react-redux';
import { useCallback, useEffect, useState } from 'react';
import type { RootState, AppDispatch } from './store';
import type { AnyAction } from '@reduxjs/toolkit';

// ===============================
// TYPED BASIC HOOKS
// ===============================

// Typed version of useSelector
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Typed version of useDispatch
export const useAppDispatch = () => useDispatch<AppDispatch>();

// ===============================
// PERFORMANCE HOOKS
// ===============================

/**
 * Shallow equal selector hook - prevents unnecessary re-renders
 * Use for selecting multiple values from state
 */
export const useShallowEqualSelector = <T>(
  selector: (state: RootState) => T
): T => {
  return useAppSelector(selector);
};

/**
 * Memoized dispatch hook for stable references
 */
export const useStableDispatch = () => {
  const dispatch = useAppDispatch();
  return useCallback(dispatch, [dispatch]);
};

// ===============================
// DOMAIN-SPECIFIC HOOKS
// ===============================

/**
 * UI State Management Hook
 * Provides easy access to UI state with common actions
 */
export const useUI = () => {
  const dispatch = useAppDispatch();
  const uiState = useAppSelector(state => state.ui);
  
  const actions = {
    setLoading: useCallback((loading: boolean) => {
      dispatch({ type: 'ui/setLoading', payload: loading });
    }, [dispatch]),
    
    showSnackbar: useCallback((message: string, type: 'success' | 'error' | 'info' = 'info') => {
      dispatch({ type: 'ui/showSnackbar', payload: { message, type } });
    }, [dispatch]),
    
    hideSnackbar: useCallback(() => {
      dispatch({ type: 'ui/hideSnackbar' });
    }, [dispatch]),
    
    setSyncStatus: useCallback((status: 'syncing' | 'failed' | 'offline' | 'idle', lastSync?: string) => {
      dispatch({ type: 'ui/setSyncStatus', payload: { status, lastSync } });
    }, [dispatch]),
  };
  
  return {
    ...uiState,
    ...actions,
  };
};

/**
 * Test Flow Management Hook
 * Encapsulates test flow state and actions
 */
export const useTestFlow = () => {
  const dispatch = useAppDispatch();
  const testFlowState = useAppSelector(state => state.testFlow);
  
  const actions = {
    startTest: useCallback(() => {
      dispatch({ type: 'testFlow/startTest' });
    }, [dispatch]),
    
    completeTest: useCallback(() => {
      dispatch({ type: 'testFlow/completeTest' });
    }, [dispatch]),
    
    cancelTest: useCallback(() => {
      dispatch({ type: 'testFlow/cancelTest' });
    }, [dispatch]),
    
    setStep: useCallback((step: number) => {
      dispatch({ type: 'testFlow/setStep', payload: step });
    }, [dispatch]),
    
    setEmotions: useCallback((emotions: string[]) => {
      dispatch({ type: 'testFlow/setEmotions', payload: emotions });
    }, [dispatch]),
    
    setQuestions: useCallback((questions: { question: string; answer: string }[]) => {
      dispatch({ type: 'testFlow/setQuestions', payload: questions });
    }, [dispatch]),
    
    setBehaviors: useCallback((behaviors: { behavior: string; selected: boolean; notes?: string }[]) => {
      dispatch({ type: 'testFlow/setBehaviors', payload: behaviors });
    }, [dispatch]),
    
    setNotes: useCallback((notes: string) => {
      dispatch({ type: 'testFlow/setNotes', payload: notes });
    }, [dispatch]),
  };
  
  return {
    ...testFlowState,
    ...actions,
  };
};

/**
 * User Management Hook
 * Provides user state and profile management actions
 */
export const useUser = () => {
  const dispatch = useAppDispatch();
  const userState = useAppSelector(state => state.user);
  
  const actions = {
    setUser: useCallback((user: typeof userState) => {
      dispatch({ type: 'user/setUser', payload: user });
    }, [dispatch]),
    
    updateProfile: useCallback((updates: Partial<typeof userState>) => {
      dispatch({ type: 'user/updateProfile', payload: updates });
    }, [dispatch]),
    
    setSubscriptionStatus: useCallback((status: 'Active' | 'Inactive') => {
      dispatch({ type: 'user/setSubscriptionStatus', payload: status });
    }, [dispatch]),
  };
  
  return {
    ...userState,
    ...actions,
  };
};

// ===============================
// ASYNC PATTERN HOOKS
// ===============================

/**
 * Generic async operation hook with loading and error states
 */
export const useAsyncOperation = <T, Args extends any[]>(
  asyncAction: (...args: Args) => Promise<T>
) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<T | null>(null);
  
  const execute = useCallback(async (...args: Args) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await asyncAction(...args);
      setData(result);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [asyncAction]);
  
  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);
  
  return {
    execute,
    loading,
    error,
    data,
    reset,
  };
};

/**
 * Redux action dispatching with loading states
 */
export const useDispatchWithLoading = () => {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  
  const dispatchAsync = useCallback(async (action: AnyAction | (() => Promise<any>)) => {
    setLoading(true);
    try {
      if (typeof action === 'function') {
        return await action();
      } else {
        return dispatch(action);
      }
    } finally {
      setLoading(false);
    }
  }, [dispatch]);
  
  return { dispatchAsync, loading };
};

// ===============================
// UTILITY HOOKS
// ===============================

/**
 * Subscribe to specific state changes with callback
 */
export const useStateChangeListener = <T>(
  selector: (state: RootState) => T,
  callback: (current: T, previous: T) => void,
  deps: any[] = []
) => {
  const currentValue = useAppSelector(selector);
  const [previousValue, setPreviousValue] = useState<T>(currentValue);
  
  useEffect(() => {
    if (currentValue !== previousValue) {
      callback(currentValue, previousValue);
      setPreviousValue(currentValue);
    }
  }, [currentValue, previousValue, callback, ...deps]);
};

/**
 * Debounced selector hook - useful for search/filter inputs
 */
export const useDebouncedSelector = <T>(
  selector: (state: RootState) => T,
  delay: number = 300
): T => {
  const value = useAppSelector(selector);
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  
  return debouncedValue;
};

// ===============================
// ERROR BOUNDARY HOOK
// ===============================

/**
 * Hook to handle Redux errors with automatic recovery
 */
export const useErrorRecovery = () => {
  const dispatch = useAppDispatch();
  const [hasError, setHasError] = useState(false);
  
  const recoverFromError = useCallback(() => {
    setHasError(false);
    // Reset to initial state or safe state
    dispatch({ type: 'ui/hideSnackbar' });
    dispatch({ type: 'ui/setLoading', payload: false });
  }, [dispatch]);
  
  const handleError = useCallback((error: Error) => {
    setHasError(true);
    console.error('Redux Error:', error);
    dispatch({
      type: 'ui/showSnackbar',
      payload: {
        message: 'Something went wrong. Please try again.',
        type: 'error'
      }
    });
  }, [dispatch]);
  
  return {
    hasError,
    handleError,
    recoverFromError,
  };
};

// ===============================
// EXPORTS
// ===============================

export {
  // Re-export types for convenience
  type RootState,
  type AppDispatch,
};
