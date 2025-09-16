/**
 * Enterprise Redux Store Configuration
 * 
 * Comprehensive store setup with:
 * - Enhanced middleware stack
 * - Dev tools integration
 * - Performance monitoring
 * - Error handling
 * - Type safety
 */

import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './uiSlice';
import testFlowReducer from './testFlowSlice';
import userReducer from './userSlice';

// ===============================
// STORE CONFIGURATION
// ===============================

const store = configureStore({
  reducer: {
    ui: uiReducer,
    testFlow: testFlowReducer,
    user: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // RTK default middleware configuration
      serializableCheck: {
        // Ignore these action types in serializable checks
        ignoredActions: [
          'persist/PERSIST',
          'persist/REHYDRATE',
          'persist/PAUSE',
          'persist/PURGE',
          'persist/REGISTER',
        ],
      },
      immutableCheck: {
        // Enable in development only for performance
        warnAfter: 32,
      },
    }),
  // Enhanced dev tools configuration
  devTools: __DEV__ ? {
    name: 'BrainFit Society Store',
    trace: true,
    traceLimit: 25,
  } : false,
});

// ===============================
// TYPE DEFINITIONS
// ===============================

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// ===============================
// STORE INSTANCE METHODS
// ===============================

/**
 * Get store state snapshot for debugging
 */
const getStateSnapshot = () => {
  const state = store.getState();
  return {
    ui: {
      loading: state.ui.loading,
      syncStatus: state.ui.syncStatus,
      initialized: state.ui.initialized,
      networkStatus: state.ui.networkStatus,
    },
    testFlow: {
      inProgress: state.testFlow.inProgress,
      step: state.testFlow.step,
      sessionId: state.testFlow.sessionId,
      draftSaved: state.testFlow.draftSaved,
    },
    user: {
      name: state.user.name,
      profileCompletion: state.user.profileCompletion,
      subscriptionStatus: state.user.subscriptionStatus,
    },
    metadata: {
      timestamp: new Date().toISOString(),
      storeVersion: '1.0.0',
    },
  };
};

/**
 * Reset store to initial state (useful for logout)
 */
const resetStore = () => {
  store.dispatch({ type: 'user/resetUser' });
  store.dispatch({ type: 'testFlow/cancelTest' });
  store.dispatch({ type: 'ui/clearAllErrors' });
};

/**
 * Check if store has any loading states active
 */
const hasAnyLoading = (): boolean => {
  const state = store.getState();
  return (
    state.ui.loading ||
    state.ui.loadingStates.userProfile ||
    state.ui.loadingStates.testFlow ||
    state.ui.loadingStates.sync
  );
};

/**
 * Get all current errors from store
 */
const getAllErrors = (): string[] => {
  const state = store.getState();
  const errors: string[] = [];
  
  if (state.ui.errors.userProfile) errors.push(state.ui.errors.userProfile);
  if (state.ui.errors.testFlow) errors.push(state.ui.errors.testFlow);
  if (state.ui.errors.sync) errors.push(state.ui.errors.sync);
  
  state.testFlow.validationErrors.forEach((error: string) => errors.push(error));
  
  return errors.filter(Boolean);
};

// ===============================
// DEVELOPMENT HELPERS
// ===============================

if (__DEV__) {
  // Global store access for debugging
  (window as any).__REDUX_STORE__ = store;
  
  // Store state logging helper
  (window as any).__LOG_STORE_STATE__ = () => {
    console.log('🏪 Current Store State:', getStateSnapshot());
  };
  
  // Store reset helper
  (window as any).__RESET_STORE__ = () => {
    resetStore();
    console.log('🔄 Store Reset Complete');
  };
  
  // Error checking helper
  (window as any).__CHECK_ERRORS__ = () => {
    const errors = getAllErrors();
    console.log('🚨 Current Errors:', errors);
    return errors;
  };
}

// ===============================
// EXPORTS
// ===============================

export default store;

// Export store utilities
export {
  getStateSnapshot,
  resetStore,
  hasAnyLoading,
  getAllErrors,
};

// Re-export types for convenience
export type { UserState } from './userSlice';
export type { TestFlowState } from './testFlowSlice';
