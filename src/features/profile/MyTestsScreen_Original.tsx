import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { API_URL } from '../../utils/api';
import { useThemeMode } from '../../app/ThemeContext';
import MainLayout from '../../components/MainLayout';

const MyTestsScreen = () => {
  const { theme } = useThemeMode();
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      padding: 24,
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
    card: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.roundness,
      padding: 16,
      marginBottom: 12,
    },
    testText: {
      color: theme.colors.text,
      fontSize: 16,
      marginBottom: 4,
    },
    buttonStyle: {
      backgroundColor: theme.colors.accent,
      borderRadius: theme.roundness,
      marginBottom: 8,
    },
  });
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
    <MainLayout 
      headerTitle="My Tests"
      showBottomNavigation={false}
      showBackButton={true}
      showProfileInfo={false}
    >
      <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">My Completed Tests</Text>
      {loading && <Text style={{ color: theme.colors.text }}>Loading...</Text>}
      {error && <Text style={styles.error}>{error}</Text>}
      <Button
        mode="contained"
        onPress={handleExportPDF}
        loading={pdfLoading}
        style={styles.buttonStyle}
        accessibilityLabel="Export as PDF"
        accessibilityRole="button"
      >
        Export as PDF
      </Button>
      <Button
        mode="contained"
        onPress={handleSharePDF}
        loading={pdfLoading}
        style={styles.buttonStyle}
        accessibilityLabel="Share PDF"
        accessibilityRole="button"
      >
        Share PDF
      </Button>
      <FlatList
        data={tests}
        keyExtractor={(item: Test) => item.id}
        renderItem={({ item }: { item: Test }) => (
          <View style={styles.card}>
            <Text style={styles.testText}>Date: {item.date}</Text>
            <Text style={styles.testText}>Summary: {item.summary}</Text>
            <Button
              mode="outlined"
              onPress={() => handleOpen(item.id)}
              style={styles.buttonStyle}
              accessibilityLabel={`View details for test on ${item.date}`}
              accessibilityRole="button"
            >
              View Details
            </Button>
          </View>
        )}
        ListEmptyComponent={loading ? null : <Text style={styles.testText}>No tests found.</Text>}
      />
      </View>
    </MainLayout>
  );
};

export default MyTestsScreen;
