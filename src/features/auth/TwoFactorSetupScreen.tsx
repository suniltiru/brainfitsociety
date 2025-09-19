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

import { Colors, Typography, Spacing } from '../../theme/DesignSystem';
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
  const [selectedMethod, setSelectedMethod] = useState<TwoFactorMethod | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [setupResult, setSetupResult] = useState<TwoFactorSetupResult | null>(null);
  const [showBackupCodes, setShowBackupCodes] = useState(false);
  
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
        colors={[Colors.primary.main, Colors.primary.light]}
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
                  buttonColor={Colors.primary.main}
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
                  buttonColor={Colors.primary.main}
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.neutral.white + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  backButtonText: {
    fontSize: 20,
    color: Colors.neutral.white,
    fontWeight: '600',
  },
  headerTitle: {
    ...Typography.h3,
    color: Colors.neutral.white,
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  formContainer: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 24,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.h2,
    color: Colors.neutral[900],
    marginBottom: Spacing.sm,
  },
  sectionDescription: {
    ...Typography.body1,
    color: Colors.neutral[600],
    marginBottom: Spacing.xl,
    lineHeight: 24,
  },
  methodCard: {
    marginBottom: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.neutral[200],
  },
  selectedMethodCard: {
    borderColor: Colors.primary.main,
    backgroundColor: Colors.primary.main + '10',
  },
  recommendedCard: {
    borderColor: Colors.semantic.success,
  },
  methodCardContent: {
    position: 'relative',
  },
  methodCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  methodIcon: {
    fontSize: 24,
    marginRight: Spacing.md,
  },
  methodCardTitleContainer: {
    flex: 1,
  },
  methodCardTitle: {
    ...Typography.h4,
    color: Colors.neutral[900],
  },
  recommendedBadge: {
    ...Typography.caption,
    color: Colors.semantic.success,
    fontWeight: 'bold',
    marginTop: 2,
  },
  methodCardDescription: {
    ...Typography.body2,
    color: Colors.neutral[600],
    lineHeight: 20,
  },
  checkmark: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: Colors.neutral.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  setupForm: {
    marginTop: Spacing.lg,
  },
  divider: {
    marginBottom: Spacing.lg,
  },
  formTitle: {
    ...Typography.h4,
    color: Colors.neutral[900],
    marginBottom: Spacing.lg,
  },
  setupButton: {
    marginTop: Spacing.lg,
    borderRadius: 12,
  },
  instructionsContainer: {
    backgroundColor: Colors.neutral[50],
    borderRadius: 12,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  instructionStep: {
    ...Typography.body2,
    color: Colors.neutral[700],
    marginBottom: Spacing.sm,
    lineHeight: 20,
  },
  secretContainer: {
    marginTop: Spacing.xl,
    backgroundColor: Colors.neutral[50],
    borderRadius: 12,
    padding: Spacing.lg,
  },
  secretTitle: {
    ...Typography.h4,
    color: Colors.neutral[900],
    marginBottom: Spacing.sm,
  },
  secretDescription: {
    ...Typography.body2,
    color: Colors.neutral[600],
    marginBottom: Spacing.lg,
  },
  secretBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.neutral.white,
    borderRadius: 8,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.neutral[300],
  },
  secretText: {
    ...Typography.body1,
    fontFamily: 'monospace',
    color: Colors.neutral[900],
    flex: 1,
    letterSpacing: 1,
  },
  copyIconButton: {
    padding: Spacing.sm,
  },
  copyIcon: {
    fontSize: 18,
  },
  secretNote: {
    ...Typography.caption,
    color: Colors.neutral[500],
    fontStyle: 'italic',
    lineHeight: 16,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.neutral[900] + '80',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
  },
  modal: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 16,
    maxHeight: '80%',
    width: '100%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  modalTitle: {
    ...Typography.h3,
    color: Colors.neutral[900],
  },
  modalDescription: {
    ...Typography.body2,
    color: Colors.neutral[600],
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    lineHeight: 20,
  },
  backupCodesContainer: {
    paddingHorizontal: Spacing.lg,
    maxHeight: 300,
  },
  backupCodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.neutral[50],
    borderRadius: 8,
    marginBottom: Spacing.sm,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },
  backupCode: {
    ...Typography.body1,
    fontFamily: 'monospace',
    color: Colors.neutral[900],
    flex: 1,
    letterSpacing: 1,
  },
  copyButton: {
    padding: Spacing.sm,
  },
  copyButtonText: {
    fontSize: 16,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    gap: Spacing.md,
  },
  modalButton: {
    flex: 1,
    borderRadius: 8,
  },
});

export default TwoFactorSetupScreen;