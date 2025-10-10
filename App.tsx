// BrainFit Society - Production-Ready App Entry Point
import React from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import store from './src/store/store';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Context Providers - Auto-selects crash-free or real based on mode
import { AuthProvider } from './src/services/ServiceSwitcher';

// Navigation
import RootNavigator from './src/navigation/RootNavigator';

// Global Components
import GlobalSnackbar from './src/components/feedback/GlobalSnackbar';
import ThemeWrapper from './src/components/ThemeWrapper';

// App configuration
import { getAppConfig } from './src/services/ServiceSwitcher';
import { initializeFetchOverride } from './src/utils/fetchOverride';

// Initialize fetch override for standalone APKs
initializeFetchOverride();

// Log app mode for debugging
const appConfig = getAppConfig();
console.log(`🚀 BrainFit Society starting in ${appConfig.mode} mode`);
if (appConfig.crashFree) {
  console.log('✅ STANDALONE APK MODE: No network dependencies, crash-free');
}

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
          <ThemeWrapper>
            <AuthProvider>
              <RootNavigator />
              <GlobalSnackbar />
              <StatusBar style="light" />
            </AuthProvider>
          </ThemeWrapper>
        </SafeAreaProvider>
      </ReduxProvider>
    </ErrorBoundary>
  );
};

export default App;
