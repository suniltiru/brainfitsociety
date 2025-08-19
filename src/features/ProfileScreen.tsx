import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useThemeMode } from '../app/ThemeContext';
import { Button, TextInput, Snackbar, Dialog, Portal, Paragraph } from 'react-native-paper';
import LottieView from 'lottie-react-native';
import { useSelector, useDispatch } from 'react-redux';
import { updateProfile } from '../store/userSlice';
import type { RootState } from '../store/store';
import { API_URL } from '../utils/api';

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
      .then(res => res.json())
      .then(data => {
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

  const handleAddressLookup = async () => {
    // Example: Call address lookup API
    const res = await fetch(`${API_URL}/address-lookup?postcode=${postcode}&houseNumber=${houseNumber}`);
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
    setError('');
    setSuccess('');
    try {
      // Replace with actual API call
      await new Promise(res => setTimeout(res, 1500));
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

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 24,
      backgroundColor: theme.colors.background,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 12,
      color: theme.colors.text,
    },
    card: {
      borderRadius: theme.roundness,
      padding: 18,
      marginBottom: 18,
      backgroundColor: theme.colors.card,
      shadowColor: theme.colors.border,
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 2,
    },
    label: {
      color: theme.colors.text,
      fontSize: 16,
      flex: 1,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    error: {
      color: theme.colors.error,
      marginBottom: 8,
    },
    success: {
      color: theme.colors.success,
      marginBottom: 8,
    },
    input: {
      marginBottom: 8,
      backgroundColor: theme.colors.card,
      color: theme.colors.text,
    },
    button: {
      marginBottom: 8,
      backgroundColor: theme.colors.accent,
    },
    delete: {
      marginTop: 24,
      backgroundColor: theme.colors.error,
    },
  });

  return (
    <View style={styles.container} accessible accessibilityLabel="Profile screen">
      <Text style={styles.title} accessibilityRole="header">Edit Profile</Text>
      {loading && <Text style={{ color: theme.colors.text }}>Loading...</Text>}
      {error && <Text style={styles.error}>{error}</Text>}
      <TextInput mode="flat" label="Name" value={name} onChangeText={setName} style={styles.input} accessibilityLabel="Name" />
      <TextInput mode="flat" label="Email" value={email} onChangeText={setEmail} style={styles.input} accessibilityLabel="Email" />
      <TextInput mode="flat" label="Phone" value={phone} onChangeText={setPhone} style={styles.input} accessibilityLabel="Phone" />
      <TextInput mode="flat" label="Postcode" value={postcode} onChangeText={setPostcode} style={styles.input} accessibilityLabel="Postcode" />
      <TextInput mode="flat" label="House Number" value={houseNumber} onChangeText={setHouseNumber} style={styles.input} accessibilityLabel="House Number" />
      <Button mode="outlined" onPress={handleAddressLookup} style={styles.button} accessibilityLabel="Lookup Address">Lookup Address</Button>
      <TextInput mode="flat" label="Address" value={address} onChangeText={setAddress} style={styles.input} accessibilityLabel="Address" />
      <Button mode="contained" onPress={handleSave} disabled={loading} style={styles.button} accessibilityLabel="Save Profile">Save</Button>
      <Button
        mode="contained"
        style={styles.delete}
        onPress={() => setDeleteDialogVisible(true)}
        accessibilityLabel="Delete Account"
      >
        Delete Account
      </Button>

      <Portal>
        <Dialog visible={deleteDialogVisible} onDismiss={() => setDeleteDialogVisible(false)}>
          <Dialog.Title>Confirm Account Deletion</Dialog.Title>
          <Dialog.Content>
            <Paragraph>Are you sure you want to delete your account? This action cannot be undone.</Paragraph>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setDeleteDialogVisible(false)} disabled={deleting}>Cancel</Button>
            <Button onPress={handleDeleteAccount} loading={deleting} disabled={deleting} color="#d32f2f">Delete</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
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
      <Snackbar
        visible={showSnackbar}
        onDismiss={() => setShowSnackbar(false)}
        duration={2000}
        style={{ backgroundColor: success ? theme.colors.success : theme.colors.error }}
        accessibilityLabel={success ? 'Success message' : 'Error message'}
      >
        {success || error}
      </Snackbar>
    </View>
  );
};

export default ProfileScreen;
