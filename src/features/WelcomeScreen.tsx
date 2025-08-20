import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemeMode } from '../app/ThemeContext';
import GradientBackground from '../app/GradientBackground';

type RootStackParamList = {
  TestStep1Emotions: undefined;
};

const WelcomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { theme } = useThemeMode();
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.colors.background,
      padding: 24,
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      color: theme.colors.text,
      marginBottom: 16,
    },
    subtitle: {
      fontSize: 16,
      color: theme.colors.text,
      marginBottom: 32,
      textAlign: 'center',
    },
    button: {
      backgroundColor: theme.colors.accent,
      borderRadius: theme.roundness,
      paddingHorizontal: 24,
      paddingVertical: 8,
    },
  });
  return (
    <GradientBackground style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">Welcome to BrainfitSociety!</Text>
      <Text style={styles.subtitle}>Start your journey by taking your first test.</Text>
      <Button
        mode="contained"
        onPress={() => navigation.navigate('TestStep1Emotions')}
        style={styles.button}
        accessibilityLabel="Start Test"
        accessibilityRole="button"
      >
        Start Test
      </Button>
    </GradientBackground>
  );
};

export default WelcomeScreen;
