import React, { useState } from 'react';
import { 
  View, 
  StyleSheet, 
  Animated,
  TouchableOpacity,
  Dimensions,
  Text as RNText
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { FAB, Portal } from 'react-native-paper';

import { useAppTheme } from '../../theme/useAppTheme';

interface FloatingAction {
  icon: string;
  label?: string;
  onPress: () => void;
  color?: string;
  backgroundColor?: string;
}

interface FloatingActionsProps {
  primaryAction: FloatingAction;
  secondaryActions?: FloatingAction[];
  position?: 'bottom-right' | 'bottom-left' | 'bottom-center';
  isDark?: boolean;
  style?: any;
}

const FloatingActions: React.FC<FloatingActionsProps> = ({
  primaryAction,
  secondaryActions = [],
  position = 'bottom-right',
  isDark = false,
  style,
}) => {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [expanded, setExpanded] = useState(false);

  const getPositionStyle = (): any => {
    // Minimal space above bottom navigation (efficient spacing)
    const bottom = insets.bottom + 20;
    
    switch (position) {
      case 'bottom-left':
        return { bottom, left: 20 };
      case 'bottom-center':
        return { bottom, alignSelf: 'center' as const };
      case 'bottom-right':
      default:
        return { bottom, right: 20 };
    }
  };

  const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
    container: {
      position: 'absolute',
      ...getPositionStyle(),
      alignItems: position === 'bottom-left' ? 'flex-start' : 'flex-end',
      zIndex: 1000,
    },
    fabContainer: {
      position: 'relative',
    },
    secondaryActionsContainer: {
      marginBottom: spacing.sm,
    },
    secondaryAction: {
      flexDirection: position === 'bottom-left' ? 'row' : 'row-reverse',
      alignItems: 'center',
      marginBottom: spacing.xs,
    },
    secondaryButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.neutral[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
    labelContainer: {
      backgroundColor: isDark ? colors.neutral[800] : colors.neutral.white,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: 16,
      marginHorizontal: spacing.xs,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    labelText: {
      fontSize: 12,
      fontWeight: '500',
      color: isDark ? colors.neutral.white : colors.neutral[700],
    },
    overlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.3)',
    },
  });

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);

  return (
    <Portal>
      {expanded && (
        <TouchableOpacity 
          style={styles.overlay} 
          onPress={() => setExpanded(false)}
          activeOpacity={1}
        />
      )}
      
      <View style={[styles.container, style]}>
        {/* Secondary Actions */}
        {expanded && secondaryActions.length > 0 && (
          <Animated.View style={styles.secondaryActionsContainer}>
            {secondaryActions.map((action, index) => (
              <View key={index} style={styles.secondaryAction}>
                {action.label && position === 'bottom-right' && (
                  <View style={styles.labelContainer}>
                    <RNText style={styles.labelText}>{action.label}</RNText>
                  </View>
                )}
                
                <TouchableOpacity
                  style={[
                    styles.secondaryButton,
                    action.backgroundColor && { backgroundColor: action.backgroundColor }
                  ]}
                  onPress={() => {
                    action.onPress();
                    setExpanded(false);
                  }}
                >
                  <MaterialCommunityIcons
                    name={action.icon as any}
                    size={20}
                    color={action.color || (isDark ? colors.neutral.white : colors.neutral[700])}
                  />
                </TouchableOpacity>
                
                {action.label && position === 'bottom-left' && (
                  <View style={styles.labelContainer}>
                    <RNText style={styles.labelText}>{action.label}</RNText>
                  </View>
                )}
              </View>
            ))}
          </Animated.View>
        )}

        {/* Primary FAB */}
        <View style={styles.fabContainer}>
          <FAB
            icon={secondaryActions.length > 0 ? (expanded ? 'close' : 'plus') : primaryAction.icon}
            onPress={() => {
              if (secondaryActions.length > 0) {
                setExpanded(!expanded);
              } else {
                primaryAction.onPress();
              }
            }}
            style={{
              backgroundColor: primaryAction.backgroundColor || colors.primary.main,
            }}
            color={primaryAction.color || colors.neutral.white}
            size="medium"
          />
        </View>
      </View>
    </Portal>
  );
};

export default FloatingActions;