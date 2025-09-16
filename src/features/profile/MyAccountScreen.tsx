// MyAccountScreen - Design Asset Compliant
// Based on designs 59-64 from categorized/profile/
import React, { useState } from 'react';
import { 
  View, 
  ScrollView, 
  StyleSheet, 
  Text, 
  TouchableOpacity,
  SafeAreaView,
  Switch,
  Modal,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { DesignSystem } from '../../theme/DesignSystem';
import type { RootStackParamList } from '../../types';

const MyAccountScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [activeTab, setActiveTab] = useState<'subscriptions' | 'invoices'>('subscriptions');
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showReactivateModal, setShowReactivateModal] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);

  // Mock subscription data matching the designs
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
      period: '14-04-2025 | 14-07-2025',
      amount: '€47.50',
      status: 'Paid',
      downloadUrl: '#'
    },
    {
      id: '2', 
      period: '14-01-2025 | 14-04-2025',
      amount: '€47.50',
      status: 'Paid',
      downloadUrl: '#'
    }
  ];

  const InfoModal = () => (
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
            <Text style={styles.closeText}>×</Text>
          </TouchableOpacity>
          
          <Text style={styles.modalTitle}>INFORMATION</Text>
          <Text style={styles.modalContent}>
            The first (x) months were for free
          </Text>
        </View>
      </View>
    </Modal>
  );

  const CancelModal = () => (
    <Modal
      visible={showCancelModal}
      transparent
      animationType="fade"
      onRequestClose={() => setShowCancelModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modal}>
          <Text style={styles.modalTitle}>SUBSCRIPTION</Text>
          <Text style={styles.modalContent}>
            Are you sure you want to cancel your subscription?{'\n\n'}
            If you cancel the subscription it will stay active until the standard end date of the active subscription (From +1 month).{'\n\n'}
            After that, the account is inactive and the monthly deduction will stop
          </Text>
          
          <View style={styles.modalButtons}>
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => setShowCancelModal(false)}
            >
              <Text style={styles.cancelButtonText}>NO</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.confirmButton}
              onPress={() => {
                setShowCancelModal(false);
                // Handle cancellation
              }}
            >
              <Text style={styles.confirmButtonText}>YES</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  const ReactivateModal = () => (
    <Modal
      visible={showReactivateModal}
      transparent
      animationType="fade"
      onRequestClose={() => setShowReactivateModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modal}>
          <Text style={styles.modalTitle}>SUBSCRIPTION</Text>
          <Text style={styles.modalContent}>
            Are you sure you want to activate your subscription?
          </Text>
          
          <View style={styles.modalButtons}>
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => setShowReactivateModal(false)}
            >
              <Text style={styles.cancelButtonText}>NO</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.confirmButton}
              onPress={() => {
                setShowReactivateModal(false);
                // Handle reactivation
              }}
            >
              <Text style={styles.confirmButtonText}>YES</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[DesignSystem.colors.primary[500], DesignSystem.colors.primary[600]]}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.menuButton}>
            <Text style={styles.menuIcon}>☰</Text>
          </TouchableOpacity>
          
          <View style={styles.headerContent}>
            <Text style={styles.welcomeText}>Welcome Peter-Jan</Text>
          </View>
          
          <TouchableOpacity style={styles.profileButton}>
            <View style={styles.profileIcon}>
              <Text style={styles.profileIconText}>👤</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Page Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.pageTitle}>Subscriptions & Invoices</Text>
        </View>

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

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {activeTab === 'subscriptions' ? (
            <View style={styles.contentCard}>
              {/* Subscription Info with Info Icon */}
              <View style={styles.subscriptionHeader}>
                <TouchableOpacity 
                  style={styles.infoIcon}
                  onPress={() => setShowInfoModal(true)}
                >
                  <Text style={styles.infoIconText}>ℹ</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.subscriptionDetails}>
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
              </View>

              {/* Action Button */}
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => setShowCancelModal(true)}
              >
                <Text style={styles.actionButtonText}>CANCEL SUBSCRIPTION</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.contentCard}>
              {/* Invoice Table */}
              <View style={styles.invoiceTable}>
                <View style={styles.tableHeader}>
                  <Text style={styles.tableHeaderText}>Period From</Text>
                  <Text style={styles.tableHeaderText}>Period Till</Text>
                  <Text style={styles.tableHeaderText}>Amount</Text>
                  <Text style={styles.tableHeaderText}>€ 60</Text>
                  <View style={styles.downloadIconContainer}>
                    <TouchableOpacity style={styles.infoIcon}>
                      <Text style={styles.infoIconText}>ℹ</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {invoiceData.map((invoice) => (
                  <View key={invoice.id} style={styles.tableRow}>
                    <Text style={styles.tableCellPeriod}>{invoice.period}</Text>
                    <Text style={styles.tableCell}>{invoice.amount}</Text>
                    <TouchableOpacity style={styles.downloadButton}>
                      <Text style={styles.downloadIcon}>⬇</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>

              {/* Reactivate Button */}
              <TouchableOpacity 
                style={styles.reactivateButton}
                onPress={() => setShowReactivateModal(true)}
              >
                <Text style={styles.reactivateButtonText}>REACTIVATE SUBSCRIPTION</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.homeButton}>
            <Text style={styles.homeIcon}>🏠</Text>
          </TouchableOpacity>
        </View>

        {/* Modals */}
        <InfoModal />
        <CancelModal />
        <ReactivateModal />
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DesignSystem.colors.primary[500],
  },
  backgroundGradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: DesignSystem.spacing.lg,
    paddingTop: DesignSystem.spacing.md,
    height: 80,
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: 24,
    color: DesignSystem.colors.neutral[50],
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  welcomeText: {
    ...DesignSystem.typography.bodyLarge,
    color: DesignSystem.colors.neutral[50],
    fontWeight: '500',
  },
  profileButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: DesignSystem.colors.neutral[50],
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIconText: {
    fontSize: 16,
  },
  titleContainer: {
    paddingHorizontal: DesignSystem.spacing.lg,
    paddingVertical: DesignSystem.spacing.md,
  },
  pageTitle: {
    ...DesignSystem.typography.h3,
    color: DesignSystem.colors.neutral[50],
    textAlign: 'center',
  },
  tabContainer: {
    flexDirection: "row", 
    justifyContent: "space-around", 
    backgroundColor: DesignSystem.colors.neutral[100]
  },
  tab: {
    flex: 1,
    paddingVertical: DesignSystem.spacing.md,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: DesignSystem.colors.neutral[100],
  },
  inactiveTab: {
    backgroundColor: DesignSystem.colors.neutral[50],
  },
  tabText: {
    ...DesignSystem.typography.body1,
  },
  activeTabText: {
    color: DesignSystem.colors.neutral[800],
  },
  inactiveTabText: {
    color: DesignSystem.colors.neutral[600],
  },
  content: {
    flex: 1,
    paddingTop: DesignSystem.spacing.md,
  },
  contentCard: {
    ...{},
    marginBottom: DesignSystem.spacing.xl,
  },
  subscriptionHeader: {
    alignItems: 'flex-end',
    marginBottom: DesignSystem.spacing.md,
  },
  infoIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: DesignSystem.colors.primary[500],
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoIconText: {
    color: DesignSystem.colors.neutral[50],
    fontWeight: 'bold',
    fontSize: 14,
  },
  subscriptionDetails: {
    marginBottom: DesignSystem.spacing.xl,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: DesignSystem.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: DesignSystem.colors.neutral[100],
  },
  detailLabel: {
    ...DesignSystem.typography.body1,
    fontWeight: '500',
  },
  detailValue: {
    ...DesignSystem.typography.body1,
  },
  actionButton: {
    ...{},
    backgroundColor: DesignSystem.colors.neutral[300],
  },
  actionButtonText: {
    ...DesignSystem.typography.button,
    color: DesignSystem.colors.neutral[700],
  },
  invoiceTable: {
    marginBottom: DesignSystem.spacing.xl,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingVertical: DesignSystem.spacing.sm,
    borderBottomWidth: 2,
    borderBottomColor: DesignSystem.colors.neutral[100],
    alignItems: 'center',
  },
  tableHeaderText: {
    ...DesignSystem.typography.caption,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
  },
  downloadIconContainer: {
    width: 40,
    alignItems: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: DesignSystem.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: DesignSystem.colors.neutral[100],
    alignItems: 'center',
  },
  tableCellPeriod: {
    ...DesignSystem.typography.body3,
    flex: 2,
    textAlign: 'center',
  },
  tableCell: {
    ...DesignSystem.typography.body3,
    flex: 1,
    textAlign: 'center',
  },
  downloadButton: {
    width: 40,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  downloadIcon: {
    fontSize: 16,
    color: DesignSystem.colors.primary[500],
  },
  reactivateButton: {
    ...{},
    backgroundColor: DesignSystem.colors.primary[500],
  },
  reactivateButtonText: {
    ...DesignSystem.typography.button,
    color: DesignSystem.colors.neutral[50],
  },
  bottomNav: {
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: DesignSystem.spacing.lg,
  },
  homeButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: DesignSystem.colors.neutral[50],
    justifyContent: 'center',
    alignItems: 'center',
    ...{},
  },
  homeIcon: {
    fontSize: 24,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: DesignSystem.colors.neutral[50],
    borderRadius: DesignSystem.borderRadius.lg,
    padding: DesignSystem.spacing.xl,
    marginHorizontal: DesignSystem.spacing.xl,
    maxWidth: 350,
  },
  infoModal: {
    backgroundColor: DesignSystem.colors.neutral[50],
    borderRadius: DesignSystem.borderRadius.lg,
    padding: DesignSystem.spacing.xl,
    marginHorizontal: DesignSystem.spacing.xl,
    maxWidth: 300,
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    fontSize: 24,
    color: DesignSystem.colors.neutral[600],
  },
  modalTitle: {
    ...DesignSystem.typography.h6,
    textAlign: 'center',
    marginBottom: DesignSystem.spacing.md,
  },
  modalContent: {
    ...DesignSystem.typography.body1,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: DesignSystem.spacing.xl,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: DesignSystem.spacing.md,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: DesignSystem.spacing.md,
    borderRadius: DesignSystem.borderRadius.md,
    backgroundColor: DesignSystem.colors.neutral[300],
    alignItems: 'center',
  },
  cancelButtonText: {
    ...DesignSystem.typography.button,
    color: DesignSystem.colors.neutral[700],
  },
  confirmButton: {
    flex: 1,
    paddingVertical: DesignSystem.spacing.md,
    borderRadius: DesignSystem.borderRadius.md,
    backgroundColor: DesignSystem.colors.secondary[100],
    alignItems: 'center',
  },
  confirmButtonText: {
    ...DesignSystem.typography.button,
    color: DesignSystem.colors.secondary[700],
  },
});

export default MyAccountScreen;
