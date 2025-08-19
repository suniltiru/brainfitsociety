import React from 'react';
import { View, Text, Modal } from 'react-native';
import { Button } from 'react-native-paper';

const TestInProgressModal = ({ visible, onResume, onCancel, loading, error }: any) => (
  <Modal visible={visible} transparent animationType="slide">
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#00000088' }}>
      <View style={{ backgroundColor: 'white', padding: 24, borderRadius: 12, alignItems: 'center' }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 12 }}>Resume Test?</Text>
        <Text style={{ marginBottom: 24 }}>You have an unfinished test. Would you like to continue or cancel?</Text>
        {loading && <Text>Loading...</Text>}
        {error && <Text style={{ color: 'red', marginBottom: 8 }}>{error}</Text>}
        <Button mode="contained" onPress={onResume} style={{ marginBottom: 8 }} disabled={loading}>Continue</Button>
        <Button mode="outlined" onPress={onCancel} disabled={loading}>Cancel</Button>
      </View>
    </View>
  </Modal>
);

export default TestInProgressModal;
