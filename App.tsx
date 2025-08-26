// BrainFit Society - Production-Ready App Entry Point
import React from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import store from './src/store/store';
import { StatusBar } from 'expo-status-bar';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';

// Context Providers
import { AuthProvider } from './src/contexts/AuthContext';

// Navigation
import RootNavigator from './src/navigation/RootNavigator';

// Theme Configuration
import { MD3LightTheme } from 'react-native-paper';

// Custom Theme
const customTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6B46C1',
    secondary: '#10B981',
    tertiary: '#F59E0B',
    surface: '#FFFFFF',
    background: '#F8FAFC',
    error: '#EF4444',
    onPrimary: '#FFFFFF',
    onSurface: '#1E293B',
    onBackground: '#0F172A',
  },
  roundness: 12,
};

// Error Boundary Component
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_: Error) {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('App Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return null; // Could show a fallback UI here
    }

    return this.props.children;
  }
}

// Main App Component
const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <ReduxProvider store={store}>
        <SafeAreaProvider>
          <PaperProvider theme={customTheme}>
            <AuthProvider>
              <StatusBar 
                style="dark" 
                backgroundColor={customTheme.colors.surface}
                translucent={false}
              />
              <RootNavigator />
            </AuthProvider>
          </PaperProvider>
        </SafeAreaProvider>
      </ReduxProvider>
    </ErrorBoundary>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
