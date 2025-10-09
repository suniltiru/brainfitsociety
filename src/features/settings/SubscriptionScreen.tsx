import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Alert, 
  Modal,
  Dimensions
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSelector, useDispatch } from 'react-redux';

import { useAppTheme } from '../../theme/useAppTheme';
import { setSubscriptionStatus } from '../../store/userSlice';
import type { RootState } from '../../store/store';
import type { RootStackParamList } from '../../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const SubscriptionScreen = () => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user);
  
  const [loading, setLoading] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>('');

  // Available subscription plans
  const availablePlans = [
    {
      id: 'basic',
      name: 'Basic Plan',
      price: '€19.99',
      duration: '1 month',
      features: [
        'Limited brain training exercises',
        'Basic progress tracking',
        'Community support'
      ]
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      price: '€47.50',
      duration: '3 months',
      features: [
        'Unlimited brain training exercises',
        'Advanced progress analytics',
        'Personalized workout plans',
        'Priority customer support',
        'Offline mode access'
      ],
      isPopular: true
    },
    {
      id: 'pro',
      name: 'Pro Plan',
      price: '€89.99',
      duration: '6 months',
      features: [
        'All Premium features',
        'Personal AI coach',
        'Custom workout creation',
        '24/7 expert support',
        'Advanced analytics dashboard'
      ]
    }
  ];

  const handleUpgradePlan = () => {
    setShowUpgradeModal(true);
  };

  const handlePlanSelection = async (planId: string) => {
    try {
      setLoading(true);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const selectedPlanData = availablePlans.find(p => p.id === planId);
      
      Alert.alert(
        'Plan Updated!',
        `Successfully switched to ${selectedPlanData?.name}. Your new billing cycle will begin immediately.`,
        [
          {
            text: 'OK',
            onPress: () => {
              setShowUpgradeModal(false);
              // Here you would typically update the subscription data
            }
          }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to update subscription plan. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Mock subscription data
  const subscriptionData = {
    plan: 'Premium',
    status: 'Active',
    startDate: '14-04-2025',
    endDate: '14-07-2025',
    amount: '€47.50',
    billingPeriod: '3 months',
    nextBilling: '14-07-2025',
    features: [
      'Unlimited brain training exercises',
      'Advanced progress analytics',
      'Personalized workout plans',
      'Priority customer support',
      'Offline mode access'
    ]
  };

  const handleCancelSubscription = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      dispatch(setSubscriptionStatus('Inactive'));
      Alert.alert(
        'Subscription Cancelled',
        'Your subscription has been cancelled. You will retain access until the end of your current billing period.',
        [{ text: 'OK', onPress: () => setShowCancelModal(false) }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to cancel subscription. Please try again.');
    } finally {
      setLoading(false);
    }
  };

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
      >
        {/* Current Plan Card */}
        <View style={styles.planCard}>
          <View style={styles.planHeader}>
            <MaterialCommunityIcons 
              name="crown" 
              size={28} 
              color={colors.primary[500]} 
            />
            <View style={styles.planInfo}>
              <Text style={styles.planTitle}>{subscriptionData.plan} Plan</Text>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>{subscriptionData.status}</Text>
              </View>
            </View>
            <Text style={styles.planPrice}>{subscriptionData.amount}</Text>
          </View>

          <View style={styles.planDetails}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Billing Period:</Text>
              <Text style={styles.detailValue}>{subscriptionData.billingPeriod}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Current Period:</Text>
              <Text style={styles.detailValue}>{subscriptionData.startDate} - {subscriptionData.endDate}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Next Billing:</Text>
              <Text style={styles.detailValue}>{subscriptionData.nextBilling}</Text>
            </View>
          </View>
        </View>

        {/* Features Included */}
        <View style={styles.featuresCard}>
          <Text style={styles.featuresTitle}>Features Included</Text>
          {subscriptionData.features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <MaterialCommunityIcons 
                name="check-circle" 
                size={20} 
                color={colors.semantic.success} 
              />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsCard}>
          <TouchableOpacity 
            style={styles.upgradeButton}
            onPress={handleUpgradePlan}
          >
            <MaterialCommunityIcons 
              name="arrow-up-circle" 
              size={20} 
              color={colors.neutral.white} 
            />
            <Text style={styles.upgradeButtonText}>Upgrade Plan</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.manageButton}
            onPress={() => navigation.navigate('MyAccount')}
          >
            <MaterialCommunityIcons 
              name="cog" 
              size={20} 
              color={colors.primary[500]} 
            />
            <Text style={styles.manageButtonText}>Manage Payment Methods</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.cancelButton}
            onPress={() => setShowCancelModal(true)}
          >
            <MaterialCommunityIcons 
              name="cancel" 
              size={20} 
              color={colors.semantic.error} 
            />
            <Text style={styles.cancelButtonText}>Cancel Subscription</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Cancel Confirmation Modal */}
      <Modal
        visible={showCancelModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCancelModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Cancel Subscription?</Text>
            <Text style={styles.modalText}>
              Are you sure you want to cancel your subscription? You'll retain access until {subscriptionData.endDate}.
            </Text>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={styles.modalCancelButton}
                onPress={() => setShowCancelModal(false)}
              >
                <Text style={styles.modalCancelText}>Keep Subscription</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.modalConfirmButton}
                onPress={handleCancelSubscription}
                disabled={loading}
              >
                <Text style={styles.modalConfirmText}>
                  {loading ? 'Cancelling...' : 'Yes, Cancel'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Upgrade Plan Modal */}
      <Modal
        visible={showUpgradeModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowUpgradeModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modal, { maxHeight: '80%' }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Choose Your Plan</Text>
              <TouchableOpacity 
                style={styles.closeModalButton}
                onPress={() => setShowUpgradeModal(false)}
              >
                <MaterialCommunityIcons 
                  name="close" 
                  size={24} 
                  color={colors.neutral[500]} 
                />
              </TouchableOpacity>
            </View>
            
            <ScrollView showsVerticalScrollIndicator={false}>
              {availablePlans.map((plan) => (
                <TouchableOpacity 
                  key={plan.id}
                  style={[
                    styles.planOption,
                    selectedPlan === plan.id && styles.selectedPlanOption
                  ]}
                  onPress={() => setSelectedPlan(plan.id)}
                >
                  <View style={styles.planHeader}>
                    <View style={styles.planTitleContainer}>
                      <Text style={styles.planOptionTitle}>{plan.name}</Text>
                      {plan.isPopular && (
                        <View style={styles.popularBadge}>
                          <Text style={styles.popularText}>POPULAR</Text>
                        </View>
                      )}
                    </View>
                    <Text style={styles.planOptionPrice}>{plan.price}</Text>
                  </View>
                  
                  <Text style={styles.planDuration}>{plan.duration}</Text>
                  
                  <View style={styles.planFeatures}>
                    {plan.features.map((feature, index) => (
                      <View key={index} style={styles.featureRow}>
                        <MaterialCommunityIcons 
                          name="check-circle" 
                          size={16} 
                          color={colors.semantic.success} 
                        />
                        <Text style={styles.featureText}>{feature}</Text>
                      </View>
                    ))}
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
            
            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={styles.confirmPlanButton}
                onPress={() => selectedPlan && handlePlanSelection(selectedPlan)}
                disabled={!selectedPlan || loading}
              >
                <Text style={styles.confirmPlanText}>
                  {loading ? 'Updating...' : 'Update Subscription'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  planCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  planHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  planInfo: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  planTitle: {
    ...typography.h3,
    color: colors.neutral[900],
    marginBottom: spacing.xs,
  },
  statusBadge: {
    backgroundColor: colors.semantic.successLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    alignSelf: 'flex-start',
  },
  statusText: {
    ...typography.caption,
    color: colors.semantic.success,
    fontWeight: '600',
  },
  planPrice: {
    ...typography.h2,
    color: colors.primary.main,
    fontWeight: '700',
  },
  planDetails: {
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
    paddingTop: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  detailLabel: {
    ...typography.body1,
    color: colors.neutral[500],
  },
  detailValue: {
    ...typography.body1,
    color: colors.neutral[900],
    fontWeight: '500',
  },
  featuresCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  featuresTitle: {
    ...typography.h4,
    color: colors.neutral[900],
    marginBottom: spacing.md,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  featureText: {
    ...typography.body1,
    color: colors.neutral[900],
    marginLeft: spacing.sm,
    flex: 1,
  },
  actionsCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.md,
  },
  upgradeButton: {
    backgroundColor: colors.primary.main,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
  },
  upgradeButtonText: {
    ...typography.button,
    color: colors.neutral.white,
    marginLeft: spacing.xs,
  },
  manageButton: {
    backgroundColor: colors.primary[50],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.primary[200],
  },
  manageButtonText: {
    ...typography.button,
    color: colors.primary[600],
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  modal: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    width: SCREEN_WIDTH - spacing.xl * 2,
    maxWidth: 400,
  },
  modalTitle: {
    ...typography.h3,
    color: colors.neutral[900],
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  modalText: {
    ...typography.body1,
    color: colors.neutral[600],
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  modalCancelButton: {
    flex: 1,
    backgroundColor: colors.neutral[100],
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  modalCancelText: {
    ...typography.button,
    color: colors.neutral[900],
  },
  modalConfirmButton: {
    flex: 1,
    backgroundColor: colors.semantic.error,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  modalConfirmText: {
    ...typography.button,
    color: colors.neutral.white,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  closeModalButton: {
    padding: spacing.xs,
  },
  planOption: {
    backgroundColor: colors.neutral[50],
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedPlanOption: {
    borderColor: colors.primary.main,
    backgroundColor: colors.primary[50],
  },
  planTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  planOptionTitle: {
    ...typography.h4,
    color: colors.neutral[900],
    marginRight: spacing.sm,
  },
  popularBadge: {
    backgroundColor: colors.accent.main,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  popularText: {
    ...typography.caption,
    color: colors.neutral.white,
    fontWeight: '700',
  },
  planOptionPrice: {
    ...typography.h3,
    color: colors.primary.main,
    fontWeight: '700',
  },
  planDuration: {
    ...typography.body2,
    color: colors.neutral[600],
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  planFeatures: {
    gap: spacing.xs,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalActions: {
    marginTop: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
  },
  confirmPlanButton: {
    backgroundColor: colors.primary.main,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  confirmPlanText: {
    ...typography.button,
    color: colors.neutral.white,
    fontWeight: '600',
  },
});

export default SubscriptionScreen;
