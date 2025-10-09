import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Alert,
  Dimensions,
  RefreshControl
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

import { useAppTheme } from '../../theme/useAppTheme';
import type { RootStackParamList } from '../../types';

interface Invoice {
  id: string;
  date: string;
  amount: string;
  period: string;
  status: 'paid' | 'pending' | 'overdue';
  downloadUrl?: string;
}

const InvoicesScreen = () => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [exportLoading, setExportLoading] = useState(false);

  // Mock invoices data
  const mockInvoices: Invoice[] = [
    {
      id: '1',
      date: '14-07-2025',
      amount: '€47.50',
      period: '14-04-2025 to 14-07-2025',
      status: 'paid'
    },
    {
      id: '2',
      date: '14-04-2025',
      amount: '€47.50',
      period: '14-01-2025 to 14-04-2025',
      status: 'paid'
    },
    {
      id: '3',
      date: '14-01-2025',
      amount: '€47.50',
      period: '14-10-2024 to 14-01-2025',
      status: 'paid'
    }
  ];

  useEffect(() => {
    loadInvoices();
  }, []);

  const loadInvoices = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setInvoices(mockInvoices);
      setError('');
    } catch (err) {
      setError('Failed to load invoices. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadInvoices();
    setRefreshing(false);
  };

  const handleDownloadInvoice = async (invoice: Invoice) => {
    try {
      const html = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>BrainFit Society - Invoice</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; color: #333; }
            .header { text-align: center; margin-bottom: 40px; }
            .logo { color: #43988E; font-size: 24px; font-weight: bold; }
            .invoice-title { font-size: 28px; margin: 20px 0; }
            .invoice-info { margin: 30px 0; }
            .info-row { margin: 10px 0; }
            .amount { font-size: 24px; color: #43988E; font-weight: bold; }
            .footer { margin-top: 50px; text-align: center; color: #666; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo">🧠 BrainFit Society</div>
            <div class="invoice-title">INVOICE</div>
          </div>
          
          <div class="invoice-info">
            <div class="info-row"><strong>Invoice ID:</strong> #${invoice.id}</div>
            <div class="info-row"><strong>Date:</strong> ${invoice.date}</div>
            <div class="info-row"><strong>Billing Period:</strong> ${invoice.period}</div>
            <div class="info-row"><strong>Status:</strong> ${invoice.status}</div>
            <div class="info-row"><strong>Date Generated:</strong> ${new Date().toLocaleDateString()}</div>
          </div>
          
          <div class="amount">
            <strong>Total Amount: ${invoice.amount}</strong>
          </div>
          
          <div class="footer">
            <p>Thank you for your subscription to BrainFit Society!</p>
            <p>For support, contact us at support@brainfitsociety.com</p>
          </div>
        </body>
        </html>
      `;
      
      const { uri } = await Print.printToFileAsync({ html });
      
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          dialogTitle: `Invoice #${invoice.id}`,
        });
      } else {
        Alert.alert('Success', 'Invoice PDF generated and saved!');
      }
    } catch (error) {
      console.error('Invoice download error:', error);
      Alert.alert('Error', 'Failed to download invoice. Please try again.');
    }
  };

  const handleExportAllPDF = async () => {
    setExportLoading(true);
    try {
      const html = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>BrainFit Society - Invoices</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            h1 { color: #43988E; text-align: center; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
            th { background-color: #f5f5f5; }
            .status-paid { color: #22c55e; font-weight: bold; }
          </style>
        </head>
        <body>
          <h1>BrainFit Society - Invoice History</h1>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Period</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${invoices.map(invoice => `
                <tr>
                  <td>${invoice.date}</td>
                  <td>${invoice.period}</td>
                  <td>${invoice.amount}</td>
                  <td class="status-${invoice.status}">${invoice.status.toUpperCase()}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </body>
        </html>
      `;
      
      const { uri } = await Print.printToFileAsync({ html });
      
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          dialogTitle: 'Share Invoice History',
        });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to export invoices.');
    } finally {
      setExportLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return colors.semantic.success;
      case 'pending':
        return colors.accent.main;
      case 'overdue':
        return colors.semantic.error;
      default:
        return colors.neutral[500];
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return 'check-circle';
      case 'pending':
        return 'clock-outline';
      case 'overdue':
        return 'alert-circle';
      default:
        return 'help-circle';
    }
  };

  const renderInvoiceCard = (invoice: Invoice) => (
    <View key={invoice.id} style={styles.invoiceCard}>
      <View style={styles.invoiceHeader}>
        <View style={styles.invoiceInfo}>
          <Text style={styles.invoiceDate}>{invoice.date}</Text>
          <Text style={styles.invoicePeriod}>{invoice.period}</Text>
        </View>
        
        <View style={styles.invoiceStatus}>
          <Text style={styles.invoiceAmount}>{invoice.amount}</Text>
          <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(invoice.status)}15` }]}>
            <MaterialCommunityIcons 
              name={getStatusIcon(invoice.status) as any}
              size={16} 
              color={getStatusColor(invoice.status)} 
            />
            <Text style={[styles.statusText, { color: getStatusColor(invoice.status) }]}>
              {invoice.status.toUpperCase()}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.invoiceActions}>
        <TouchableOpacity 
          style={styles.downloadButton}
          onPress={() => handleDownloadInvoice(invoice)}
        >
          <MaterialCommunityIcons 
            name="download" 
            size={18} 
            color={colors.primary[500]} 
          />
          <Text style={styles.downloadButtonText}>Download PDF</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LinearGradient
        colors={[colors.primary[500], colors.secondary[400]]}
        style={StyleSheet.absoluteFill}
      />
      
      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary[500]]}
            tintColor={colors.primary[500]}
          />
        }
      >
        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <MaterialCommunityIcons 
              name="receipt" 
              size={24} 
              color={colors.primary[500]} 
            />
            <Text style={styles.summaryTitle}>Invoice History</Text>
          </View>
          
          <View style={styles.summaryStats}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{invoices.length}</Text>
              <Text style={styles.statLabel}>Total Invoices</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                €{invoices.reduce((sum, inv) => sum + parseFloat(inv.amount.replace('€', '')), 0).toFixed(2)}
              </Text>
              <Text style={styles.statLabel}>Total Paid</Text>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.exportButton}
            onPress={handleExportAllPDF}
            disabled={exportLoading}
          >
            <MaterialCommunityIcons 
              name="file-export" 
              size={18} 
              color={colors.neutral.white} 
            />
            <Text style={styles.exportButtonText}>
              {exportLoading ? 'Exporting...' : 'Export All as PDF'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Error State */}
        {error && (
          <View style={styles.errorCard}>
            <MaterialCommunityIcons 
              name="alert-circle" 
              size={24} 
              color={colors.semantic.error} 
            />
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity style={styles.retryButton} onPress={loadInvoices}>
              <Text style={styles.retryButtonText}>Retry</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Loading State */}
        {loading && (
          <View style={styles.loadingCard}>
            <MaterialCommunityIcons 
              name="loading" 
              size={24} 
              color={colors.primary[500]} 
            />
            <Text style={styles.loadingText}>Loading invoices...</Text>
          </View>
        )}

        {/* Invoices List */}
        {!loading && !error && (
          <View style={styles.invoicesContainer}>
            {invoices.length > 0 ? (
              invoices.map(renderInvoiceCard)
            ) : (
              <View style={styles.emptyState}>
                <MaterialCommunityIcons 
                  name="receipt-text-outline" 
                  size={64} 
                  color={colors.neutral[400]} 
                />
                <Text style={styles.emptyTitle}>No Invoices Found</Text>
                <Text style={styles.emptyDescription}>
                  Your invoice history will appear here once you have subscription activity.
                </Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  summaryCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  summaryTitle: {
    ...typography.h3,
    color: colors.neutral[900],
    marginLeft: spacing.sm,
  },
  summaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.lg,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    ...typography.h2,
    color: colors.primary.main,
    fontWeight: '700',
  },
  statLabel: {
    ...typography.caption,
    color: colors.neutral[500],
    marginTop: spacing.xs,
  },
  exportButton: {
    backgroundColor: colors.primary.main,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
  },
  exportButtonText: {
    ...typography.button,
    color: colors.neutral.white,
    marginLeft: spacing.xs,
  },
  invoicesContainer: {
    gap: spacing.md,
  },
  invoiceCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  invoiceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  invoiceInfo: {
    flex: 1,
  },
  invoiceDate: {
    ...typography.h4,
    color: colors.neutral[900],
    marginBottom: spacing.xs,
  },
  invoicePeriod: {
    ...typography.body2,
    color: colors.neutral[500],
  },
  invoiceStatus: {
    alignItems: 'flex-end',
  },
  invoiceAmount: {
    ...typography.h3,
    color: colors.neutral[900],
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  statusText: {
    ...typography.caption,
    fontWeight: '600',
    marginLeft: spacing.xs,
  },
  invoiceActions: {
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
    paddingTop: spacing.md,
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary[50],
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.primary[200],
  },
  downloadButtonText: {
    ...typography.button,
    color: colors.primary[600],
    marginLeft: spacing.xs,
  },
  errorCard: {
    backgroundColor: colors.semantic.errorLight,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  errorText: {
    ...typography.body1,
    color: colors.semantic.error,
    textAlign: 'center',
    marginVertical: spacing.sm,
  },
  retryButton: {
    backgroundColor: colors.semantic.error,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  retryButtonText: {
    ...typography.button,
    color: colors.neutral.white,
  },
  loadingCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  loadingText: {
    ...typography.body1,
    color: colors.neutral[500],
    marginTop: spacing.sm,
  },
  emptyState: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    ...shadows.sm,
  },
  emptyTitle: {
    ...typography.h3,
    color: colors.neutral[900],
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  emptyDescription: {
    ...typography.body1,
    color: colors.neutral[500],
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default InvoicesScreen;