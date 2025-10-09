import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Text as PaperText, Card } from 'react-native-paper';
import { useAppTheme } from '../../theme';

interface SubscriptionPlan {
  id: string;
  months: number;
  price: number;
  originalPrice?: number;
  isPopular?: boolean;
}

interface SubscriptionOptionsProps {
  plans: SubscriptionPlan[];
  selectedPlan: string;
  onSelectPlan: (planId: string) => void;
}

export default function SubscriptionOptions({
  plans,
  selectedPlan,
  onSelectPlan
}: SubscriptionOptionsProps) {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();

  return (
    <View style={{ width: '100%' }}>
      <PaperText style={{
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.neutral[900],
        textAlign: 'center',
        marginBottom: 16,
      }}>
        Choose Your Plan
      </PaperText>
      
      {plans.map((plan) => (
        <TouchableOpacity key={plan.id} onPress={() => onSelectPlan(plan.id)}>
          <Card
            style={{
              marginBottom: 12,
              backgroundColor: selectedPlan === plan.id ? colors.neutral[100] : colors.neutral.white,
              borderWidth: selectedPlan === plan.id ? 2 : 1,
              borderColor: selectedPlan === plan.id ? colors.primary.main : colors.neutral[300],
            }}
          >
            <Card.Content style={{ padding: 16 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View>
                  <PaperText style={{
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: colors.neutral[900],
                  }}>
                    {plan.months} Month{plan.months > 1 ? 's' : ''}
                  </PaperText>
                  {plan.isPopular && (
                    <PaperText style={{
                      fontSize: 12,
                      color: colors.primary.main,
                      fontWeight: 'bold',
                    }}>
                      Most Popular
                    </PaperText>
                  )}
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <PaperText style={{
                    fontSize: 18,
                    fontWeight: 'bold',
                    color: colors.neutral[900],
                  }}>
                    ${plan.price}
                  </PaperText>
                  {plan.originalPrice && plan.originalPrice > plan.price && (
                    <PaperText style={{
                      fontSize: 14,
                      color: colors.secondary.main,
                      textDecorationLine: 'line-through',
                    }}>
                      ${plan.originalPrice}
                    </PaperText>
                  )}
                  <PaperText style={{
                    fontSize: 12,
                    color: colors.secondary.main,
                  }}>
                    ${(plan.price / plan.months).toFixed(2)}/month
                  </PaperText>
                </View>
              </View>
            </Card.Content>
          </Card>
        </TouchableOpacity>
      ))}
    </View>
  );
}
