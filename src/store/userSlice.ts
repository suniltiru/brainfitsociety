import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface UserState {
  name: string;
  email: string;
  phone: string;
  address: string;
  postcode: string;
  houseNumber: string;
  subscriptionStatus: 'Active' | 'Inactive';
}

const initialState: UserState = {
  name: '',
  email: '',
  phone: '',
  address: '',
  postcode: '',
  houseNumber: '',
  subscriptionStatus: 'Active',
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
    },
    setSubscriptionStatus(state, action: PayloadAction<'Active' | 'Inactive'>) {
      state.subscriptionStatus = action.payload;
    },
  },
});

export const { setUser, updateProfile, setSubscriptionStatus } = userSlice.actions;
export default userSlice.reducer;
