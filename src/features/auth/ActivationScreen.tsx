import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

const ActivationScreen = () => {
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');

  const handleActivate = async () => {
    setMessage('');
    if (!code) {
      setMessage('Activation code required');
      return;
    }
    // Simulate API call
    setTimeout(() => {
      if (code === '123456') {
        setMessage('Account activated!');
      } else {
        setMessage('Invalid code');
      }
    }, 1000);
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Activate Account</Text>
      <TextInput placeholder="Activation Code" value={code} onChangeText={setCode} style={{ width: 200, margin: 8 }} />
      <Button title="Activate" onPress={handleActivate} />
      {message ? <Text style={{ color: message === 'Account activated!' ? 'green' : 'red' }}>{message}</Text> : null}
      <Button title="Resend Code" onPress={() => setMessage('Code resent!')} />
    </View>
  );
};

export default ActivationScreen;
