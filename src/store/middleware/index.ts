/**
 * Enterprise Redux Middleware Stack
 * 
 * Comprehensive middleware configuration for:
 * - Development tools
 * - Logging
 * - Performance monitoring
 * - Error handling
 * - Analytics
 */

import {
  Middleware,
  MiddlewareAPI,
  Dispatch,
  AnyAction,
  isRejectedWithValue,
} from '@reduxjs/toolkit';
import { RootState } from '../store';

// ===============================
// LOGGING MIDDLEWARE
// ===============================

export const loggerMiddleware: Middleware<{}, RootState> = (store) => (next) => (action) => {
  if (__DEV__) {
    const prevState = store.getState();
    const typedAction = action as AnyAction;
    console.group(`🔄 Action: ${typedAction.type}`);
    console.log('📥 Previous State:', prevState);
    console.log('⚡ Action:', typedAction);
    
    const result = next(action);
    
    console.log('📤 Next State:', store.getState());
    console.groupEnd();
    
    return result;
  }
  
  return next(action);
};

// ===============================
// ERROR HANDLING MIDDLEWARE
// ===============================

export const errorMiddleware: Middleware<{}, RootState> = (store) => (next) => (action) => {
  // Handle rejected async thunks
  if (isRejectedWithValue(action)) {
    console.error('🚨 Async Thunk Rejected:', {
      type: action.type,
      error: action.payload,
      meta: action.meta,
    });
    
    // You can dispatch a global error action here
    const errorPayload = action.payload as any;
    store.dispatch({
      type: 'ui/showSnackbar',
      payload: {
        message: `Error: ${errorPayload?.message || 'Something went wrong'}`,
        type: 'error'
      }
    });
  }
  
  return next(action);
};

// ===============================
// PERFORMANCE MIDDLEWARE
// ===============================

export const performanceMiddleware: Middleware<{}, RootState> = (store) => (next) => (action) => {
  if (__DEV__) {
    const start = performance.now();
    const result = next(action);
    const end = performance.now();
    
    const duration = end - start;
    const typedAction = action as AnyAction;
    if (duration > 10) { // Log slow actions (>10ms)
      console.warn(`⚠️ Slow Action: ${typedAction.type} took ${duration.toFixed(2)}ms`);
    }
    
    return result;
  }
  
  return next(action);
};

// ===============================
// ANALYTICS MIDDLEWARE
// ===============================

export const analyticsMiddleware: Middleware<{}, RootState> = (store) => (next) => (action) => {
  // Track important user actions
  const trackableActions = [
    'testFlow/startTest',
    'testFlow/completeTest',
    'user/setUser',
    'user/updateProfile',
  ];
  
  const typedAction = action as AnyAction;
  if (trackableActions.some(type => typedAction.type.startsWith(type))) {
    // In a real app, you'd send this to your analytics service
    if (__DEV__) {
      console.log('📊 Analytics Event:', {
        action: typedAction.type,
        timestamp: new Date().toISOString(),
        payload: typedAction.payload,
      });
    }
  }
  
  return next(action);
};

// ===============================
// CRASH REPORTING MIDDLEWARE
// ===============================

export const crashReportingMiddleware: Middleware<{}, RootState> = (store) => (next) => (action) => {
  try {
    return next(action);
  } catch (error) {
    console.error('💥 Redux Action Crash:', {
      action,
      error,
      state: store.getState(),
      timestamp: new Date().toISOString(),
    });
    
    // In production, send to crash reporting service (Sentry, Bugsnag, etc.)
    if (!__DEV__) {
      // crashReportingService.captureException(error, {
      //   extra: { action, state: store.getState() }
      // });
    }
    
    throw error;
  }
};

// ===============================
// EXPORT MIDDLEWARE ARRAY
// ===============================

export const enterpriseMiddleware = [
  loggerMiddleware,
  errorMiddleware,
  performanceMiddleware,
  analyticsMiddleware,
  crashReportingMiddleware,
];

export default enterpriseMiddleware;
