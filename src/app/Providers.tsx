import React, { ReactNode } from 'react';
import { Provider } from 'react-redux';
import store from '../store/store';
import { ThemeProvider } from './providers/ThemeProvider';

export const AppProviders = ({ children }: { children: ReactNode }) => (
  <Provider store={store}>
    <ThemeProvider>{children}</ThemeProvider>
  </Provider>
);
