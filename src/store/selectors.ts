/**
 * Enterprise Redux Selectors
 * 
 * Memoized selectors with performance optimization:
 * - Reselect integration for computed values
 * - Domain-specific selector collections
 * - Complex state derivations
 * - Normalized data selectors
 */

import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './store';
import type { TestFlowState } from './testFlowSlice';
import type { UserState } from './userSlice';

// ===============================
// BASE SELECTORS (Direct state access)
// ===============================

// UI Selectors
export const selectUIState = (state: RootState) => state.ui;
export const selectLoading = (state: RootState) => state.ui.loading;
export const selectSnackbar = (state: RootState) => state.ui.snackbar;
export const selectSyncStatus = (state: RootState) => state.ui.syncStatus;
export const selectLastSync = (state: RootState) => state.ui.lastSync;

// TestFlow Selectors
export const selectTestFlowState = (state: RootState) => state.testFlow;
export const selectTestInProgress = (state: RootState) => state.testFlow.inProgress;
export const selectCurrentStep = (state: RootState) => state.testFlow.step;
export const selectEmotions = (state: RootState) => state.testFlow.emotions;
export const selectQuestions = (state: RootState) => state.testFlow.questions;
export const selectBehaviors = (state: RootState) => state.testFlow.behaviors;
export const selectTestNotes = (state: RootState) => state.testFlow.notes;

// User Selectors
export const selectUserState = (state: RootState) => state.user;
export const selectUserName = (state: RootState) => state.user.name;
export const selectUserEmail = (state: RootState) => state.user.email;
export const selectUserPhone = (state: RootState) => state.user.phone;
export const selectUserAddress = (state: RootState) => state.user.address;
export const selectUserPostcode = (state: RootState) => state.user.postcode;
export const selectUserHouseNumber = (state: RootState) => state.user.houseNumber;
export const selectSubscriptionStatus = (state: RootState) => state.user.subscriptionStatus;

// ===============================
// COMPUTED SELECTORS (Derived state)
// ===============================

/**
 * UI State Computed Selectors
 */

// Check if app is in any loading state
export const selectIsAnyLoading = createSelector(
  [selectLoading],
  (loading) => loading
);

// Get current snackbar configuration with visibility
export const selectSnackbarConfig = createSelector(
  [selectSnackbar],
  (snackbar) => ({
    ...snackbar,
    isVisible: snackbar.visible,
    hasMessage: Boolean(snackbar.message),
  })
);

// Get sync information with status details
export const selectSyncInfo = createSelector(
  [selectSyncStatus, selectLastSync],
  (status, lastSync) => ({
    status,
    lastSync,
    isOnline: status !== 'offline',
    isSyncing: status === 'syncing',
    hasError: status === 'failed',
    lastSyncDate: lastSync ? new Date(lastSync) : null,
    timeSinceLastSync: lastSync ? Date.now() - new Date(lastSync).getTime() : null,
  })
);

/**
 * TestFlow Computed Selectors
 */

// Test completion progress
export const selectTestProgress = createSelector(
  [selectCurrentStep, selectEmotions, selectQuestions, selectBehaviors],
  (step, emotions, questions, behaviors) => {
    const totalSteps = 4; // Assuming 4 steps in the test flow
    const completedFields = [
      emotions.length > 0,
      questions.length > 0,
      behaviors.some(b => b.selected),
      step > 1
    ].filter(Boolean).length;
    
    return {
      currentStep: step,
      totalSteps,
      completedFields,
      progressPercentage: (completedFields / totalSteps) * 100,
      isComplete: step >= totalSteps && completedFields === totalSteps,
      canProceed: completedFields >= step,
    };
  }
);

// Selected behaviors count
export const selectSelectedBehaviorsCount = createSelector(
  [selectBehaviors],
  (behaviors) => behaviors.filter(b => b.selected).length
);

// Test data summary
export const selectTestSummary = createSelector(
  [selectTestFlowState],
  (testFlow): TestFlowState & {
    isEmpty: boolean;
    hasData: boolean;
    selectedBehaviorCount: number;
    completedQuestionsCount: number;
  } => ({
    ...testFlow,
    isEmpty: (
      testFlow.emotions.length === 0 &&
      testFlow.questions.length === 0 &&
      testFlow.behaviors.every(b => !b.selected) &&
      !testFlow.notes
    ),
    hasData: (
      testFlow.emotions.length > 0 ||
      testFlow.questions.length > 0 ||
      testFlow.behaviors.some(b => b.selected) ||
      Boolean(testFlow.notes)
    ),
    selectedBehaviorCount: testFlow.behaviors.filter(b => b.selected).length,
    completedQuestionsCount: testFlow.questions.filter(q => q.answer.trim() !== '').length,
  })
);

// Validate test flow readiness for submission
export const selectTestValidation = createSelector(
  [selectTestSummary, selectTestInProgress],
  (testSummary, inProgress) => ({
    canSubmit: (
      inProgress &&
      testSummary.emotions.length > 0 &&
      testSummary.completedQuestionsCount > 0 &&
      testSummary.selectedBehaviorCount > 0
    ),
    validationErrors: [
      testSummary.emotions.length === 0 ? 'Please select at least one emotion' : null,
      testSummary.completedQuestionsCount === 0 ? 'Please answer at least one question' : null,
      testSummary.selectedBehaviorCount === 0 ? 'Please select at least one behavior' : null,
    ].filter(Boolean),
    isValid: (
      testSummary.emotions.length > 0 &&
      testSummary.completedQuestionsCount > 0 &&
      testSummary.selectedBehaviorCount > 0
    ),
  })
);

/**
 * User Computed Selectors
 */

// User profile completion status
export const selectProfileCompletion = createSelector(
  [selectUserState],
  (user): {
    completionPercentage: number;
    missingFields: string[];
    isComplete: boolean;
    requiredFields: Record<string, boolean>;
  } => {
    const requiredFields = {
      name: Boolean(user.name),
      email: Boolean(user.email),
      phone: Boolean(user.phone),
      address: Boolean(user.address),
      postcode: Boolean(user.postcode),
      houseNumber: Boolean(user.houseNumber),
    };
    
    const completedCount = Object.values(requiredFields).filter(Boolean).length;
    const totalCount = Object.keys(requiredFields).length;
    
    return {
      completionPercentage: (completedCount / totalCount) * 100,
      missingFields: Object.entries(requiredFields)
        .filter(([_, completed]) => !completed)
        .map(([field, _]) => field),
      isComplete: completedCount === totalCount,
      requiredFields,
    };
  }
);

// User display information
export const selectUserDisplayInfo = createSelector(
  [selectUserState],
  (user) => ({
    displayName: user.name || 'User',
    initials: user.name 
      ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() 
      : 'U',
    fullAddress: [user.address, user.houseNumber, user.postcode]
      .filter(Boolean)
      .join(', '),
    hasContactInfo: Boolean(user.email || user.phone),
    isSubscriptionActive: user.subscriptionStatus === 'Active',
  })
);

// ===============================
// CROSS-DOMAIN SELECTORS
// ===============================

// Application state overview
export const selectAppOverview = createSelector(
  [selectUIState, selectTestFlowState, selectUserState],
  (ui, testFlow, user) => ({
    isLoading: ui.loading,
    hasActiveTest: testFlow.inProgress,
    isUserComplete: Boolean(user.name && user.email),
    syncStatus: ui.syncStatus,
    hasNotification: ui.snackbar.visible,
    overallHealth: {
      ui: !ui.loading && ui.syncStatus !== 'failed',
      testFlow: !testFlow.inProgress || testFlow.emotions.length > 0,
      user: Boolean(user.name && user.email),
    }
  })
);

// ===============================
// PARAMETERIZED SELECTORS
// ===============================

/**
 * Create selector for specific behavior by index
 */
export const createBehaviorSelector = (index: number) => 
  createSelector(
    [selectBehaviors],
    (behaviors) => behaviors[index] || null
  );

/**
 * Create selector for specific question by index
 */
export const createQuestionSelector = (index: number) =>
  createSelector(
    [selectQuestions],
    (questions) => questions[index] || null
  );

/**
 * Create selector for filtering behaviors by selection status
 */
export const createFilteredBehaviorsSelector = (selectedOnly: boolean = false) =>
  createSelector(
    [selectBehaviors],
    (behaviors) => selectedOnly ? behaviors.filter(b => b.selected) : behaviors
  );

// ===============================
// PERFORMANCE SELECTORS
// ===============================

/**
 * Shallow comparison selector for arrays
 */
export const selectEmotionsShallow = createSelector(
  [selectEmotions],
  (emotions) => emotions
);

/**
 * Optimized selector for frequent UI updates
 */
export const selectUIForHeader = createSelector(
  [selectLoading, selectSyncStatus, selectSnackbar],
  (loading, syncStatus, snackbar) => ({
    loading,
    syncStatus,
    hasNotification: snackbar.visible,
  })
);

// ===============================
// EXPORTS
// ===============================

export default {
  // Base selectors
  selectUIState,
  selectTestFlowState,
  selectUserState,
  
  // Computed selectors
  selectTestProgress,
  selectProfileCompletion,
  selectAppOverview,
  
  // Performance selectors
  selectUIForHeader,
  selectEmotionsShallow,
  
  // Factory functions
  createBehaviorSelector,
  createQuestionSelector,
  createFilteredBehaviorsSelector,
};
