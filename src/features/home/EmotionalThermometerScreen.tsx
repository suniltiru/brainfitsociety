import React, { useState, useEffect } from 'react';
import { View, Text, Modal, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { API_URL } from '../../utils/api';
import { useThemeMode } from '../../app/ThemeContext';
import GradientBackground from '../../app/GradientBackground';

const EmotionalThermometerScreen = () => {
  const { theme } = useThemeMode();
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 24,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.colors.background,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 12,
      color: theme.colors.text,
    },
    error: {
      color: theme.colors.error,
      marginBottom: 8,
    },
    stage: {
      fontSize: 48,
      marginBottom: 16,
      color: theme.colors.text,
    },
    button: {
      marginBottom: 12,
      backgroundColor: theme.colors.accent,
      borderRadius: theme.roundness,
    },
    modalOverlay: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#000000cc',
    },
    modalCard: {
      backgroundColor: theme.colors.card,
      padding: 24,
      borderRadius: theme.roundness,
      minWidth: 280,
      shadowColor: theme.colors.border,
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 8,
    },
    modalTitle: {
      fontWeight: 'bold',
      marginBottom: 8,
      color: theme.colors.text,
    },
    modalText: {
      marginBottom: 16,
      color: theme.colors.text,
      fontSize: 15,
    },
  });
  const [showInfo, setShowInfo] = useState(true);
  const [stage, setStage] = useState(3);
  // Example: fetch thermometer stage from backend
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    setLoading(true);
    fetch(`${API_URL}/user/thermometer`)
      .then(res => res.json())
      .then(data => {
        setStage(data.stage || 3);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load thermometer');
        setLoading(false);
      });
  }, []);

  return (
    <GradientBackground style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">Emotional Thermometer</Text>
      {loading && <Text style={{ color: theme.colors.text }}>Loading...</Text>}
      {error && <Text style={styles.error}>{error}</Text>}
      <Text style={styles.stage}>Stage {stage}</Text>
      <Button
        mode="outlined"
        onPress={() => setShowInfo(true)}
        disabled={loading}
        style={styles.button}
        accessibilityLabel="Info"
        accessibilityRole="button"
      >
        Info
      </Button>
      <Modal visible={showInfo} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard} accessible accessibilityLabel="Emotional Thermometer Info Modal">
            <Text style={styles.modalTitle} accessibilityRole="header">What is the Emotional Thermometer?</Text>
            <Text style={styles.modalText}>A visual tool to help you understand your current emotional stage (1–6).</Text>
            <Button
              mode="contained"
              onPress={() => setShowInfo(false)}
              style={styles.button}
              accessibilityLabel="Don't show again"
              accessibilityRole="button"
            >
              Don't show again
            </Button>
          </View>
        </View>
      </Modal>
    </GradientBackground>
  );
};

export default EmotionalThermometerScreen;
