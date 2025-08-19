import React, { useState } from 'react';
import { View, Text, TextInput, Button, Switch } from 'react-native';

const RegisterScreen = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [pro, setPro] = useState(false);
  const [orgId, setOrgId] = useState('');
  const [message, setMessage] = useState('');

  const handleNext = () => {
    if (step === 1 && (!email || !password)) {
      setMessage('Email and password required');
      return;
    }
    if (step === 2 && !name) {
      setMessage('Name required');
      return;
    }
    if (step === 4 && pro && !orgId) {
      setMessage('Org ID required for professionals');
      return;
    }
    setMessage('');
    setStep(step + 1);
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Register</Text>
      {step === 1 && (
        <>
          <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={{ width: 200, margin: 8 }} />
          <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={{ width: 200, margin: 8 }} />
        </>
      )}
      {step === 2 && (
        <>
          <TextInput placeholder="Name" value={name} onChangeText={setName} style={{ width: 200, margin: 8 }} />
          <View style={{ flexDirection: 'row', alignItems: 'center', margin: 8 }}>
            <Text>Professional?</Text>
            <Switch value={pro} onValueChange={setPro} />
          </View>
        </>
      )}
      {step === 3 && (
        <>
          <Text>Subscription & Payment (mock)</Text>
        </>
      )}
      {step === 4 && pro && (
        <>
          <TextInput placeholder="Org ID" value={orgId} onChangeText={setOrgId} style={{ width: 200, margin: 8 }} />
        </>
      )}
      <Button title={step < (pro ? 4 : 3) ? 'Next' : 'Register'} onPress={handleNext} />
      {message ? <Text style={{ color: 'red' }}>{message}</Text> : null}
    </View>
  );
};

export default RegisterScreen;
