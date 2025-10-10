// BrainFit Society - Smart Mode Switching App
import React from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import store from './src/store/store';
import { StatusBar } from 'expo-status-bar';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet, Text, View } from 'react-native';

// **SMART SERVICE SWITCHING** - Import from ServiceSwitcher
import { AuthProvider, getAppConfig, getModeInfo } from './src/services/ServiceSwitcher';

// Only import these if NOT in crash-free mode
import { APP_MODE, USE_MOCK_DATA } from './src/services/ServiceSwitcher';

let RootNavigator: any;
let GlobalSnackbar: any;
let DesignSystem: any;
let MD3LightTheme: any;
let customTheme: any;

if (USE_MOCK_DATA) {
  // **CRASH-FREE MODE** - Minimal imports only
  console.log('🎯 Loading in CRASH-FREE mode');
  
  // Create simple components to replace complex navigation
  RootNavigator = () => {
    return (
      <View style={styles.container}>
        <Text style={styles.modeText}>CRASH-FREE MODE ACTIVE</Text>
        <Text style={styles.infoText}>Using mock data - Safe for APKs</Text>
        <Text style={styles.configText}>To switch modes, change APP_MODE in ServiceSwitcher.ts</Text>
      </View>
    );
  };
  
  GlobalSnackbar = () => null; // No snackbar in crash-free mode
  
  // Simple theme
  customTheme = {
    colors: {
      primary: '#43988E',
      secondary: '#10B981',
      surface: '#ffffff',
      background: '#f5f5f5'
    }
  };
  
} else {
  // **DEVELOPMENT MODE** - Full imports (may crash in APKs)
  console.log('🔧 Loading in DEVELOPMENT mode');
  
  // Import your original components
  RootNavigator = require('./src/navigation/RootNavigator').default;
  GlobalSnackbar = require('./src/components/feedback/GlobalSnackbar').default;
  DesignSystem = require('./src/theme/DesignSystem').DesignSystem;
  MD3LightTheme = require('react-native-paper').MD3LightTheme;
  
  // Full theme configuration
  customTheme = {
    ...MD3LightTheme,
    colors: {
      ...MD3LightTheme.colors,
      primary: DesignSystem.colors.primary.main,
      secondary: DesignSystem.colors.secondary.main,
      tertiary: DesignSystem.colors.accent.main,
      surface: DesignSystem.colors.neutral.white,
      background: DesignSystem.colors.neutral[50],
      error: DesignSystem.colors.semantic.error,
      onPrimary: DesignSystem.colors.neutral.white,
      onSurface: DesignSystem.colors.neutral[800],
      onBackground: DesignSystem.colors.neutral[900],
    },
    roundness: DesignSystem.borderRadius.md,
  };
}

// Error Boundary Component
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error?: Error }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('App Error:', error, errorInfo);
    console.error('App Mode:', getAppConfig());
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>App Error Detected</Text>
          <Text style={styles.errorMode}>Mode: {APP_MODE}</Text>
          <Text style={styles.errorText}>
            {USE_MOCK_DATA 
              ? 'Error in crash-free mode - please check console' 
              : 'Try switching to MOCK mode in ServiceSwitcher.ts'
            }
          </Text>
        </View>
      );
    }

    return this.props.children;
  }
}

// Theme-Aware App Component  
const ThemedApp: React.FC = () => {
  // Show configuration info
  React.useEffect(() => {
    const config = getAppConfig();
    const modeInfo = getModeInfo();
    
    console.log('🎯 App Configuration:', config);
    console.log('📋 Mode Benefits:', modeInfo.benefits);
    console.log('⚠️ Mode Limitations:', modeInfo.limitations);
  }, []);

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
          <StatusBar style="light" />
          <ThemedApp />
        </SafeAreaProvider>
      </ReduxProvider>
    </ErrorBoundary>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  modeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#43988E',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  configText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffebee',
    padding: 20,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#d32f2f',
    marginBottom: 10,
  },
  errorMode: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  errorText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});

export default App;