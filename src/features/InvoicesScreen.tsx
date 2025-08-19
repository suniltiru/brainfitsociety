import React, { useEffect, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { Button } from 'react-native-paper';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { API_URL } from '../utils/api';

const InvoicesScreen = () => {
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
    <View style={{ flex: 1, padding: 24 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 12 }}>Invoices</Text>
      {loading && <Text>Loading...</Text>}
      {error && <Text style={{ color: 'red', marginBottom: 8 }}>{error}</Text>}
  <Button mode="contained" onPress={handleExportPDF} loading={pdfLoading} style={{ marginBottom: 8 }}>Export as PDF</Button>
  <Button mode="contained" onPress={handleSharePDF} loading={pdfLoading} style={{ marginBottom: 16 }}>Share PDF</Button>
      <FlatList
        data={invoices}
        keyExtractor={(item: Invoice) => item.id}
        renderItem={({ item }: { item: Invoice }) => (
          <View style={{ marginBottom: 12 }}>
            <Text>Date: {item.date}</Text>
            <Text>Amount: {item.amount}</Text>
            <Button mode="outlined" onPress={() => handleDownload(item.id)}>Download</Button>
          </View>
        )}
      />
    </View>
  );
};

export default InvoicesScreen;
