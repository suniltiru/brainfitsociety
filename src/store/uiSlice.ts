import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  loading: boolean;
  snackbar: {
    visible: boolean;
    message: string;
  };
}

const initialState: UIState = {
  loading: false,
  snackbar: {
    visible: false,
    message: '',
  },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    showSnackbar(state, action: PayloadAction<string>) {
      state.snackbar = { visible: true, message: action.payload };
    },
    hideSnackbar(state) {
      state.snackbar.visible = false;
      state.snackbar.message = '';
    },
  },
});

export const { setLoading, showSnackbar, hideSnackbar } = uiSlice.actions;
export default uiSlice.reducer;
