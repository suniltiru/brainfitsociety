import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

const ForgotPasswordScreen = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleForgot = async () => {
    setMessage('');
    if (!email) {
      setMessage('Email required');
      return;
    }
    // Simulate API call
    setTimeout(() => {
      setMessage('Check your email for reset link');
    }, 1000);
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Forgot Password</Text>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={{ width: 200, margin: 8 }} />
      <Button title="Send Reset Link" onPress={handleForgot} />
      {message ? <Text style={{ color: 'green' }}>{message}</Text> : null}
    </View>
  );
};

export default ForgotPasswordScreen;
