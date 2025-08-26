import React from 'react';
import { View, Modal, StyleSheet, Dimensions } from 'react-native';
import { Button, Card, Text as PaperText, Chip, Portal } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeMode } from '../../app/ThemeContext';

interface TestInProgressModalProps {
  visible: boolean;
  onResume: () => void;
  onCancel: () => void;
  loading?: boolean;
  error?: string | null;
  step?: number;
}

const TestInProgressModal = ({ 
  visible, 
  onResume, 
  onCancel, 
  loading = false, 
  error = null, 
  step = 1 
}: TestInProgressModalProps) => {
  const { theme } = useThemeMode();
  const { width } = Dimensions.get('window');

  const styles = StyleSheet.create({
    modalOverlay: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      padding: 20,
    },
    modalCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness * 2,
      elevation: 8,
      maxWidth: Math.min(width - 40, 400),
      width: '100%',
      overflow: 'hidden',
    },
    headerGradient: {
      padding: 24,
      alignItems: 'center',
    },
    headerTitle: {
      fontSize: 22,
      fontWeight: 'bold',
      color: '#FFFFFF',
      fontFamily: theme.fonts.heading,
      textAlign: 'center',
      marginBottom: 8,
    },
    headerSubtitle: {
      fontSize: 14,
      color: '#FFFFFF',
      fontFamily: theme.fonts.regular,
      textAlign: 'center',
      opacity: 0.9,
    },
    content: {
      padding: 24,
      alignItems: 'center',
    },
    progressChip: {
      marginBottom: 16,
      backgroundColor: theme.colors.accent,
    },
    description: {
      fontSize: 16,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      textAlign: 'center',
      marginBottom: 20,
      lineHeight: 22,
    },
    errorText: {
      fontSize: 14,
      color: theme.colors.error,
      fontFamily: theme.fonts.regular,
      textAlign: 'center',
      marginBottom: 16,
      backgroundColor: '#FFEBEE',
      padding: 12,
      borderRadius: theme.roundness,
    },
    loadingText: {
      fontSize: 14,
      color: theme.colors.primary,
      fontFamily: theme.fonts.regular,
      textAlign: 'center',
      marginBottom: 16,
    },
    buttonContainer: {
      width: '100%',
      gap: 12,
    },
    primaryButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.roundness * 2,
      elevation: 2,
    },
    secondaryButton: {
      borderColor: theme.colors.border,
      borderRadius: theme.roundness * 2,
    },
    buttonLabel: {
      fontSize: 16,
      fontWeight: 'bold',
      fontFamily: theme.fonts.regular,
    },
    primaryButtonLabel: {
      color: theme.colors.surface,
    },
    secondaryButtonLabel: {
      color: theme.colors.text,
    },
  });

  const getStepDescription = (currentStep: number) => {
    switch (currentStep) {
      case 1:
        return "You were selecting emotions";
      case 2:
        return "You were answering reflection questions";
      case 3:
        return "You were identifying helpful behaviors";
      case 4:
        return "You were reviewing your summary";
      default:
        return "You have a test in progress";
    }
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        statusBarTranslucent
      >
        <View style={styles.modalOverlay}>
          <Card style={styles.modalCard}>
            {/* Header */}
            <LinearGradient
              colors={[theme.colors.primary, theme.colors.accent]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.headerGradient}
            >
              <PaperText style={styles.headerTitle}>Resume Your Test?</PaperText>
              <PaperText style={styles.headerSubtitle}>
                Pick up where you left off
              </PaperText>
            </LinearGradient>

            {/* Content */}
            <View style={styles.content}>
              <Chip icon="progress-clock" style={styles.progressChip}>
                Step {step} of 4
              </Chip>
              
              <PaperText style={styles.description}>
                {getStepDescription(step)}. Would you like to continue or start over?
              </PaperText>

              {loading && (
                <PaperText style={styles.loadingText}>Loading...</PaperText>
              )}

              {error && (
                <PaperText style={styles.errorText}>{error}</PaperText>
              )}

              <View style={styles.buttonContainer}>
                <Button
                  mode="contained"
                  style={styles.primaryButton}
                  labelStyle={[styles.buttonLabel, styles.primaryButtonLabel]}
                  onPress={onResume}
                  disabled={loading}
                  accessibilityLabel="Continue test from where you left off"
                  icon="play"
                >
                  Continue Test
                </Button>
                
                <Button
                  mode="outlined"
                  style={styles.secondaryButton}
                  labelStyle={[styles.buttonLabel, styles.secondaryButtonLabel]}
                  onPress={onCancel}
                  disabled={loading}
                  accessibilityLabel="Cancel and start over"
                  icon="close"
                >
                  Start Over
                </Button>
              </View>
            </View>
          </Card>
        </View>
      </Modal>
    </Portal>
  );
};

export default TestInProgressModal;
