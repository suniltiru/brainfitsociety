// Enhanced Profile Screen - Design-Compliant
import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Button, Snackbar } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import LottieView from 'lottie-react-native';
import { useSelector, useDispatch } from 'react-redux';
import { updateProfile } from '../../store/userSlice';
import type { RootState } from '../../store/store';
import { API_URL } from '../../utils/api';
import { Colors, Typography, Spacing } from '../../theme/EnhancedDesignSystem';
import LogoutButton from '../auth/LogoutButton';

// Enhanced TextInput Component
const EnhancedTextInput: React.FC<{
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
  secureTextEntry?: boolean;
  multiline?: boolean;
  editable?: boolean;
}> = ({ 
  label, 
  value, 
  onChangeText, 
  placeholder, 
  keyboardType = 'default',
  secureTextEntry = false,
  multiline = false,
  editable = true
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.inputContainer}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={[
        styles.inputWrapper,
        isFocused && styles.inputWrapperFocused,
        !editable && styles.inputWrapperDisabled
      ]}>
        <TextInput
          style={[styles.textInput, multiline && styles.textInputMultiline]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={Colors.neutral[400]}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          multiline={multiline}
          numberOfLines={multiline ? 3 : 1}
          editable={editable}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
      </View>
    </View>
  );
};

const ProfileScreen = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user);
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [showAnimation, setShowAnimation] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState(user.address);
  const [postcode, setPostcode] = useState(user.postcode);
  const [houseNumber, setHouseNumber] = useState(user.houseNumber);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    setLoading(true);
    fetch(`${API_URL}/user/me`)
      .then((res) => res.json())
      .then((data) => {
        setName(data.name || '');
        setEmail(data.email || '');
        setPhone(data.phone || '');
        setAddress(data.address || '');
        setPostcode(data.postcode || '');
        setHouseNumber(data.houseNumber || '');
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load profile data');
        setLoading(false);
      });
  }, []);

  const handleAddressLookup = async () => {
    if (!postcode || !houseNumber) {
      setError('Please enter both postcode and house number');
      return;
    }

    try {
      const res = await fetch(
        `${API_URL}/address-lookup?postcode=${postcode}&houseNumber=${houseNumber}`,
      );
      const data = await res.json();
      if (data.address) {
        setAddress(data.address);
        setSuccess('Address found and updated!');
      } else {
        setError('No address found for this postcode and house number');
      }
    } catch {
      setError('Failed to lookup address');
    }
  };

  const handleSave = async () => {
    setError('');
    setSuccess('');
    setSaving(true);

    if (!name.trim() || !email.trim()) {
      setError('Name and email are required');
      setSaving(false);
      return;
    }

    try {
      const profileData = { name, email, phone, address, postcode, houseNumber };
      
      // API call
      await fetch(`${API_URL}/user/me`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileData),
      });

      // Update Redux store
      dispatch(updateProfile(profileData));
      
      setSuccess('Profile updated successfully!');
      setShowSnackbar(true);
      setShowAnimation(true);
      setTimeout(() => setShowAnimation(false), 2000);
    } catch {
      setError('Failed to save profile');
      setShowSnackbar(true);
    }
    setSaving(false);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to delete your account? This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await fetch(`${API_URL}/user/me`, { method: 'DELETE' });
              setSuccess('Account deleted successfully');
            } catch {
              setError('Failed to delete account');
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <LinearGradient
          colors={[Colors.primary.main, Colors.primary.light]}
          style={styles.backgroundGradient}
        >
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading profile...</Text>
          </View>
        </LinearGradient>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[Colors.primary.main, Colors.primary.light]}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Edit Profile</Text>
          <Text style={styles.headerSubtitle}>Update your personal information</Text>
        </View>

        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={100}
        >
          <ScrollView 
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Profile Form Card */}
            <View style={styles.formCard}>
              {error ? (
                <View style={styles.messageContainer}>
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              ) : null}

              {success ? (
                <View style={[styles.messageContainer, styles.successContainer]}>
                  <Text style={styles.successText}>{success}</Text>
                </View>
              ) : null}

              {/* Personal Information Section */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Personal Information</Text>
                
                <EnhancedTextInput
                  label="Full Name"
                  value={name}
                  onChangeText={setName}
                  placeholder="Enter your full name"
                />

                <EnhancedTextInput
                  label="Email Address"
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter your email"
                  keyboardType="email-address"
                />

                <EnhancedTextInput
                  label="Phone Number"
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="Enter your phone number"
                  keyboardType="phone-pad"
                />
              </View>

              {/* Address Section */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Address Information</Text>
                
                <View style={styles.addressRow}>
                  <View style={styles.addressField}>
                    <EnhancedTextInput
                      label="Postcode"
                      value={postcode}
                      onChangeText={setPostcode}
                      placeholder="1234 AB"
                    />
                  </View>
                  <View style={styles.addressField}>
                    <EnhancedTextInput
                      label="House Number"
                      value={houseNumber}
                      onChangeText={setHouseNumber}
                      placeholder="123"
                      keyboardType="phone-pad"
                    />
                  </View>
                </View>

                <TouchableOpacity 
                  style={styles.lookupButton}
                  onPress={handleAddressLookup}
                >
                  <Text style={styles.lookupButtonText}>🔍 Look up Address</Text>
                </TouchableOpacity>

                <EnhancedTextInput
                  label="Street Address"
                  value={address}
                  onChangeText={setAddress}
                  placeholder="Street name and number"
                  multiline
                />
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <Button
                mode="contained"
                onPress={handleSave}
                loading={saving}
                disabled={saving}
                style={styles.saveButton}
                contentStyle={styles.buttonContent}
                buttonColor={Colors.primary.main}
                textColor={Colors.neutral.white}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>

              <TouchableOpacity 
                style={styles.deleteButton}
                onPress={handleDeleteAccount}
              >
                <Text style={styles.deleteButtonText}>Delete Account</Text>
              </TouchableOpacity>
            </View>

            {/* Logout Section */}
            <View style={styles.logoutSection}>
              <LogoutButton />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Success Animation */}
        {showAnimation && (
          <View style={styles.animationOverlay}>
            <LottieView
              source={require('../../../assets/animations/success.json')}
              autoPlay
              loop={false}
              style={styles.successAnimation}
            />
          </View>
        )}

        {/* Snackbar */}
        <Snackbar
          visible={showSnackbar}
          onDismiss={() => setShowSnackbar(false)}
          duration={3000}
          style={styles.snackbar}
        >
          {success || error}
        </Snackbar>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    ...Typography.h3,
    color: Colors.neutral.white,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    alignItems: 'center',
  },
  headerTitle: {
    ...Typography.h1,
    color: Colors.neutral.white,
    marginBottom: Spacing.xs,
  },
  headerSubtitle: {
    ...Typography.body2,
    color: Colors.neutral.white,
    opacity: 0.9,
    textAlign: 'center',
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  formCard: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 24,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    shadowColor: Colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  messageContainer: {
    backgroundColor: Colors.semantic.error + '15',
    borderRadius: 12,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: Colors.semantic.error,
  },
  successContainer: {
    backgroundColor: Colors.semantic.success + '15',
    borderLeftColor: Colors.semantic.success,
  },
  errorText: {
    ...Typography.body2,
    color: Colors.semantic.error,
  },
  successText: {
    ...Typography.body2,
    color: Colors.semantic.success,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.neutral[900],
    marginBottom: Spacing.lg,
  },
  inputContainer: {
    marginBottom: Spacing.lg,
  },
  inputLabel: {
    ...Typography.body2,
    color: Colors.neutral[700],
    marginBottom: Spacing.sm,
    fontWeight: '600',
  },
  inputWrapper: {
    backgroundColor: Colors.neutral[50],
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.neutral[200],
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  inputWrapperFocused: {
    borderColor: Colors.primary.main,
    backgroundColor: Colors.neutral.white,
  },
  inputWrapperDisabled: {
    backgroundColor: Colors.neutral[100],
    opacity: 0.7,
  },
  textInput: {
    ...Typography.body1,
    color: Colors.neutral[900],
    minHeight: 44,
    textAlignVertical: 'center',
  },
  textInputMultiline: {
    minHeight: 80,
    textAlignVertical: 'top',
    paddingTop: Spacing.sm,
  },
  addressRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  addressField: {
    flex: 1,
  },
  lookupButton: {
    backgroundColor: Colors.secondary.main + '20',
    borderRadius: 12,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.secondary.main + '40',
  },
  lookupButtonText: {
    ...Typography.body1,
    color: Colors.secondary.main,
    fontWeight: '600',
  },
  actionButtons: {
    gap: Spacing.md,
  },
  saveButton: {
    borderRadius: 12,
    elevation: 0,
  },
  buttonContent: {
    height: 48,
  },
  deleteButton: {
    backgroundColor: Colors.semantic.error + '15',
    borderRadius: 12,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.semantic.error + '40',
  },
  deleteButtonText: {
    ...Typography.body1,
    color: Colors.semantic.error,
    fontWeight: '600',
  },
  logoutSection: {
    marginTop: Spacing.xl,
    alignItems: 'center',
  },
  animationOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.neutral[900] + '50',
  },
  successAnimation: {
    width: 120,
    height: 120,
  },
  snackbar: {
    backgroundColor: Colors.neutral[800],
  },
});

export default ProfileScreen;
