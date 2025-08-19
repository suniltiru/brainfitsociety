import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

const TwoFAScreen = () => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const handleVerify = async () => {
    setError('');
    if (code === '654321') {
      setError('');
      // Success: navigate to Home
    } else {
      setError('Invalid code');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>2FA Verification</Text>
      <TextInput placeholder="6-digit code" value={code} onChangeText={setCode} style={{ width: 200, margin: 8 }} />
      <Button title="Verify" onPress={handleVerify} />
      {error ? <Text style={{ color: 'red' }}>{error}</Text> : null}
    </View>
  );
};

export default TwoFAScreen;
