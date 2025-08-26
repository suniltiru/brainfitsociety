import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useThemeMode } from '../../app/ThemeContext';
import {
  Button,
  TextInput,
  Snackbar,
  Dialog,
  Portal,
  Paragraph,
  Text as PaperText,
} from 'react-native-paper';
import LottieView from 'lottie-react-native';
import { useSelector, useDispatch } from 'react-redux';
import { updateProfile } from '../../store/userSlice';
import type { RootState } from '../../store/store';
import { API_URL } from '../../utils/api';
import GradientBackground from '../../app/GradientBackground';
import LogoutButton from '../auth/LogoutButton';

const ProfileScreen = () => {
  const { theme } = useThemeMode();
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
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(`${API_URL}/user/me`)
      .then((res) => res.json())
      .then((data) => {
        dispatch(updateProfile(data));
        setName(data.name || '');
        setEmail(data.email || '');
        setPhone(data.phone || '');
        setAddress(data.address || '');
        setPostcode(data.postcode || '');
        setHouseNumber(data.houseNumber || '');
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load profile');
        setLoading(false);
      });
  }, [dispatch]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      paddingHorizontal: 24,
      paddingTop: 24,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 16,
      color: theme.colors.primary,
      fontFamily: theme.fonts.heading,
      textAlign: 'center',
    },
    error: {
      color: theme.colors.error,
      marginBottom: 8,
      fontFamily: theme.fonts.regular,
    },
    success: {
      color: theme.colors.accent,
      marginBottom: 8,
      fontFamily: theme.fonts.regular,
    },
    input: {
      marginBottom: 12,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      fontSize: 16,
    },
    button: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.roundness,
      marginTop: 16,
      elevation: 2,
    },
    buttonLabel: {
      color: theme.colors.surface,
      fontWeight: 'bold',
      fontSize: 17,
      fontFamily: theme.fonts.regular,
    },
    delete: {
      marginTop: 24,
      backgroundColor: theme.colors.error,
    },
  });

  const handleAddressLookup = async () => {
    const res = await fetch(
      `${API_URL}/address-lookup?postcode=${postcode}&houseNumber=${houseNumber}`,
    );
    const data = await res.json();
    setAddress(data.address || '');
  };

  const handleSave = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    setShowAnimation(false);
    setShowSnackbar(false);
    const updated = { name, email, phone, address, postcode, houseNumber };
    try {
      const res = await fetch(`${API_URL}/user/me`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error('Save failed');
      dispatch(updateProfile(updated));
      setSuccess('Profile saved!');
      setShowSnackbar(true);
      setShowAnimation(true);
      setTimeout(() => setShowAnimation(false), 2000);
    } catch {
      setError('Failed to save profile');
      setShowSnackbar(true);
    }
    setLoading(false);
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    setSuccess('');
    try {
      // Replace with actual API call
      await new Promise((res) => setTimeout(res, 1500));
      setSuccess('Account deleted successfully');
      setShowSnackbar(true);
      setDeleteDialogVisible(false);
      // Optionally trigger animation or navigation
    } catch (e) {
      setError('Failed to delete account');
      setShowSnackbar(true);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <GradientBackground style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={64}
      >
        <ScrollView
          contentContainerStyle={{ paddingBottom: 32 }}
          keyboardShouldPersistTaps="handled"
        >
          <PaperText style={styles.title} accessibilityRole="header">
            Edit Profile
          </PaperText>
          {loading && (
            <PaperText style={{ color: theme.colors.text }}>
              Loading...
            </PaperText>
          )}
          {error && <PaperText style={styles.error}>{error}</PaperText>}
          <TextInput
            mode="flat"
            label="Name"
            value={name}
            onChangeText={setName}
            style={styles.input}
            accessibilityLabel="Name"
          />
          <TextInput
            mode="flat"
            label="Email"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            accessibilityLabel="Email"
          />
          <TextInput
            mode="flat"
            label="Phone"
            value={phone}
            onChangeText={setPhone}
            style={styles.input}
            accessibilityLabel="Phone"
          />
          <TextInput
            mode="flat"
            label="Postcode"
            value={postcode}
            onChangeText={setPostcode}
            style={styles.input}
            accessibilityLabel="Postcode"
          />
          <TextInput
            mode="flat"
            label="House Number"
            value={houseNumber}
            onChangeText={setHouseNumber}
            style={styles.input}
            accessibilityLabel="House Number"
          />
          <Button
            mode="outlined"
            onPress={handleAddressLookup}
            style={styles.button}
            accessibilityLabel="Lookup Address"
          >
            Lookup Address
          </Button>
          <TextInput
            mode="flat"
            label="Address"
            value={address}
            onChangeText={setAddress}
            style={styles.input}
            accessibilityLabel="Address"
          />
          <Button
            mode="contained"
            onPress={handleSave}
            disabled={loading}
            style={styles.button}
            accessibilityLabel="Save Profile"
          >
            Save
          </Button>
          <Button
            mode="contained"
            style={styles.delete}
            onPress={() => setDeleteDialogVisible(true)}
            accessibilityLabel="Delete Account"
          >
            Delete Account
          </Button>
          {showAnimation && (
            <View style={{ alignItems: 'center', marginTop: 24 }}>
              <LottieView
                source={require('../../assets/success-lottie.json')}
                autoPlay
                loop={false}
                style={{ width: 120, height: 120 }}
              />
            </View>
          )}
          <Portal>
            <Dialog
              visible={deleteDialogVisible}
              onDismiss={() => setDeleteDialogVisible(false)}
            >
              <Dialog.Title>Confirm Account Deletion</Dialog.Title>
              <Dialog.Content>
                <Paragraph>
                  Are you sure you want to delete your account? This action
                  cannot be undone.
                </Paragraph>
              </Dialog.Content>
              <Dialog.Actions>
                <Button
                  onPress={() => setDeleteDialogVisible(false)}
                  disabled={deleting}
                >
                  Cancel
                </Button>
                <Button
                  onPress={handleDeleteAccount}
                  loading={deleting}
                  disabled={deleting}
                  color="#d32f2f"
                >
                  Delete
                </Button>
              </Dialog.Actions>
            </Dialog>
          </Portal>
          <Snackbar
            visible={showSnackbar}
            onDismiss={() => setShowSnackbar(false)}
            duration={2000}
            style={{
              backgroundColor: success
                ? theme.colors.success
                : theme.colors.error,
            }}
            accessibilityLabel={success ? 'Success message' : 'Error message'}
          >
            {success || error}
          </Snackbar>
          <View
            style={{
              marginTop: 32,
              marginBottom: 16,
              width: '100%',
              alignItems: 'center',
            }}
          >
            <LogoutButton />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
};

export default ProfileScreen;
