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

// Global Components
import GlobalSnackbar from './src/components/feedback/GlobalSnackbar';

// Theme Configuration
import { MD3LightTheme } from 'react-native-paper';
import { DesignSystem } from './src/theme/DesignSystem';

// Custom Theme - Adobe XD Aligned Colors
const customTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: DesignSystem.colors.primary.main,        // Adobe XD Teal (#43988E)
    secondary: DesignSystem.colors.secondary.main,    // Wellness Green (#10B981) 
    tertiary: DesignSystem.colors.accent.main,        // Accent Orange (#F59E0B)
    surface: DesignSystem.colors.neutral.white,       // Clean white surface
    background: DesignSystem.colors.neutral[50],      // Light gray background
    error: DesignSystem.colors.semantic.error,        // Semantic error red
    onPrimary: DesignSystem.colors.neutral.white,     // White text on primary
    onSurface: DesignSystem.colors.neutral[800],      // Dark text on surface
    onBackground: DesignSystem.colors.neutral[900],   // Darkest text on background
  },
  roundness: DesignSystem.borderRadius.md,            // Consistent border radius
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

// Theme-Aware App Component
const ThemedApp: React.FC = () => {
  return (
    <PaperProvider theme={customTheme}>
      <AuthProvider>
        <RootNavigator />
        <GlobalSnackbar />
      </AuthProvider>
    </PaperProvider>
  );
};

// Main App Component
const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <ReduxProvider store={store}>
        <SafeAreaProvider>
          <ThemedApp />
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
