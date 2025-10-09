// Two-Factor Authentication Setup Screen
import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  SafeAreaView,
  Alert,
  TouchableOpacity,
  Clipboard,
  Share,
} from 'react-native';
import { Button, Card, IconButton, Divider } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';

import { useAppTheme } from '../../theme/useAppTheme';
import type { RootStackParamList } from '../../types';
import TwoFactorAuthService, { TwoFactorMethod, TwoFactorSetupResult } from '../../services/auth/TwoFactorAuthService';
import FormField from '../../components/forms/FormField';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

type TwoFactorSetupNavigationProp = NativeStackNavigationProp<RootStackParamList, 'TwoFactorSetup'>;

interface FormData {
  phoneNumber: string;
}

const phoneSchema = yup.object().shape({
  phoneNumber: yup.string()
    .matches(/^\+[1-9]\d{1,14}$/, 'Please enter a valid phone number with country code (e.g., +1234567890)')
    .required('Phone number is required'),
});

const TwoFactorSetupScreen: React.FC = () => {
  const navigation = useNavigation<TwoFactorSetupNavigationProp>();
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const [selectedMethod, setSelectedMethod] = useState<TwoFactorMethod | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [setupResult, setSetupResult] = useState<TwoFactorSetupResult | null>(null);
  const [showBackupCodes, setShowBackupCodes] = useState(false);
  
  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);
  const twoFactorService = TwoFactorAuthService.getInstance();

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<FormData>({
    resolver: yupResolver(phoneSchema),
    mode: 'onChange',
    defaultValues: {
      phoneNumber: '',
    },
  });

  const phoneNumber = watch('phoneNumber');

  const handleMethodSelect = (method: TwoFactorMethod) => {
    setSelectedMethod(method);
    setSetupResult(null);
  };

  const handleSMSSetup = async (data: FormData) => {
    setIsLoading(true);
    try {
      const result = await twoFactorService.setupSMS2FA(data.phoneNumber);
      setSetupResult(result);
      
      if (result.success) {
        Alert.alert(
          'Setup Successful!',
          'SMS 2FA has been enabled. Save your backup codes in a secure place.',
          [
            {
              text: 'View Backup Codes',
              onPress: () => setShowBackupCodes(true),
            },
            {
              text: 'Test Now',
              onPress: () => handleTestVerification('sms', data.phoneNumber),
            },
          ]
        );
      } else {
        Alert.alert('Setup Failed', result.error || 'Failed to setup SMS 2FA');
      }
    } catch (error) {
      console.error('SMS setup error:', error);
      Alert.alert('Error', 'Failed to setup SMS 2FA. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTOTPSetup = async () => {
    setIsLoading(true);
    try {
      const result = await twoFactorService.setupTOTP2FA('BrainFit Society', 'user@example.com');
      setSetupResult(result);
      
      if (result.success && result.secret) {
        Alert.alert(
          'Setup Successful!',
          'TOTP 2FA has been enabled. Please add the secret to your authenticator app and save your backup codes.',
          [
            {
              text: 'View Backup Codes',
              onPress: () => setShowBackupCodes(true),
            },
            {
              text: 'Test Now',
              onPress: () => handleTestVerification('totp'),
            },
          ]
        );
      } else {
        Alert.alert('Setup Failed', result.error || 'Failed to setup TOTP 2FA');
      }
    } catch (error) {
      console.error('TOTP setup error:', error);
      Alert.alert('Error', 'Failed to setup TOTP 2FA. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTestVerification = (method: TwoFactorMethod, phone?: string) => {
    navigation.navigate('TwoFactorAuth', {
      method,
      phone,
      email: 'user@example.com',
      totpSecret: setupResult?.secret,
      isSetup: true,
    });
  };

  const handleCopyToClipboard = async (text: string, label: string) => {
    try {
      await Clipboard.setString(text);
      Alert.alert('Copied!', `${label} copied to clipboard`);
    } catch (error) {
      console.error('Copy failed:', error);
      Alert.alert('Error', 'Failed to copy to clipboard');
    }
  };

  const handleShareBackupCodes = async () => {
    if (!setupResult?.backupCodes) return;
    
    const codesText = setupResult.backupCodes.join('\n');
    try {
      await Share.share({
        message: `BrainFit Society 2FA Backup Codes:\n\n${codesText}\n\nKeep these codes safe and secure!`,
        title: 'Your 2FA Backup Codes',
      });
    } catch (error) {
      console.error('Share failed:', error);
    }
  };

  const MethodSelectionCard = ({ 
    method, 
    title, 
    description, 
    icon, 
    recommended = false 
  }: {
    method: TwoFactorMethod;
    title: string;
    description: string;
    icon: string;
    recommended?: boolean;
  }) => (
    <Card
      style={[
        styles.methodCard,
        selectedMethod === method && styles.selectedMethodCard,
        recommended && styles.recommendedCard,
      ]}
      onPress={() => handleMethodSelect(method)}
    >
      <Card.Content style={styles.methodCardContent}>
        <View style={styles.methodCardHeader}>
          <Text style={styles.methodIcon}>{icon}</Text>
          <View style={styles.methodCardTitleContainer}>
            <Text style={styles.methodCardTitle}>{title}</Text>
            {recommended && (
              <Text style={styles.recommendedBadge}>RECOMMENDED</Text>
            )}
          </View>
        </View>
        <Text style={styles.methodCardDescription}>{description}</Text>
        {selectedMethod === method && (
          <View style={styles.checkmark}>
            <Text style={styles.checkmarkText}>✓</Text>
          </View>
        )}
      </Card.Content>
    </Card>
  );

  const BackupCodesModal = () => {
    if (!showBackupCodes || !setupResult?.backupCodes) return null;

    return (
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Backup Recovery Codes</Text>
            <IconButton
              icon="close"
              size={24}
              onPress={() => setShowBackupCodes(false)}
            />
          </View>
          
          <Text style={styles.modalDescription}>
            Save these codes in a secure place. You can use them to access your account if you lose access to your authenticator.
          </Text>
          
          <View style={styles.backupCodesContainer}>
            {setupResult.backupCodes.map((code, index) => (
              <View key={index} style={styles.backupCodeRow}>
                <Text style={styles.backupCode}>{code}</Text>
                <TouchableOpacity
                  onPress={() => handleCopyToClipboard(code, 'Code')}
                  style={styles.copyButton}
                >
                  <Text style={styles.copyButtonText}>📋</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
          
          <View style={styles.modalActions}>
            <Button
              mode="outlined"
              onPress={handleShareBackupCodes}
              style={styles.modalButton}
            >
              Share Codes
            </Button>
            <Button
              mode="contained"
              onPress={() => setShowBackupCodes(false)}
              style={styles.modalButton}
            >
              Done
            </Button>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[colors.primary.main, colors.primary.light]}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Setup Two-Factor Authentication</Text>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.formContainer}>
            <Text style={styles.sectionTitle}>Choose Your Method</Text>
            <Text style={styles.sectionDescription}>
              Select how you'd like to receive your verification codes
            </Text>

            <MethodSelectionCard
              method="sms"
              title="SMS Authentication"
              description="Receive codes via text message to your phone"
              icon="📱"
              recommended
            />

            <MethodSelectionCard
              method="totp"
              title="Authenticator App"
              description="Use Google Authenticator or similar apps"
              icon="🔐"
            />

            {selectedMethod === 'sms' && (
              <View style={styles.setupForm}>
                <Divider style={styles.divider} />
                <Text style={styles.formTitle}>Enter Your Phone Number</Text>
                
                <FormField
                  control={control}
                  name="phoneNumber"
                  label="Phone Number"
                  error={errors.phoneNumber?.message}
                  inputProps={{
                    placeholder: "+1234567890",
                    keyboardType: 'phone-pad',
                    autoComplete: 'tel',
                  }}
                />

                <Button
                  mode="contained"
                  onPress={handleSubmit(handleSMSSetup)}
                  loading={isLoading}
                  disabled={isLoading || !phoneNumber}
                  style={styles.setupButton}
                  buttonColor={colors.primary.main}
                >
                  Setup SMS Authentication
                </Button>
              </View>
            )}

            {selectedMethod === 'totp' && (
              <View style={styles.setupForm}>
                <Divider style={styles.divider} />
                <Text style={styles.formTitle}>Setup Authenticator App</Text>
                
                <View style={styles.instructionsContainer}>
                  <Text style={styles.instructionStep}>1. Install Google Authenticator or Authy</Text>
                  <Text style={styles.instructionStep}>2. Open the app and tap "Add Account"</Text>
                  <Text style={styles.instructionStep}>3. Select "Enter Setup Key"</Text>
                  <Text style={styles.instructionStep}>4. Enter the account details manually</Text>
                </View>

                <Button
                  mode="contained"
                  onPress={handleTOTPSetup}
                  loading={isLoading}
                  disabled={isLoading}
                  style={styles.setupButton}
                  buttonColor={colors.primary.main}
                >
                  Generate Secret Key
                </Button>
              </View>
            )}

            {setupResult?.success && setupResult.secret && (
              <View style={styles.secretContainer}>
                <Text style={styles.secretTitle}>Your Secret Key</Text>
                <Text style={styles.secretDescription}>
                  Enter this key manually in your authenticator app:
                </Text>
                
                <View style={styles.secretBox}>
                  <Text style={styles.secretText}>{setupResult.secret}</Text>
                  <TouchableOpacity
                    onPress={() => handleCopyToClipboard(setupResult.secret!, 'Secret key')}
                    style={styles.copyIconButton}
                  >
                    <Text style={styles.copyIcon}>📋</Text>
                  </TouchableOpacity>
                </View>
                
                <Text style={styles.secretNote}>
                  Account Name: BrainFit Society{'\n'}
                  Account Type: Time-based (TOTP)
                </Text>
              </View>
            )}
          </View>
        </ScrollView>

        <BackupCodesModal />
      </LinearGradient>
    </SafeAreaView>
  );
};

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.neutral.white + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  backButtonText: {
    fontSize: 20,
    color: colors.neutral.white,
    fontWeight: '600',
  },
  headerTitle: {
    ...typography.h3,
    color: colors.neutral.white,
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  formContainer: {
    backgroundColor: colors.neutral.white,
    borderRadius: 24,
    padding: spacing.xl,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.h2,
    color: colors.neutral[900],
    marginBottom: spacing.sm,
  },
  sectionDescription: {
    ...typography.body1,
    color: colors.neutral[600],
    marginBottom: spacing.xl,
    lineHeight: 24,
  },
  methodCard: {
    marginBottom: spacing.md,
    borderWidth: 2,
    borderColor: colors.neutral[200],
  },
  selectedMethodCard: {
    borderColor: colors.primary.main,
    backgroundColor: colors.primary.main + '10',
  },
  recommendedCard: {
    borderColor: colors.semantic.success,
  },
  methodCardContent: {
    position: 'relative',
  },
  methodCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  methodIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  methodCardTitleContainer: {
    flex: 1,
  },
  methodCardTitle: {
    ...typography.h4,
    color: colors.neutral[900],
  },
  recommendedBadge: {
    ...typography.caption,
    color: colors.semantic.success,
    fontWeight: 'bold',
    marginTop: 2,
  },
  methodCardDescription: {
    ...typography.body2,
    color: colors.neutral[600],
    lineHeight: 20,
  },
  checkmark: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: colors.neutral.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  setupForm: {
    marginTop: spacing.lg,
  },
  divider: {
    marginBottom: spacing.lg,
  },
  formTitle: {
    ...typography.h4,
    color: colors.neutral[900],
    marginBottom: spacing.lg,
  },
  setupButton: {
    marginTop: spacing.lg,
    borderRadius: 12,
  },
  instructionsContainer: {
    backgroundColor: colors.neutral[50],
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  instructionStep: {
    ...typography.body2,
    color: colors.neutral[700],
    marginBottom: spacing.sm,
    lineHeight: 20,
  },
  secretContainer: {
    marginTop: spacing.xl,
    backgroundColor: colors.neutral[50],
    borderRadius: 12,
    padding: spacing.lg,
  },
  secretTitle: {
    ...typography.h4,
    color: colors.neutral[900],
    marginBottom: spacing.sm,
  },
  secretDescription: {
    ...typography.body2,
    color: colors.neutral[600],
    marginBottom: spacing.lg,
  },
  secretBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral.white,
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.neutral[300],
  },
  secretText: {
    ...typography.body1,
    fontFamily: 'monospace',
    color: colors.neutral[900],
    flex: 1,
    letterSpacing: 1,
  },
  copyIconButton: {
    padding: spacing.sm,
  },
  copyIcon: {
    fontSize: 18,
  },
  secretNote: {
    ...typography.caption,
    color: colors.neutral[500],
    fontStyle: 'italic',
    lineHeight: 16,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.neutral[900] + '80',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  modal: {
    backgroundColor: colors.neutral.white,
    borderRadius: 16,
    maxHeight: '80%',
    width: '100%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  modalTitle: {
    ...typography.h3,
    color: colors.neutral[900],
  },
  modalDescription: {
    ...typography.body2,
    color: colors.neutral[600],
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    lineHeight: 20,
  },
  backupCodesContainer: {
    paddingHorizontal: spacing.lg,
    maxHeight: 300,
  },
  backupCodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral[50],
    borderRadius: 8,
    marginBottom: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  backupCode: {
    ...typography.body1,
    fontFamily: 'monospace',
    color: colors.neutral[900],
    flex: 1,
    letterSpacing: 1,
  },
  copyButton: {
    padding: spacing.sm,
  },
  copyButtonText: {
    fontSize: 16,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    gap: spacing.md,
  },
  modalButton: {
    flex: 1,
    borderRadius: 8,
  },
});

export default TwoFactorSetupScreen;