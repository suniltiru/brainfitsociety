import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { API_URL } from '../utils/api';
import { useThemeMode } from '../app/ThemeContext';

const InvoicesScreen = () => {
  const { mode } = useThemeMode();
  const themeColors = mode === 'dark'
    ? { bg: '#181a20', text: '#fff', accent: '#1976d2', error: '#e53935', card: '#23262f' }
    : { bg: '#f5f5f5', text: '#222', accent: '#1976d2', error: '#e53935', card: '#fff' };
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: themeColors.bg,
      padding: 24,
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
    card: {
      backgroundColor: themeColors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
    },
    invoiceText: {
      color: themeColors.text,
      fontSize: 16,
      marginBottom: 4,
    },
    button: {
      backgroundColor: themeColors.accent,
      borderRadius: 8,
      marginBottom: 8,
    },
  });
  type Invoice = { id: string; date: string; amount: string };
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pdfLoading, setPdfLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    fetch(`${API_URL}/invoices/me`)
      .then(res => res.json())
      .then(data => {
        setInvoices(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load invoices');
        setLoading(false);
      });
  }, []);

  const handleDownload = (id: string) => {
    // TODO: Download invoice
  };

  const handleExportPDF = async () => {
    setPdfLoading(true);
    try {
      const html = `
        <h1>Invoices</h1>
        <ul>
          ${invoices.map(inv => `<li><strong>Date:</strong> ${inv.date}<br/><strong>Amount:</strong> ${inv.amount}</li>`).join('')}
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
    <View style={styles.container} accessible accessibilityLabel="Invoices screen">
      <Text style={styles.title} accessibilityRole="header">Invoices</Text>
      {loading && <Text style={{ color: themeColors.text }}>Loading...</Text>}
      {error && <Text style={styles.error}>{error}</Text>}
      <Button
        mode="contained"
        onPress={handleExportPDF}
        loading={pdfLoading}
        style={styles.button}
        accessibilityLabel="Export as PDF"
        accessibilityRole="button"
      >
        Export as PDF
      </Button>
      <Button
        mode="contained"
        onPress={handleSharePDF}
        loading={pdfLoading}
        style={styles.button}
        accessibilityLabel="Share PDF"
        accessibilityRole="button"
      >
        Share PDF
      </Button>
      <FlatList
        data={invoices}
        keyExtractor={(item: Invoice) => item.id}
        renderItem={({ item }: { item: Invoice }) => (
          <View style={styles.card}>
            <Text style={styles.invoiceText}>Date: {item.date}</Text>
            <Text style={styles.invoiceText}>Amount: {item.amount}</Text>
            <Button
              mode="outlined"
              onPress={() => handleDownload(item.id)}
              style={styles.button}
              accessibilityLabel={`Download invoice for ${item.date}`}
              accessibilityRole="button"
            >
              Download
            </Button>
          </View>
        )}
  ListEmptyComponent={loading ? null : <Text style={styles.invoiceText}>No invoices found.</Text>}
      />
    </View>
  );
};

export default InvoicesScreen;
