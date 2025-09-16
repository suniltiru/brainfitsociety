import React from 'react';
import { Text } from 'react-native';

const PasswordStrengthMeter = ({ password }: { password: string }) => {
  let strength = '';
  let color = 'gray';
  if (!password) {
    strength = '';
  } else if (password.length < 6) {
    strength = 'Weak';
    color = 'red';
  } else if (/[A-Z]/.test(password) && /[0-9]/.test(password) && password.length >= 8) {
    strength = 'Strong';
    color = 'green';
  } else {
    strength = 'Medium';
    color = 'orange';
  }
  if (!strength) return null;
  return (
    <Text style={{ color, marginBottom: 8 }} accessibilityLabel={`Password strength: ${strength}`}>Password strength: {strength}</Text>
  );
};

export default PasswordStrengthMeter;
