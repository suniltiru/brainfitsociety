// Shared Authentication Components - DRY & Reusable Form Components
import React, { ReactNode } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import {
  Card,
  TextInput,
  Button,
  HelperText,
  IconButton,
  ActivityIndicator,
  Surface,
  Divider,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Controller, Control, FieldError } from 'react-hook-form';
import LottieView from 'lottie-react-native';
import { 
  useEnhancedTheme, 
  useThemeColors, 
  useThemeSpacing, 
  useThemeTextStyles,
  useCommonStyles 
} from '../../theme/ThemeHooks';
import { GradientPresets } from '../../theme/DesignSystem';

const { width, height } = Dimensions.get('window');

// Base Auth Layout Component
interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  onBack?: () => void;
  gradient?: string[];
  testID?: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  title,
  subtitle,
  showBackButton = false,
  onBack,
  gradient = GradientPresets.primary,
  testID,
}) => {
  const theme = useEnhancedTheme();
  const colors = useThemeColors();
  const spacing = useThemeSpacing();
  const textStyles = useThemeTextStyles();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    gradient: {
      flex: 1,
    },
    safeArea: {
      flex: 1,
    },
    keyboardContainer: {
      flex: 1,
    },
    scrollContainer: {
      flexGrow: 1,
    },
    content: {
      flex: 1,
      padding: spacing.lg,
      justifyContent: 'center',
      minHeight: height * 0.8,
    },
    header: {
      marginBottom: spacing.xl,
      alignItems: 'center',
    },
    backButton: {
      position: 'absolute',
      top: spacing.md,
      left: spacing.md,
      zIndex: 1,
    },
    logo: {
      width: 80,
      height: 80,
      marginBottom: spacing.lg,
    },
    title: {
      ...textStyles.pageTitle,
      color: colors.textColors.inverse,
      textAlign: 'center',
      marginBottom: spacing.sm,
    },
    subtitle: {
      ...textStyles.bodyPrimary,
      color: colors.textColors.inverse,
      textAlign: 'center',
      opacity: 0.9,
      lineHeight: 24,
    },
    formCard: {
      borderRadius: spacing.lg,
      padding: spacing.xl,
      backgroundColor: colors.surface,
      elevation: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
    },
  });

  return (
    <View style={styles.container} testID={testID}>
      <LinearGradient
        colors={[gradient[0], gradient[1]]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea}>
          {showBackButton && onBack && (
            <IconButton
              icon="arrow-left"
              iconColor={colors.textColors.inverse}
              size={24}
              style={styles.backButton}
              onPress={onBack}
              testID={`${testID}-back-button`}
            />
          )}
          
          <KeyboardAvoidingView
            style={styles.keyboardContainer}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
          >
            <ScrollView
              contentContainerStyle={styles.scrollContainer}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              <View style={styles.content}>
                <View style={styles.header}>
                  <LottieView
                    source={require('../../assets/success-lottie.json')}
                    autoPlay
                    loop
                    style={styles.logo}
                    testID={`${testID}-logo`}
                  />
                  <Text style={styles.title}>{title}</Text>
                  {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
                </View>

                <Card style={styles.formCard}>
                  {children}
                </Card>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
};

// Enhanced Form Input Component
interface FormInputProps {
  name: string;
  control: Control<any>;
  label: string;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoComplete?: string;
  icon?: string;
  rightIcon?: string;
  onRightIconPress?: () => void;
  disabled?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  maxLength?: number;
  testID?: string;
  error?: FieldError;
  helperText?: string;
}

export const FormInput: React.FC<FormInputProps> = ({
  name,
  control,
  label,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
  autoComplete = 'off',
  icon,
  rightIcon,
  onRightIconPress,
  disabled = false,
  multiline = false,
  numberOfLines = 1,
  maxLength,
  testID,
  error,
  helperText,
}) => {
  const colors = useThemeColors();
  const spacing = useThemeSpacing();

  const styles = StyleSheet.create({
    container: {
      marginBottom: spacing.lg,
    },
    input: {
      backgroundColor: colors.surface,
    },
    error: {
      color: colors.semantic.error,
    },
    helper: {
      color: colors.text,
      opacity: 0.7,
    },
  });

  return (
    <View style={styles.container}>
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            label={label}
            placeholder={placeholder}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            autoCapitalize={autoCapitalize}
            autoComplete={autoComplete as any}
            disabled={disabled}
            multiline={multiline}
            numberOfLines={numberOfLines}
            maxLength={maxLength}
            mode="outlined"
            style={styles.input}
            left={icon ? <TextInput.Icon icon={icon} /> : undefined}
            right={rightIcon ? (
              <TextInput.Icon icon={rightIcon} onPress={onRightIconPress} />
            ) : undefined}
            error={!!error}
            testID={testID}
          />
        )}
      />
      {error && (
        <HelperText type="error" visible={!!error} style={styles.error}>
          {error.message}
        </HelperText>
      )}
      {helperText && !error && (
        <HelperText type="info" visible={true} style={styles.helper}>
          {helperText}
        </HelperText>
      )}
    </View>
  );
};

// Loading Button Component
interface LoadingButtonProps {
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  mode?: 'text' | 'outlined' | 'contained';
  children: ReactNode;
  style?: any;
  labelStyle?: any;
  icon?: string;
  testID?: string;
}

export const LoadingButton: React.FC<LoadingButtonProps> = ({
  onPress,
  loading = false,
  disabled = false,
  mode = 'contained',
  children,
  style,
  labelStyle,
  icon,
  testID,
}) => {
  const colors = useThemeColors();
  const spacing = useThemeSpacing();

  const styles = StyleSheet.create({
    button: {
      borderRadius: spacing.md,
      paddingVertical: spacing.xs,
    },
    label: {
      fontSize: 16,
      fontWeight: 'bold',
    },
  });

  return (
    <Button
      mode={mode}
      onPress={onPress}
      disabled={disabled || loading}
      loading={loading}
      icon={loading ? undefined : icon}
      style={[styles.button, style]}
      labelStyle={[styles.label, labelStyle]}
      testID={testID}
    >
      {children}
    </Button>
  );
};

// Social Login Button Component
interface SocialButtonProps {
  provider: 'google' | 'apple' | 'facebook';
  onPress: () => void;
  disabled?: boolean;
  testID?: string;
}

export const SocialButton: React.FC<SocialButtonProps> = ({
  provider,
  onPress,
  disabled = false,
  testID,
}) => {
  const colors = useThemeColors();
  const spacing = useThemeSpacing();

  const providerConfig = {
    google: {
      icon: 'google',
      label: 'Continue with Google',
      colors: ['#4285F4', '#34A853'],
    },
    apple: {
      icon: 'apple',
      label: 'Continue with Apple',
      colors: ['#000000', '#333333'],
    },
    facebook: {
      icon: 'facebook',
      label: 'Continue with Facebook',
      colors: ['#1877F2', '#42A5F5'],
    },
  };

  const config = providerConfig[provider];

  const styles = StyleSheet.create({
    button: {
      marginBottom: spacing.md,
      borderRadius: spacing.md,
      elevation: 2,
    },
    gradient: {
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: spacing.md,
    },
    icon: {
      marginRight: spacing.sm,
    },
    label: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: 'bold',
    },
  });

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      disabled={disabled}
      testID={testID}
    >
      <LinearGradient
        colors={[config.colors[0], config.colors[1]]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        <IconButton
          icon={config.icon}
          iconColor="#FFFFFF"
          size={20}
          style={styles.icon}
        />
        <Text style={styles.label}>{config.label}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

// Link Button Component
interface LinkButtonProps {
  onPress: () => void;
  children: ReactNode;
  disabled?: boolean;
  color?: string;
  testID?: string;
}

export const LinkButton: React.FC<LinkButtonProps> = ({
  onPress,
  children,
  disabled = false,
  color,
  testID,
}) => {
  const colors = useThemeColors();
  const textStyles = useThemeTextStyles();

  const styles = StyleSheet.create({
    text: {
      ...textStyles.bodyPrimary,
      color: color || colors.primary,
      textDecorationLine: 'underline',
    },
  });

  return (
    <TouchableOpacity onPress={onPress} disabled={disabled} testID={testID}>
      <Text style={styles.text}>{children}</Text>
    </TouchableOpacity>
  );
};

// Divider with Text Component
interface DividerWithTextProps {
  text: string;
  testID?: string;
}

export const DividerWithText: React.FC<DividerWithTextProps> = ({
  text,
  testID,
}) => {
  const colors = useThemeColors();
  const spacing = useThemeSpacing();
  const textStyles = useThemeTextStyles();

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: spacing.lg,
    },
    divider: {
      flex: 1,
    },
    text: {
      ...textStyles.caption,
      color: colors.text,
      opacity: 0.7,
      marginHorizontal: spacing.md,
    },
  });

  return (
    <View style={styles.container} testID={testID}>
      <Divider style={styles.divider} />
      <Text style={styles.text}>{text}</Text>
      <Divider style={styles.divider} />
    </View>
  );
};

// Error Message Component
interface ErrorMessageProps {
  message: string;
  visible: boolean;
  onDismiss?: () => void;
  testID?: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  visible,
  onDismiss,
  testID,
}) => {
  const colors = useThemeColors();
  const spacing = useThemeSpacing();
  const textStyles = useThemeTextStyles();

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.semantic.error,
      padding: spacing.md,
      borderRadius: spacing.sm,
      marginBottom: spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
    },
    text: {
      ...textStyles.bodyPrimary,
      color: '#FFFFFF',
      flex: 1,
    },
    icon: {
      marginRight: spacing.sm,
    },
    dismissButton: {
      marginLeft: spacing.sm,
    },
  });

  if (!visible || !message) return null;

  return (
    <Surface style={styles.container} testID={testID}>
      <IconButton
        icon="alert-circle"
        iconColor="#FFFFFF"
        size={20}
        style={styles.icon}
      />
      <Text style={styles.text}>{message}</Text>
      {onDismiss && (
        <IconButton
          icon="close"
          iconColor="#FFFFFF"
          size={20}
          style={styles.dismissButton}
          onPress={onDismiss}
        />
      )}
    </Surface>
  );
};

// Success Message Component
interface SuccessMessageProps {
  message: string;
  visible: boolean;
  onDismiss?: () => void;
  testID?: string;
}

export const SuccessMessage: React.FC<SuccessMessageProps> = ({
  message,
  visible,
  onDismiss,
  testID,
}) => {
  const colors = useThemeColors();
  const spacing = useThemeSpacing();
  const textStyles = useThemeTextStyles();

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.semantic.success,
      padding: spacing.md,
      borderRadius: spacing.sm,
      marginBottom: spacing.lg,
      flexDirection: 'row',
      alignItems: 'center',
    },
    text: {
      ...textStyles.bodyPrimary,
      color: '#FFFFFF',
      flex: 1,
    },
    icon: {
      marginRight: spacing.sm,
    },
    dismissButton: {
      marginLeft: spacing.sm,
    },
  });

  if (!visible || !message) return null;

  return (
    <Surface style={styles.container} testID={testID}>
      <IconButton
        icon="check-circle"
        iconColor="#FFFFFF"
        size={20}
        style={styles.icon}
      />
      <Text style={styles.text}>{message}</Text>
      {onDismiss && (
        <IconButton
          icon="close"
          iconColor="#FFFFFF"
          size={20}
          style={styles.dismissButton}
          onPress={onDismiss}
        />
      )}
    </Surface>
  );
};

// Code Input Component (for 2FA/Activation)
interface CodeInputProps {
  length: number;
  value: string;
  onChangeText: (text: string) => void;
  error?: boolean;
  testID?: string;
}

export const CodeInput: React.FC<CodeInputProps> = ({
  length,
  value,
  onChangeText,
  error = false,
  testID,
}) => {
  const colors = useThemeColors();
  const spacing = useThemeSpacing();
  const textStyles = useThemeTextStyles();

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginVertical: spacing.lg,
    },
    digitContainer: {
      width: 45,
      height: 55,
      borderWidth: 2,
      borderColor: error ? colors.semantic.error : colors.surface,
      borderRadius: spacing.sm,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surface,
    },
    digitContainerFilled: {
      borderColor: colors.primary,
      backgroundColor: colors.primary + '10',
    },
    digit: {
      ...textStyles.cardTitle,
      color: colors.text,
      fontWeight: 'bold',
    },
    hiddenInput: {
      position: 'absolute',
      opacity: 0,
    },
  });

  return (
    <View style={styles.container} testID={testID}>
      <TextInput
        style={styles.hiddenInput}
        value={value}
        onChangeText={onChangeText}
        keyboardType="numeric"
        maxLength={length}
        autoFocus
      />
      {Array.from({ length }, (_, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.digitContainer,
            value[index] && styles.digitContainerFilled,
          ]}
          onPress={() => {
            // Focus the hidden input
          }}
        >
          <Text style={styles.digit}>{value[index] || ''}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

// Password Strength Indicator
interface PasswordStrengthProps {
  password: string;
  testID?: string;
}

export const PasswordStrength: React.FC<PasswordStrengthProps> = ({
  password,
  testID,
}) => {
  const colors = useThemeColors();
  const spacing = useThemeSpacing();
  const textStyles = useThemeTextStyles();

  const getStrength = (pwd: string) => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[a-z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    return score;
  };

  const strength = getStrength(password);
  const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = [
    colors.semantic.error,
    '#FF9800',
    '#FFC107',
    '#4CAF50',
    colors.semantic.success,
  ];

  const styles = StyleSheet.create({
    container: {
      marginTop: spacing.sm,
    },
    progressContainer: {
      flexDirection: 'row',
      marginBottom: spacing.xs,
    },
    progressBar: {
      flex: 1,
      height: 4,
      backgroundColor: colors.surface,
      marginRight: spacing.xs,
      borderRadius: 2,
    },
    progressFilled: {
      backgroundColor: strengthColors[strength - 1] || colors.surface,
    },
    label: {
      ...textStyles.caption,
      color: strengthColors[strength - 1] || colors.text,
      fontWeight: 'bold',
    },
  });

  if (!password) return null;

  return (
    <View style={styles.container} testID={testID}>
      <View style={styles.progressContainer}>
        {Array.from({ length: 5 }, (_, index) => (
          <View
            key={index}
            style={[
              styles.progressBar,
              index < strength && styles.progressFilled,
            ]}
          />
        ))}
      </View>
      <Text style={styles.label}>
        {strengthLabels[strength - 1] || 'Enter password'}
      </Text>
    </View>
  );
};

export default {
  AuthLayout,
  FormInput,
  LoadingButton,
  SocialButton,
  LinkButton,
  DividerWithText,
  ErrorMessage,
  SuccessMessage,
  CodeInput,
  PasswordStrength,
};
