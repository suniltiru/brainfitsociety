import React from 'react';
import { View, Text } from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
type RootStackParamList = {
  TestStep1Emotions: undefined;
};

const WelcomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
      <Text style={{ fontSize: 28, fontWeight: 'bold', marginBottom: 16 }}>Welcome to BrainfitSociety!</Text>
      <Text style={{ fontSize: 16, marginBottom: 32 }}>Start your journey by taking your first test.</Text>
  <Button mode="contained" onPress={() => navigation.navigate('TestStep1Emotions')}>Start Test</Button>
    </View>
  );
};

export default WelcomeScreen;
