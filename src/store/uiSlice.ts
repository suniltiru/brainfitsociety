import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { 
  fetchUserProfile, 
  updateUserProfile, 
  updateSubscriptionStatus,
  submitTestFlow,
  loadTestDraft,
  saveTestDraft,
  syncAppData,
  initializeApp,
  backgroundSync
} from './thunks';

interface UIState {
  loading: boolean;
  snackbar: {
    visible: boolean;
    message: string;
    type?: 'success' | 'error' | 'info';
  };
  syncStatus: 'syncing' | 'failed' | 'offline' | 'idle';
  lastSync: string;
  // New enterprise-level UI state
  initialized: boolean;
  networkStatus: 'online' | 'offline';
  backgroundSyncActive: boolean;
  loadingStates: {
    userProfile: boolean;
    testFlow: boolean;
    sync: boolean;
  };
  errors: {
    userProfile: string | null;
    testFlow: string | null;
    sync: string | null;
  };
}

const initialState: UIState = {
  loading: false,
  snackbar: {
    visible: false,
    message: '',
    type: 'info',
  },
  syncStatus: 'idle',
  lastSync: '',
  initialized: false,
  networkStatus: 'online',
  backgroundSyncActive: false,
  loadingStates: {
    userProfile: false,
    testFlow: false,
    sync: false,
  },
  errors: {
    userProfile: null,
    testFlow: null,
    sync: null,
  },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    showSnackbar(state, action: PayloadAction<{ message: string; type?: 'success' | 'error' | 'info' }>) {
      state.snackbar = { visible: true, message: action.payload.message, type: action.payload.type || 'info' };
    },
    hideSnackbar(state) {
      state.snackbar.visible = false;
      state.snackbar.message = '';
      state.snackbar.type = 'info';
    },
    setSyncStatus(state, action: PayloadAction<{ status: 'syncing' | 'failed' | 'offline' | 'idle'; lastSync?: string }>) {
      state.syncStatus = action.payload.status;
      if (action.payload.lastSync) state.lastSync = action.payload.lastSync;
    },
    setNetworkStatus(state, action: PayloadAction<'online' | 'offline'>) {
      state.networkStatus = action.payload;
      if (action.payload === 'offline') {
        state.syncStatus = 'offline';
      }
    },
    clearError(state, action: PayloadAction<keyof UIState['errors']>) {
      state.errors[action.payload] = null;
    },
    clearAllErrors(state) {
      state.errors = {
        userProfile: null,
        testFlow: null,
        sync: null,
      };
    },
  },
  extraReducers: (builder) => {
    // App initialization
    builder
      .addCase(initializeApp.pending, (state) => {
        state.loading = true;
        state.initialized = false;
      })
      .addCase(initializeApp.fulfilled, (state) => {
        state.loading = false;
        state.initialized = true;
        state.syncStatus = 'idle';
      })
      .addCase(initializeApp.rejected, (state, action) => {
        state.loading = false;
        state.initialized = true; // Still allow app to work with cached data
        state.errors.sync = action.payload || 'Initialization failed';
      });

    // User profile loading states
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.loadingStates.userProfile = true;
        state.errors.userProfile = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state) => {
        state.loadingStates.userProfile = false;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loadingStates.userProfile = false;
        state.errors.userProfile = action.payload || 'Failed to load profile';
      });

    // User profile update states
    builder
      .addCase(updateUserProfile.pending, (state) => {
        state.loadingStates.userProfile = true;
        state.errors.userProfile = null;
      })
      .addCase(updateUserProfile.fulfilled, (state) => {
        state.loadingStates.userProfile = false;
        state.snackbar = {
          visible: true,
          message: 'Profile updated successfully',
          type: 'success'
        };
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.loadingStates.userProfile = false;
        state.errors.userProfile = action.payload || 'Failed to update profile';
        state.snackbar = {
          visible: true,
          message: action.payload || 'Failed to update profile',
          type: 'error'
        };
      });

    // Subscription update states
    builder
      .addCase(updateSubscriptionStatus.pending, (state) => {
        state.loadingStates.userProfile = true;
      })
      .addCase(updateSubscriptionStatus.fulfilled, (state) => {
        state.loadingStates.userProfile = false;
        state.snackbar = {
          visible: true,
          message: 'Subscription updated successfully',
          type: 'success'
        };
      })
      .addCase(updateSubscriptionStatus.rejected, (state, action) => {
        state.loadingStates.userProfile = false;
        state.snackbar = {
          visible: true,
          message: action.payload || 'Failed to update subscription',
          type: 'error'
        };
      });

    // Test flow states
    builder
      .addCase(submitTestFlow.pending, (state) => {
        state.loadingStates.testFlow = true;
        state.errors.testFlow = null;
      })
      .addCase(submitTestFlow.fulfilled, (state) => {
        state.loadingStates.testFlow = false;
        state.snackbar = {
          visible: true,
          message: 'Test submitted successfully',
          type: 'success'
        };
      })
      .addCase(submitTestFlow.rejected, (state, action) => {
        state.loadingStates.testFlow = false;
        state.errors.testFlow = action.payload || 'Failed to submit test';
        state.snackbar = {
          visible: true,
          message: action.payload || 'Failed to submit test',
          type: 'error'
        };
      });

    // Test draft loading
    builder
      .addCase(loadTestDraft.pending, (state) => {
        state.loadingStates.testFlow = true;
      })
      .addCase(loadTestDraft.fulfilled, (state) => {
        state.loadingStates.testFlow = false;
      })
      .addCase(loadTestDraft.rejected, (state, action) => {
        state.loadingStates.testFlow = false;
        state.errors.testFlow = action.payload || 'Failed to load draft';
      });

    // Test draft saving
    builder
      .addCase(saveTestDraft.pending, (state) => {
        // Don't show loading for draft saves (should be silent)
      })
      .addCase(saveTestDraft.fulfilled, (state) => {
        // Silent success
      })
      .addCase(saveTestDraft.rejected, (state, action) => {
        state.errors.testFlow = action.payload || 'Failed to save draft';
      });

    // Sync operations
    builder
      .addCase(syncAppData.pending, (state) => {
        state.syncStatus = 'syncing';
        state.loadingStates.sync = true;
        state.errors.sync = null;
      })
      .addCase(syncAppData.fulfilled, (state, action) => {
        state.syncStatus = 'idle';
        state.loadingStates.sync = false;
        state.lastSync = action.payload.lastSync;
      })
      .addCase(syncAppData.rejected, (state, action) => {
        state.syncStatus = 'failed';
        state.loadingStates.sync = false;
        state.errors.sync = action.payload || 'Sync failed';
      });

    // Background sync
    builder
      .addCase(backgroundSync.pending, (state) => {
        state.backgroundSyncActive = true;
      })
      .addCase(backgroundSync.fulfilled, (state) => {
        state.backgroundSyncActive = false;
      })
      .addCase(backgroundSync.rejected, (state) => {
        state.backgroundSyncActive = false;
      });
  },
});

export const { 
  setLoading, 
  showSnackbar, 
  hideSnackbar, 
  setSyncStatus, 
  setNetworkStatus, 
  clearError, 
  clearAllErrors 
} = uiSlice.actions;

export default uiSlice.reducer;
