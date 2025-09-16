import React, { Component, ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { logError } from '../../utils/analytics';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };
  lastChildren: ReactNode | null = null;

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: any) {
    // Log error to service or analytics
    console.error(error, info);
    logError(error, info);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  handleFeedback = () => {
    // Open feedback modal or link
    // Example: Linking.openURL('mailto:support@brainfitsociety.com?subject=App Error Feedback');
  };

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container} accessible accessibilityLabel="Error screen">
          <Text style={styles.icon} accessibilityLabel="Error icon">😢</Text>
          <Text style={styles.text}>Oops! Something went wrong.</Text>
          <Text style={styles.subtext}>You can try again or send us feedback.</Text>
          <View style={styles.buttonRow}>
            <Text style={styles.button} onPress={this.handleRetry} accessibilityRole="button" accessibilityLabel="Retry">Retry</Text>
            <Text style={styles.button} onPress={this.handleFeedback} accessibilityRole="button" accessibilityLabel="Send Feedback">Send Feedback</Text>
          </View>
        </View>
      );
    }
    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 24,
  },
  icon: {
    fontSize: 48,
    marginBottom: 12,
    textAlign: 'center',
  },
  text: {
    color: '#d32f2f',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtext: {
    color: '#333',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 18,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  button: {
    color: '#1976d2',
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 12,
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#e3f2fd',
    overflow: 'hidden',
    textAlign: 'center',
  },
});

export default ErrorBoundary;
