import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { Button, TextInput, Snackbar, Dialog, Portal, Paragraph } from 'react-native-paper';
import LottieView from 'lottie-react-native';
import { useSelector, useDispatch } from 'react-redux';
import { updateProfile } from '../store/userSlice';
import type { RootState } from '../store/store';
import { API_URL } from '../utils/api';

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

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 12 }}>Edit Profile</Text>
      {loading && <Text>Loading...</Text>}
      {error && <Text style={{ color: 'red', marginBottom: 8 }}>{error}</Text>}
      <TextInput mode="flat" label="Name" value={name} onChangeText={setName} style={{ marginBottom: 8 }} />
      <TextInput mode="flat" label="Email" value={email} onChangeText={setEmail} style={{ marginBottom: 8 }} />
      <TextInput mode="flat" label="Phone" value={phone} onChangeText={setPhone} style={{ marginBottom: 8 }} />
      <TextInput mode="flat" label="Postcode" value={postcode} onChangeText={setPostcode} style={{ marginBottom: 8 }} />
      <TextInput mode="flat" label="House Number" value={houseNumber} onChangeText={setHouseNumber} style={{ marginBottom: 8 }} />
      <Button mode="outlined" onPress={handleAddressLookup} style={{ marginBottom: 8 }}>Lookup Address</Button>
      <TextInput mode="flat" label="Address" value={address} onChangeText={setAddress} style={{ marginBottom: 8 }} />
      <Button mode="contained" onPress={handleSave} disabled={loading}>Save</Button>
      <Button
        mode="contained"
        style={{ marginTop: 24, backgroundColor: '#d32f2f' }}
        onPress={() => setDeleteDialogVisible(true)}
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
        style={{ backgroundColor: success ? 'green' : 'red' }}
      >
        {success || error}
      </Snackbar>
    </View>
  );
};

export default ProfileScreen;
