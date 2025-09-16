/**
 * Enterprise Async Thunks
 * 
 * Centralized async actions with proper error handling:
 * - API integration patterns
 * - Loading state management
 * - Error handling and recovery
 * - Optimistic updates
 * - Retry logic
 */

import { createAsyncThunk } from '@reduxjs/toolkit';
import { RootState } from './store';
import * as apiService from '../utils/api';
import { TestFlowState } from './testFlowSlice';
import { UserState } from './userSlice';

// ===============================
// USER ASYNC THUNKS
// ===============================

/**
 * Fetch current user profile
 */
export const fetchUserProfile = createAsyncThunk<
  UserState,
  void,
  { state: RootState; rejectValue: string }
>(
  'user/fetchProfile',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState();
      // Add authentication logic here
      
      const response = await fetch(`${apiService.API_URL}/user/me`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          // Add auth headers here: 'Authorization': `Bearer ${token}`
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const userData = await response.json();
      return userData;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch user profile';
      return rejectWithValue(message);
    }
  }
);

/**
 * Update user profile
 */
export const updateUserProfile = createAsyncThunk<
  UserState,
  Partial<UserState>,
  { state: RootState; rejectValue: string }
>(
  'user/updateProfile',
  async (profileData, { getState, rejectWithValue }) => {
    try {
      const response = await fetch(`${apiService.API_URL}/user/profile`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          // Add auth headers here
        },
        body: JSON.stringify(profileData),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const updatedUser = await response.json();
      return updatedUser;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update profile';
      return rejectWithValue(message);
    }
  }
);

/**
 * Update subscription status
 */
export const updateSubscriptionStatus = createAsyncThunk<
  'Active' | 'Inactive',
  'Active' | 'Inactive',
  { state: RootState; rejectValue: string }
>(
  'user/updateSubscription',
  async (status, { rejectWithValue }) => {
    try {
      const response = await fetch(`${apiService.API_URL}/user/subscription`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          // Add auth headers here
        },
        body: JSON.stringify({ status }),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return status;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update subscription';
      return rejectWithValue(message);
    }
  }
);

// ===============================
// TEST FLOW ASYNC THUNKS
// ===============================

/**
 * Submit test flow data
 */
export const submitTestFlow = createAsyncThunk<
  { success: boolean; testId: string },
  TestFlowState,
  { state: RootState; rejectValue: string }
>(
  'testFlow/submit',
  async (testData, { getState, rejectWithValue }) => {
    try {
      const response = await apiService.saveTestToBackend({
        ...testData,
        timestamp: new Date().toISOString(),
        userId: getState().user.email, // or user ID
      });
      
      return { success: true, testId: response.id };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to submit test';
      return rejectWithValue(message);
    }
  }
);

/**
 * Load test draft from server
 */
export const loadTestDraft = createAsyncThunk<
  TestFlowState | null,
  void,
  { state: RootState; rejectValue: string }
>(
  'testFlow/loadDraft',
  async (_, { getState, rejectWithValue }) => {
    try {
      const response = await fetch(`${apiService.API_URL}/tests/draft`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          // Add auth headers here
        },
      });
      
      if (response.status === 404) {
        // No draft exists, return null
        return null;
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const draftData = await response.json();
      return draftData;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load test draft';
      return rejectWithValue(message);
    }
  }
);

/**
 * Save test draft to server
 */
export const saveTestDraft = createAsyncThunk<
  void,
  TestFlowState,
  { state: RootState; rejectValue: string }
>(
  'testFlow/saveDraft',
  async (testData, { rejectWithValue }) => {
    try {
      const response = await fetch(`${apiService.API_URL}/tests/draft`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Add auth headers here
        },
        body: JSON.stringify({
          ...testData,
          lastSaved: new Date().toISOString(),
        }),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to save test draft';
      return rejectWithValue(message);
    }
  }
);

// ===============================
// UI ASYNC THUNKS
// ===============================

/**
 * Sync app data with server
 */
export const syncAppData = createAsyncThunk<
  { lastSync: string },
  void,
  { state: RootState; rejectValue: string }
>(
  'ui/syncData',
  async (_, { getState, dispatch, rejectWithValue }) => {
    try {
      const lastSync = new Date().toISOString();
      
      // Sync user data
      await dispatch(fetchUserProfile()).unwrap();
      
      // Sync test drafts
      await dispatch(loadTestDraft()).unwrap();
      
      // You can add more sync operations here
      
      return { lastSync };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Sync failed';
      return rejectWithValue(message);
    }
  }
);

/**
 * Initialize app data on startup
 */
export const initializeApp = createAsyncThunk<
  { initialized: boolean },
  void,
  { state: RootState; rejectValue: string }
>(
  'ui/initialize',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      // Check network connectivity
      // Load cached data
      // Initialize services
      
      // Fetch essential data
      await dispatch(fetchUserProfile()).unwrap();
      
      return { initialized: true };
    } catch (error) {
      // App can still work with cached data, so don't completely fail
      console.warn('App initialization warning:', error);
      return { initialized: true };
    }
  }
);

// ===============================
// BACKGROUND SYNC THUNKS
// ===============================

/**
 * Background sync for offline capabilities
 */
export const backgroundSync = createAsyncThunk<
  void,
  void,
  { state: RootState; rejectValue: string }
>(
  'ui/backgroundSync',
  async (_, { getState, dispatch, rejectWithValue }) => {
    try {
      const state = getState();
      
      // Only sync if we have pending changes
      if (state.testFlow.inProgress || state.ui.syncStatus === 'failed') {
        await dispatch(syncAppData()).unwrap();
      }
    } catch (error) {
      // Background sync failures should not interrupt the user
      console.warn('Background sync failed:', error);
      return rejectWithValue('Background sync failed');
    }
  }
);

// ===============================
// RETRY LOGIC HELPERS
// ===============================

/**
 * Retry an async thunk with exponential backoff
 */
export const createRetryThunk = <T, P>(
  thunk: any,
  maxRetries: number = 3,
  baseDelay: number = 1000
) => {
  return createAsyncThunk<T, P, { rejectValue: string }>(
    `${thunk.type}/retry`,
    async (payload, { dispatch, rejectWithValue }) => {
      let lastError: any;
      
      for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
          const result = await dispatch(thunk(payload)).unwrap();
          return result;
        } catch (error) {
          lastError = error;
          
          if (attempt < maxRetries) {
            // Exponential backoff: 1s, 2s, 4s, etc.
            const delay = baseDelay * Math.pow(2, attempt);
            await new Promise(resolve => setTimeout(resolve, delay));
          }
        }
      }
      
      const message = lastError instanceof Error ? lastError.message : 'Max retries exceeded';
      return rejectWithValue(message);
    }
  );
};

// ===============================
// OPTIMISTIC UPDATES
// ===============================

/**
 * Update profile with optimistic updates
 */
export const updateProfileOptimistic = createAsyncThunk<
  UserState,
  Partial<UserState>,
  { state: RootState; rejectValue: { error: string; originalData: UserState } }
>(
  'user/updateProfileOptimistic',
  async (profileData, { getState, dispatch, rejectWithValue }) => {
    const currentUser = getState().user;
    
    try {
      // Optimistically apply changes first
      dispatch({ type: 'user/updateProfile', payload: profileData });
      
      // Then sync with server
      const result = await dispatch(updateUserProfile(profileData)).unwrap();
      return result;
    } catch (error) {
      // Revert changes on error
      const message = error instanceof Error ? error.message : 'Update failed';
      return rejectWithValue({ error: message, originalData: currentUser });
    }
  }
);

// ===============================
// EXPORTS
// ===============================

export default {
  // User thunks
  fetchUserProfile,
  updateUserProfile,
  updateSubscriptionStatus,
  updateProfileOptimistic,
  
  // Test flow thunks
  submitTestFlow,
  loadTestDraft,
  saveTestDraft,
  
  // UI thunks
  syncAppData,
  initializeApp,
  backgroundSync,
  
  // Utilities
  createRetryThunk,
};
