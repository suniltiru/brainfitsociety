// SubscriptionScreen - Design Asset Compliant (design-08, design-09)
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { 
  DesignAssetColors, 
  DesignAssetTypography, 
  DesignAssetLayout,
  DesignAssetComponents 
} from '../../theme/DesignAssetSystem';
import type { RootStackParamList } from '../../types';

interface SubscriptionPlan {
  id: string;
  duration: string;
  price: string;
  originalPrice?: string;
  discount?: string;
  isPopular?: boolean;
  brainIcon: string;
}

const SubscriptionScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  
  const [selectedPlan, setSelectedPlan] = useState<string>('3-months');
  const [discountCode, setDiscountCode] = useState('');

  const subscriptionPlans: SubscriptionPlan[] = [
    {
      id: '1-month',
      duration: '1 MONTH',
      price: '€25',
      brainIcon: '🧠',
    },
    {
      id: '2-months',
      duration: '2 MONTHS',
      price: '€45',
      originalPrice: '€50',
      discount: '-10%',
      brainIcon: '🧠',
    },
    {
      id: '3-months',
      duration: '3 MONTHS',
      price: '€60',
      originalPrice: '€75',
      discount: '-20%',
      isPopular: true,
      brainIcon: '🧠',
    },
  ];

  const handleActivate = () => {
    Alert.alert(
      'Activate Subscription',
      `Activate ${selectedPlan} subscription?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Activate', onPress: () => navigation.navigate('Home') }
      ]
    );
  };

  const handlePay = () => {
    const plan = subscriptionPlans.find(p => p.id === selectedPlan);
    Alert.alert(
      'Payment',
      `Proceed to pay ${plan?.price} for ${plan?.duration}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Pay', onPress: () => navigation.navigate('Home') }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={DesignAssetColors.teal.gradient}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Content Card */}
          <View style={styles.contentCard}>
            {/* Header with Logo */}
            <View style={styles.header}>
              <Text style={styles.welcomeTitle}>Welcome to</Text>
              <View style={styles.logoContainer}>
                <Text style={styles.cloudEmoji}>☁</Text>
                <Text style={styles.brandName}>BRAIN-FIT</Text>
                <Text style={styles.brandScript}>Society</Text>
              </View>
            </View>

            {/* Subscription Selection */}
            <View style={styles.subscriptionContainer}>
              <View style={styles.titleRow}>
                <Text style={styles.subscriptionTitle}>CHOOSE YOUR{'\n'}SUBSCRIPTION</Text>
                <View style={styles.lockIcon}>
                  <Text style={styles.lockEmoji}>🔒</Text>
                </View>
              </View>

              {/* Subscription Plans */}
              <View style={styles.plansContainer}>
                {subscriptionPlans.map((plan) => (
                  <TouchableOpacity
                    key={plan.id}
                    style={[
                      styles.planCard,
                      selectedPlan === plan.id && styles.selectedPlanCard,
                      plan.isPopular && styles.popularPlanCard
                    ]}
                    onPress={() => setSelectedPlan(plan.id)}
                  >
                    {plan.discount && (
                      <View style={styles.discountBadge}>
                        <Text style={styles.discountText}>{plan.discount}</Text>
                      </View>
                    )}
                    
                    <Text style={styles.planDuration}>{plan.duration}</Text>
                    
                    <View style={styles.brainContainer}>
                      <Text style={styles.brainIcon}>{plan.brainIcon}</Text>
                    </View>
                    
                    <View style={styles.priceContainer}>
                      {plan.originalPrice && (
                        <Text style={styles.originalPrice}>{plan.originalPrice}</Text>
                      )}
                      <Text style={styles.planPrice}>{plan.price}</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Discount Code Input */}
              <View style={styles.discountContainer}>
                <TextInput
                  style={styles.discountInput}
                  placeholder="Discount code"
                  placeholderTextColor={DesignAssetColors.text.white}
                  value={discountCode}
                  onChangeText={setDiscountCode}
                />
              </View>

              {/* Activate Button */}
              <TouchableOpacity 
                style={styles.activateButton}
                onPress={handleActivate}
              >
                <Text style={styles.activateButtonText}>ACTIVATE</Text>
              </TouchableOpacity>

              {/* Total and Pay */}
              <View style={styles.paymentContainer}>
                <Text style={styles.totalText}>
                  Total to pay: €60 (3 months)
                </Text>
                
                <TouchableOpacity 
                  style={styles.payButton}
                  onPress={handlePay}
                >
                  <Text style={styles.payButtonText}>Pay</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.termsLink}>
                  <Text style={styles.termsText}>Agree to the terms</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGradient: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: DesignAssetLayout.spacing.lg,
    paddingVertical: DesignAssetLayout.spacing.xl,
  },
  contentCard: {
    backgroundColor: DesignAssetColors.background.white,
    borderRadius: DesignAssetLayout.borderRadius.large,
    padding: DesignAssetLayout.spacing.xl,
    ...DesignAssetLayout.shadows.card,
  },
  header: {
    alignItems: 'center',
    marginBottom: DesignAssetLayout.spacing.xl,
  },
  welcomeTitle: {
    fontSize: 16,
    fontWeight: '400' as const,
    color: DesignAssetColors.teal.primary,
    marginBottom: DesignAssetLayout.spacing.sm,
  },
  logoContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  cloudEmoji: {
    fontSize: 30,
    color: '#FFA500',
    position: 'absolute',
    top: -15,
    right: 10,
  },
  brandName: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: DesignAssetColors.teal.primary,
    letterSpacing: 1,
  },
  brandScript: {
    fontSize: 20,
    fontWeight: '400' as const,
    color: '#FFA500',
    fontStyle: 'italic',
    marginTop: -5,
  },
  subscriptionContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: DesignAssetLayout.spacing.xl,
  },
  subscriptionTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: DesignAssetColors.text.primary,
    lineHeight: 26,
  },
  lockIcon: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lockEmoji: {
    fontSize: 20,
    color: '#FFD700',
  },
  plansContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: DesignAssetLayout.spacing.xl,
    gap: DesignAssetLayout.spacing.sm,
  },
  planCard: {
    flex: 1,
    backgroundColor: DesignAssetColors.background.gray,
    borderRadius: DesignAssetLayout.borderRadius.medium,
    padding: DesignAssetLayout.spacing.md,
    alignItems: 'center',
    position: 'relative',
    minHeight: 140,
    justifyContent: 'space-between',
  },
  selectedPlanCard: {
    backgroundColor: DesignAssetColors.teal.light,
    borderWidth: 2,
    borderColor: DesignAssetColors.teal.primary,
  },
  popularPlanCard: {
    backgroundColor: DesignAssetColors.teal.primary,
  },
  discountBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: DesignAssetColors.buttons.primary.background,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  discountText: {
    color: DesignAssetColors.buttons.primary.text,
    fontSize: 12,
    fontWeight: '600' as const,
  },
  planDuration: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: DesignAssetColors.text.primary,
    textAlign: 'center',
  },
  brainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  brainIcon: {
    fontSize: 40,
  },
  priceContainer: {
    alignItems: 'center',
  },
  originalPrice: {
    fontSize: 12,
    color: DesignAssetColors.text.muted,
    textDecorationLine: 'line-through',
  },
  planPrice: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: DesignAssetColors.text.primary,
  },
  discountContainer: {
    marginBottom: DesignAssetLayout.spacing.lg,
  },
  discountInput: {
    backgroundColor: DesignAssetColors.teal.primary,
    borderRadius: DesignAssetLayout.borderRadius.medium,
    paddingHorizontal: DesignAssetLayout.spacing.lg,
    paddingVertical: DesignAssetLayout.spacing.lg,
    fontSize: 16,
    color: DesignAssetColors.text.white,
    fontWeight: '400' as const,
  },
  activateButton: {
    ...DesignAssetComponents.primaryButton,
    backgroundColor: DesignAssetColors.buttons.primary.background,
    marginBottom: DesignAssetLayout.spacing.lg,
  },
  activateButtonText: {
    ...DesignAssetTypography.styles.buttonText,
    color: DesignAssetColors.buttons.primary.text,
  },
  paymentContainer: {
    alignItems: 'center',
    gap: DesignAssetLayout.spacing.md,
  },
  totalText: {
    fontSize: 16,
    fontWeight: '500' as const,
    color: DesignAssetColors.text.primary,
    textAlign: 'center',
  },
  payButton: {
    ...DesignAssetComponents.primaryButton,
    backgroundColor: DesignAssetColors.buttons.primary.background,
    minWidth: 120,
  },
  payButtonText: {
    ...DesignAssetTypography.styles.buttonText,
    color: DesignAssetColors.buttons.primary.text,
  },
  termsLink: {
    paddingVertical: DesignAssetLayout.spacing.sm,
  },
  termsText: {
    fontSize: 14,
    color: DesignAssetColors.teal.primary,
    textDecorationLine: 'underline',
  },
});

export default SubscriptionScreen;
