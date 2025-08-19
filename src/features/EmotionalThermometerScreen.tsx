import React, { useState, useEffect } from 'react';
import { View, Text, Modal, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import { API_URL } from '../utils/api';
import { useThemeMode } from '../app/ThemeContext';

const EmotionalThermometerScreen = () => {
  const { mode } = useThemeMode();
  const themeColors = mode === 'dark'
    ? { bg: '#181a20', text: '#fff', accent: '#1976d2', error: '#e53935', modalBg: '#23262f', overlay: '#000000cc' }
    : { bg: '#f5f5f5', text: '#222', accent: '#1976d2', error: '#e53935', modalBg: '#fff', overlay: '#00000088' };
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 24,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: themeColors.bg,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 12,
      color: themeColors.text,
    },
    error: {
      color: themeColors.error,
      marginBottom: 8,
    },
    stage: {
      fontSize: 48,
      marginBottom: 16,
      color: themeColors.text,
    },
    button: {
      marginBottom: 12,
      backgroundColor: themeColors.accent,
      borderRadius: 8,
    },
    modalOverlay: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: themeColors.overlay,
    },
    modalCard: {
      backgroundColor: themeColors.modalBg,
      padding: 24,
      borderRadius: 12,
      minWidth: 280,
      shadowColor: '#000',
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 8,
    },
    modalTitle: {
      fontWeight: 'bold',
      marginBottom: 8,
      color: themeColors.text,
      fontSize: 18,
    },
    modalText: {
      marginBottom: 16,
      color: themeColors.text,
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
    <View style={styles.container} accessible accessibilityLabel="Emotional Thermometer screen">
      <Text style={styles.title} accessibilityRole="header">Emotional Thermometer</Text>
      {loading && <Text style={{ color: themeColors.text }}>Loading...</Text>}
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
    </View>
  );
};

export default EmotionalThermometerScreen;
