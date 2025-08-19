import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  loading: boolean;
  snackbar: {
    visible: boolean;
    message: string;
    type?: 'success' | 'error' | 'info';
  };
  syncStatus: 'syncing' | 'failed' | 'offline' | 'idle';
  lastSync: string;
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
  },
});

export const { setLoading, showSnackbar, hideSnackbar, setSyncStatus } = uiSlice.actions;
export default uiSlice.reducer;
