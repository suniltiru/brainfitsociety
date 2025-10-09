import React from 'react';
import { View, Modal, StyleSheet, Dimensions } from 'react-native';
import { Button, Card, Text as PaperText, Chip, Portal } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppTheme } from '../../theme/useAppTheme';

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
  const { colors, spacing, typography, borderRadius, theme } = useAppTheme();
  const { width } = Dimensions.get('window');

  const styles = StyleSheet.create({
    modalOverlay: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      padding: spacing.lg,
    },
    modalCard: {
      backgroundColor: theme.colors.surface,
      borderRadius: borderRadius.xl,
      elevation: 8,
      maxWidth: Math.min(width - 40, 400),
      width: '100%',
      overflow: 'hidden',
    },
    headerGradient: {
      padding: spacing.xl,
      alignItems: 'center',
    },
    headerTitle: {
      ...typography.headlineSmall,
      color: colors.neutral.white,
      textAlign: 'center',
      marginBottom: spacing.xs,
    },
    headerSubtitle: {
      ...typography.bodyMedium,
      color: colors.neutral.white,
      textAlign: 'center',
      opacity: 0.9,
    },
    content: {
      padding: spacing.xl,
      alignItems: 'center',
    },
    progressChip: {
      marginBottom: spacing.md,
      backgroundColor: colors.accent.main,
    },
    description: {
      ...typography.bodyLarge,
      color: theme.colors.text,
      textAlign: 'center',
      marginBottom: spacing.lg,
      lineHeight: 22,
    },
    errorText: {
      ...typography.bodyMedium,
      color: colors.semantic.error,
      textAlign: 'center',
      marginBottom: spacing.md,
      backgroundColor: colors.semantic.errorLight,
      padding: spacing.md,
      borderRadius: borderRadius.md,
    },
    loadingText: {
      ...typography.bodyMedium,
      color: colors.primary.main,
      textAlign: 'center',
      marginBottom: spacing.md,
    },
    buttonContainer: {
      width: '100%',
      gap: spacing.md,
    },
    primaryButton: {
      backgroundColor: colors.primary.main,
      borderRadius: borderRadius.xl,
      elevation: 2,
    },
    secondaryButton: {
      borderColor: theme.colors.border,
      borderRadius: borderRadius.xl,
    },
    buttonLabel: {
      ...typography.labelLarge,
    },
    primaryButtonLabel: {
      color: colors.neutral.white,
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
              colors={[colors.primary.main, colors.accent.main]}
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
