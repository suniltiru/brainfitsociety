import React, { useEffect, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { Button } from 'react-native-paper';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { API_URL } from '../utils/api';

const MyTestsScreen = () => {
  type Test = { id: string; date: string; summary: string };
  const [tests, setTests] = useState<Test[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pdfLoading, setPdfLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    fetch(`${API_URL}/tests/me`)
      .then(res => res.json())
      .then(data => {
        setTests(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load tests');
        setLoading(false);
      });
  }, []);

  const handleOpen = (id: string) => {
    // TODO: Open test details
  };

  const handleExportPDF = async () => {
    setPdfLoading(true);
    try {
      const html = `
        <h1>My Completed Tests</h1>
        <ul>
          ${tests.map(test => `<li><strong>Date:</strong> ${test.date}<br/><strong>Summary:</strong> ${test.summary}</li>`).join('')}
        </ul>
      `;
      const { uri } = await Print.printToFileAsync({ html });
      setPdfLoading(false);
      return uri;
    } catch (e) {
      setPdfLoading(false);
    }
  };

  const handleSharePDF = async () => {
    const uri = await handleExportPDF();
    if (uri && await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri);
    }
  };

  return (
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 12 }}>My Completed Tests</Text>
      {loading && <Text>Loading...</Text>}
      {error && <Text style={{ color: 'red', marginBottom: 8 }}>{error}</Text>}
  <Button mode="contained" onPress={handleExportPDF} loading={pdfLoading} style={{ marginBottom: 8 }}>Export as PDF</Button>
  <Button mode="contained" onPress={handleSharePDF} loading={pdfLoading} style={{ marginBottom: 16 }}>Share PDF</Button>
      <FlatList
        data={tests}
        keyExtractor={(item: Test) => item.id}
        renderItem={({ item }: { item: Test }) => (
          <View style={{ marginBottom: 12 }}>
            <Text>Date: {item.date}</Text>
            <Text>Summary: {item.summary}</Text>
            <Button mode="outlined" onPress={() => handleOpen(item.id)}>View Details</Button>
          </View>
        )}
      />
    </View>
  );
};

export default MyTestsScreen;
