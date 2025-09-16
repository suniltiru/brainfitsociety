import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { 
  fetchUserProfile, 
  updateUserProfile, 
  updateSubscriptionStatus,
  updateProfileOptimistic
} from './thunks';

export interface UserState {
  name: string;
  email: string;
  phone: string;
  address: string;
  postcode: string;
  houseNumber: string;
  subscriptionStatus: 'Active' | 'Inactive';
  // New enterprise-level user state
  profileCompletion: number;
  lastProfileUpdate: string;
  preferences: {
    notifications: boolean;
    darkMode: boolean;
    language: string;
  };
  metadata: {
    createdAt: string;
    updatedAt: string;
    lastLogin: string;
    totalTests: number;
  };
}

const initialState: UserState = {
  name: '',
  email: '',
  phone: '',
  address: '',
  postcode: '',
  houseNumber: '',
  subscriptionStatus: 'Active',
  profileCompletion: 0,
  lastProfileUpdate: '',
  preferences: {
    notifications: true,
    darkMode: false,
    language: 'en',
  },
  metadata: {
    createdAt: '',
    updatedAt: '',
    lastLogin: '',
    totalTests: 0,
  },
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<UserState>) {
      return { ...action.payload };
    },
    updateProfile(state, action: PayloadAction<Partial<UserState>>) {
      Object.assign(state, action.payload);
      state.lastProfileUpdate = new Date().toISOString();
      
      // Calculate profile completion
      const requiredFields = ['name', 'email', 'phone', 'address', 'postcode', 'houseNumber'];
      const completedFields = requiredFields.filter(field => Boolean(state[field as keyof UserState]));
      state.profileCompletion = Math.round((completedFields.length / requiredFields.length) * 100);
    },
    setSubscriptionStatus(state, action: PayloadAction<'Active' | 'Inactive'>) {
      state.subscriptionStatus = action.payload;
    },
    updatePreferences(state, action: PayloadAction<Partial<UserState['preferences']>>) {
      state.preferences = { ...state.preferences, ...action.payload };
    },
    incrementTestCount(state) {
      state.metadata.totalTests += 1;
    },
    updateLastLogin(state) {
      state.metadata.lastLogin = new Date().toISOString();
    },
    resetUser(state) {
      return { ...initialState };
    },
  },
  extraReducers: (builder) => {
    // Fetch user profile
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        // Loading handled in UI slice
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        // Merge fetched data with current state
        const userData = action.payload;
        Object.assign(state, userData);
        
        // Update metadata
        state.metadata.updatedAt = new Date().toISOString();
        
        // Calculate profile completion
        const requiredFields = ['name', 'email', 'phone', 'address', 'postcode', 'houseNumber'];
        const completedFields = requiredFields.filter(field => Boolean(userData[field as keyof UserState]));
        state.profileCompletion = Math.round((completedFields.length / requiredFields.length) * 100);
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        // Error handled in UI slice
        console.warn('Failed to fetch user profile:', action.payload);
      });

    // Update user profile
    builder
      .addCase(updateUserProfile.pending, (state) => {
        // Optimistic update already applied
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        // Ensure server data is applied
        const updatedData = action.payload;
        Object.assign(state, updatedData);
        
        state.lastProfileUpdate = new Date().toISOString();
        state.metadata.updatedAt = new Date().toISOString();
        
        // Recalculate profile completion
        const requiredFields = ['name', 'email', 'phone', 'address', 'postcode', 'houseNumber'];
        const completedFields = requiredFields.filter(field => Boolean(state[field as keyof UserState]));
        state.profileCompletion = Math.round((completedFields.length / requiredFields.length) * 100);
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        // Profile update failed, but optimistic update might still be in place
        console.warn('Failed to update user profile:', action.payload);
      });

    // Update subscription status
    builder
      .addCase(updateSubscriptionStatus.pending, (state) => {
        // Loading handled in UI slice
      })
      .addCase(updateSubscriptionStatus.fulfilled, (state, action) => {
        state.subscriptionStatus = action.payload;
        state.metadata.updatedAt = new Date().toISOString();
      })
      .addCase(updateSubscriptionStatus.rejected, (state, action) => {
        console.warn('Failed to update subscription:', action.payload);
      });

    // Optimistic profile update with rollback
    builder
      .addCase(updateProfileOptimistic.pending, (state, action) => {
        // Optimistic update already applied in the thunk
      })
      .addCase(updateProfileOptimistic.fulfilled, (state, action) => {
        // Server confirmed changes
        const updatedData = action.payload;
        Object.assign(state, updatedData);
        
        state.lastProfileUpdate = new Date().toISOString();
        state.metadata.updatedAt = new Date().toISOString();
      })
      .addCase(updateProfileOptimistic.rejected, (state, action) => {
        // Rollback to original data
        if (action.payload && 'originalData' in action.payload) {
          return { ...action.payload.originalData };
        }
      });
  },
});

export const { 
  setUser, 
  updateProfile, 
  setSubscriptionStatus, 
  updatePreferences, 
  incrementTestCount, 
  updateLastLogin, 
  resetUser 
} = userSlice.actions;

export default userSlice.reducer;
