import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Text as PaperText, Card } from 'react-native-paper';
import { useThemeMode } from '../../hooks/useTheme';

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
  const { theme } = useThemeMode();

  return (
    <View style={{ width: '100%' }}>
      <PaperText style={{
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text,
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
              backgroundColor: selectedPlan === plan.id ? theme.colors.surface : theme.colors.card,
              borderWidth: selectedPlan === plan.id ? 2 : 1,
              borderColor: selectedPlan === plan.id ? theme.colors.primary : theme.colors.border,
            }}
          >
            <Card.Content style={{ padding: 16 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View>
                  <PaperText style={{
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: theme.colors.text,
                  }}>
                    {plan.months} Month{plan.months > 1 ? 's' : ''}
                  </PaperText>
                  {plan.isPopular && (
                    <PaperText style={{
                      fontSize: 12,
                      color: theme.colors.primary,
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
                    color: theme.colors.text,
                  }}>
                    ${plan.price}
                  </PaperText>
                  {plan.originalPrice && plan.originalPrice > plan.price && (
                    <PaperText style={{
                      fontSize: 14,
                      color: theme.colors.accent,
                      textDecorationLine: 'line-through',
                    }}>
                      ${plan.originalPrice}
                    </PaperText>
                  )}
                  <PaperText style={{
                    fontSize: 12,
                    color: theme.colors.accent,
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
