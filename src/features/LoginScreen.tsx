import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { login } from '../utils/api';

type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Home: undefined;
  Activation: undefined;
  TwoFA: undefined;
  ForgotPassword: undefined;
  Register: undefined;
};

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleLogin = async () => {
    setError('');
    if (!email || !password) {
      setError('Email and password required');
      return;
    }
    try {
      const res = await login(email, password);
      if (res.requiresActivation) {
        navigation.navigate('Activation');
        return;
      }
      if (res.requires2FA) {
        navigation.navigate('TwoFA');
        return;
      }
      if (res.token) {
        // Save token in SecureStore in real app
        navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
        return;
      }
      setError('Unknown error');
    } catch (e: any) {
      setError(e?.message || 'Login failed');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Login</Text>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={{ width: 200, margin: 8 }} />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={{ width: 200, margin: 8 }} />
      {error ? <Text style={{ color: 'red' }}>{error}</Text> : null}
      <Button title="Login" onPress={handleLogin} />
      <Button title="Forgot Password?" onPress={() => navigation.navigate('ForgotPassword')} />
      <Button title="Register" onPress={() => navigation.navigate('Register')} />
    </View>
  );
};

export default LoginScreen;
