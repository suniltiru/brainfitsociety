import React, { useState } from 'react';
import { 
  View, 
  ScrollView, 
  StyleSheet, 
  Text, 
  TouchableOpacity,
  Modal,
  Dimensions,
  Alert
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

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const MyAccountScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const [activeTab, setActiveTab] = useState<'subscriptions' | 'invoices'>('subscriptions');
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);

  // Mock subscription data
  const subscriptionData = {
    type: 'Premium',
    status: 'Active',
    startDate: '14-04-2025',
    endDate: '14-07-2025',
    amount: '€47.50',
    billingPeriod: '3 months',
    nextBilling: '14-07-2025'
  };

  const invoiceData = [
    {
      id: '1',
      period: '14-04-2025 to 14-07-2025',
      amount: '€47.50',
      status: 'Paid',
      downloadUrl: '#'
    },
    {
      id: '2', 
      period: '14-01-2025 to 14-04-2025',
      amount: '€47.50',
      status: 'Paid',
      downloadUrl: '#'
    }
  ];

  const handleCancelSubscription = () => {
    Alert.alert(
      'Cancel Subscription?',
      'Are you sure you want to cancel your subscription? You will retain access until the end of your current billing period.',
      [
        { text: 'Keep Subscription', style: 'cancel' },
        { text: 'Yes, Cancel', style: 'destructive', onPress: () => {
          setShowCancelModal(false);
          // Handle cancellation logic here
        }}
      ]
    );
  };

  const handleDownloadInvoice = async (invoiceId: string) => {
    try {
      const invoice = invoiceData.find(inv => inv.id === invoiceId);
      if (!invoice) {
        Alert.alert('Error', 'Invoice not found.');
        return;
      }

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
        Alert.alert('Success', 'Invoice PDF generated successfully!');
      }
    } catch (error) {
      console.error('Invoice download error:', error);
      Alert.alert('Error', 'Failed to download invoice. Please try again.');
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LinearGradient
        colors={[colors.primary.main, colors.secondary.main]}
        style={StyleSheet.absoluteFill}
      />
      
      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[
            styles.tab,
            activeTab === 'subscriptions' ? styles.activeTab : styles.inactiveTab
          ]}
          onPress={() => setActiveTab('subscriptions')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'subscriptions' ? styles.activeTabText : styles.inactiveTabText
          ]}>
            SUBSCRIPTIONS
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[
            styles.tab,
            activeTab === 'invoices' ? styles.activeTab : styles.inactiveTab
          ]}
          onPress={() => setActiveTab('invoices')}
        >
          <Text style={[
            styles.tabText,
            activeTab === 'invoices' ? styles.activeTabText : styles.inactiveTabText
          ]}>
            INVOICES
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {activeTab === 'subscriptions' ? (
          <View style={styles.contentCard}>
            {/* Current Subscription */}
            <View style={styles.subscriptionHeader}>
              <MaterialCommunityIcons 
                name="crown" 
                size={24} 
                color={colors.accent.main} 
              />
              <Text style={styles.subscriptionTitle}>Current Plan</Text>
            </View>

            <View style={styles.subscriptionDetails}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Plan Type:</Text>
                <Text style={styles.detailValue}>{subscriptionData.type}</Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Status:</Text>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>{subscriptionData.status}</Text>
                </View>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Period From:</Text>
                <Text style={styles.detailValue}>{subscriptionData.startDate}</Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Period Till:</Text>
                <Text style={styles.detailValue}>{subscriptionData.endDate}</Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Amount:</Text>
                <Text style={styles.detailValue}>{subscriptionData.amount}</Text>
              </View>
              
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Next Billing:</Text>
                <Text style={styles.detailValue}>{subscriptionData.nextBilling}</Text>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={styles.manageButton}
                onPress={() => navigation.navigate('Subscription')}
              >
                <MaterialCommunityIcons 
                  name="cog" 
                  size={18} 
                  color={colors.primary.main} 
                />
                <Text style={styles.manageButtonText}>MANAGE SUBSCRIPTION</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={handleCancelSubscription}
              >
                <MaterialCommunityIcons 
                  name="cancel" 
                  size={18} 
                  color={colors.semantic.error} 
                />
                <Text style={styles.cancelButtonText}>CANCEL SUBSCRIPTION</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.contentCard}>
            {/* Invoices List */}
            <View style={styles.invoicesHeader}>
              <MaterialCommunityIcons 
                name="receipt" 
                size={24} 
                color={colors.primary.main} 
              />
              <Text style={styles.invoicesTitle}>Billing History</Text>
              <TouchableOpacity 
                style={styles.viewAllButton}
                onPress={() => navigation.navigate('Invoices')}
              >
                <Text style={styles.viewAllText}>View All</Text>
                <MaterialCommunityIcons 
                  name="arrow-right" 
                  size={16} 
                  color={colors.primary.main} 
                />
              </TouchableOpacity>
            </View>

            {invoiceData.map((invoice) => (
              <View key={invoice.id} style={styles.invoiceItem}>
                <View style={styles.invoiceInfo}>
                  <Text style={styles.invoicePeriod}>{invoice.period}</Text>
                  <Text style={styles.invoiceAmount}>{invoice.amount}</Text>
                </View>
                
                <View style={styles.invoiceActions}>
                  <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>{invoice.status}</Text>
                  </View>
                  
                  <TouchableOpacity 
                    style={styles.downloadButton}
                    onPress={() => handleDownloadInvoice(invoice.id)}
                  >
                    <MaterialCommunityIcons 
                      name="download" 
                      size={18} 
                      color={colors.primary.main} 
                    />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Info Modal */}
      <Modal
        visible={showInfoModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowInfoModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.infoModal}>
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setShowInfoModal(false)}
            >
              <MaterialCommunityIcons 
                name="close" 
                size={24} 
                color={colors.neutral[500]} 
              />
            </TouchableOpacity>
            
            <Text style={styles.modalTitle}>INFORMATION</Text>
            <Text style={styles.modalContent}>
              The first months were included as part of your free trial period.
            </Text>
          </View>
        </View>
      </Modal>

      {/* Floating Settings Button */}
      <TouchableOpacity
        style={styles.settingsButton}
        onPress={() => navigation.navigate('Settings')}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={[colors.primary.main, colors.primary.dark]}
          style={styles.settingsButtonGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <MaterialCommunityIcons 
            name="cog" 
            size={24} 
            color="white" 
          />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral[50],
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.neutral.white,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    borderRadius: borderRadius.lg,
    padding: spacing.xs,
    ...shadows.sm,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: borderRadius.md,
  },
  activeTab: {
    backgroundColor: colors.primary.main,
  },
  inactiveTab: {
    backgroundColor: 'transparent',
  },
  tabText: {
    ...typography.button,
    fontWeight: '600',
  },
  activeTabText: {
    color: colors.neutral.white,
  },
  inactiveTabText: {
    color: colors.neutral[500],
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  contentCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.md,
  },
  subscriptionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  subscriptionTitle: {
    ...typography.h3,
    color: colors.neutral[900],
    marginLeft: spacing.sm,
  },
  subscriptionDetails: {
    marginBottom: spacing.xl,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  detailLabel: {
    ...typography.body1,
    color: colors.neutral[600],
    fontWeight: '500',
  },
  detailValue: {
    ...typography.body1,
    color: colors.neutral[900],
    fontWeight: '600',
  },
  statusBadge: {
    backgroundColor: colors.semantic.successLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  statusText: {
    ...typography.caption,
    color: colors.semantic.success,
    fontWeight: '600',
  },
  actionButtons: {
    gap: spacing.sm,
  },
  manageButton: {
    backgroundColor: colors.primary[50],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.primary[200],
  },
  manageButtonText: {
    ...typography.button,
    color: colors.primary.main,
    marginLeft: spacing.xs,
  },
  cancelButton: {
    backgroundColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.semantic.error,
  },
  cancelButtonText: {
    ...typography.button,
    color: colors.semantic.error,
    marginLeft: spacing.xs,
  },
  invoicesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  invoicesTitle: {
    ...typography.h3,
    color: colors.neutral[900],
    marginLeft: spacing.sm,
    flex: 1,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllText: {
    ...typography.button,
    color: colors.primary.main,
    marginRight: spacing.xs,
  },
  invoiceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  invoiceInfo: {
    flex: 1,
  },
  invoicePeriod: {
    ...typography.body1,
    color: colors.neutral[900],
    marginBottom: spacing.xs,
  },
  invoiceAmount: {
    ...typography.body2,
    color: colors.neutral[600],
  },
  invoiceActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  downloadButton: {
    backgroundColor: colors.primary[50],
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  infoModal: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    width: SCREEN_WIDTH - spacing.xl * 2,
    maxWidth: 400,
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    zIndex: 1,
  },
  modalTitle: {
    ...typography.h3,
    color: colors.neutral[900],
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  modalContent: {
    ...typography.body1,
    color: colors.neutral[600],
    textAlign: 'center',
    lineHeight: 24,
  },
  settingsButton: {
    position: 'absolute',
    bottom: spacing.xl + 16,
    right: spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    zIndex: 1000,
  },
  settingsButtonGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default MyAccountScreen;