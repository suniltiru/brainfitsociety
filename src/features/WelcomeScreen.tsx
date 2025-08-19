import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useThemeMode } from '../app/ThemeContext';
type RootStackParamList = {
  TestStep1Emotions: undefined;
};

const WelcomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { mode } = useThemeMode();
  const themeColors = mode === 'dark'
    ? { bg: '#181a20', text: '#fff', accent: '#1976d2' }
    : { bg: '#f5f5f5', text: '#222', accent: '#1976d2' };
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: themeColors.bg,
      padding: 24,
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      color: themeColors.text,
      marginBottom: 16,
    },
    subtitle: {
      fontSize: 16,
      color: themeColors.text,
      marginBottom: 32,
      textAlign: 'center',
    },
    button: {
      backgroundColor: themeColors.accent,
      borderRadius: 8,
      paddingHorizontal: 24,
      paddingVertical: 8,
    },
  });
  return (
    <View style={styles.container} accessible accessibilityLabel="Welcome screen">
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
    </View>
  );
};

export default WelcomeScreen;
