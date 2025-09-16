import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store/store';
import { hideSnackbar } from '../../store/uiSlice';
import AppSnackbar from './AppSnackbar';

/**
 * Global Snackbar Manager Component
 * 
 * Add this component once to your app root (App.tsx or RootNavigator.tsx)
 * to handle all snackbar messages globally across the entire app.
 * 
 * This eliminates the need to add <AppSnackbar> to individual screens.
 * Just use the useAppSnackbar hook anywhere in your app.
 */
const GlobalSnackbar: React.FC = () => {
  const dispatch = useDispatch();
  const snackbar = useSelector((state: RootState) => state.ui.snackbar);

  return (
    <AppSnackbar
      visible={snackbar.visible}
      message={snackbar.message}
      type={snackbar.type}
      onDismiss={() => dispatch(hideSnackbar())}
      duration={4000}
    />
  );
};

export default GlobalSnackbar;