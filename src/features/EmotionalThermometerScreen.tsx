import React, { useState, useEffect } from 'react';
import { View, Text, Modal } from 'react-native';
import { Button } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import { API_URL } from '../utils/api';

const EmotionalThermometerScreen = () => {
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
    <View style={{ flex: 1, padding: 24, justifyContent: 'center', alignItems: 'center' }}>
  <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 12 }}>Emotional Thermometer</Text>
  {loading && <Text>Loading...</Text>}
  {error && <Text style={{ color: 'red', marginBottom: 8 }}>{error}</Text>}
  <Text style={{ fontSize: 48, marginBottom: 16 }}>Stage {stage}</Text>
  <Button mode="outlined" onPress={() => setShowInfo(true)} disabled={loading}>Info</Button>
      <Modal visible={showInfo} transparent animationType="fade">
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#00000088' }}>
          <View style={{ backgroundColor: 'white', padding: 24, borderRadius: 12 }}>
            <Text style={{ fontWeight: 'bold', marginBottom: 8 }}>What is the Emotional Thermometer?</Text>
            <Text style={{ marginBottom: 16 }}>A visual tool to help you understand your current emotional stage (1–6).</Text>
            <Button mode="contained" onPress={() => setShowInfo(false)}>Don't show again</Button>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default EmotionalThermometerScreen;
