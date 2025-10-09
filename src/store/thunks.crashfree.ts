/**
 * Crash-Free Thunks
 * 
 * Safe Redux async actions that work without network dependencies
 * Uses MockServiceManager for standalone APK compatibility
 */

import { createAsyncThunk } from '@reduxjs/toolkit';
import { RootState } from './store';
import { mockService } from '../services/MockServiceManager';

console.log('🔧 Loading crash-free thunks');

// ===============================
// CRASH-FREE USER THUNKS
// ===============================

/**
 * Fetch current user profile - Crash-Free Version
 */
export const fetchUserProfile = createAsyncThunk<
  any, // Using any to avoid complex type issues
  void,
  { state: RootState; rejectValue: string }
>(
  'user/fetchProfile',
  async (_, { rejectWithValue }) => {
    try {
      console.log('🔧 Fetching user profile (crash-free mode)');
      
      // Use mock service instead of fetch
      const userData = await mockService.getUserProfile('1'); // Use mock user ID
      
      return userData;
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch user profile');
    }
  }
);

/**
 * Update user profile - Crash-Free Version
 */
export const updateUserProfile = createAsyncThunk<
  any,
  any,
  { state: RootState; rejectValue: string }
>(
  'user/updateProfile',
  async (updates, { rejectWithValue }) => {
    try {
      console.log('🔧 Updating user profile (crash-free mode)');
      
      // Use mock service instead of fetch
      const updatedUser = await mockService.updateUserProfile('1', updates);
      
      return updatedUser;
    } catch (error) {
      console.error('Failed to update user profile:', error);
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to update user profile');
    }
  }
);

/**
 * Submit test results - Crash-Free Version
 */
export const submitTestResults = createAsyncThunk<
  any,
  any,
  { state: RootState; rejectValue: string }
>(
  'testFlow/submitResults',
  async (testData, { dispatch, rejectWithValue }) => {
    try {
      console.log('🔧 Submitting test results (crash-free mode)');
      
      // Mock test submission
      const result = {
        id: `test_${Date.now()}`,
        score: Math.floor(Math.random() * 100),
        completed: true,
        submittedAt: new Date().toISOString(),
      };
      
      // Trigger user profile refresh after test submission
      await dispatch(fetchUserProfile()).unwrap();
      
      return result;
    } catch (error) {
      console.error('Failed to submit test results:', error);
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to submit test results');
    }
  }
);

// Export crash-free thunks
export default {
  fetchUserProfile,
  updateUserProfile,
  submitTestResults,
};