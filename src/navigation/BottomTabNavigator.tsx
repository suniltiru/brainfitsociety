import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, StyleSheet } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

import { useAppTheme } from '../hooks/useTheme';

// Import main screens
import HomeScreen from '../features/home/HomeScreen';
import MyTestsScreen from '../features/profile/MyTestsScreen';
import SettingsScreen from '../features/settings/SettingsScreen';
import EmotionalThermometerScreen from '../features/home/EmotionalThermometerScreen';

// Define tab parameter list
export type BottomTabParamList = {
  HomeTab: undefined;
  TestsTab: undefined;
  ThermometerTab: undefined;
  SettingsTab: undefined;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

const BottomTabNavigator: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { theme, isDark, colors } = useAppTheme();

  const styles = StyleSheet.create({
    tabBarContainer: {
      backgroundColor: theme.colors.surface,
      borderTopWidth: 1,
      borderTopColor: isDark ? colors.neutral[700] : colors.neutral[200],
      paddingBottom: insets.bottom,
      height: 65 + insets.bottom,
      elevation: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
    },
  });

  return (
    <Tab.Navigator
      screenOptions={({ route }: { route: { name: keyof BottomTabParamList } }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBarContainer,
        tabBarActiveTintColor: colors.primary.main,
        tabBarInactiveTintColor: isDark ? colors.neutral[400] : colors.neutral[500],
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginBottom: 4,
        },
        tabBarIconStyle: {
          marginTop: 4,
        },
        tabBarIcon: ({ focused, color }: { focused: boolean; color: string; size: number }) => {
          let iconName: keyof typeof MaterialCommunityIcons.glyphMap;

          switch (route.name) {
            case 'HomeTab':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'TestsTab':
              iconName = focused ? 'clipboard-text' : 'clipboard-text-outline';
              break;
            case 'ThermometerTab':
              iconName = focused ? 'thermometer' : 'thermometer-lines';
              break;
            case 'SettingsTab':
              iconName = focused ? 'cog' : 'cog-outline';
              break;
            default:
              iconName = 'circle';
          }

          return (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: 28,
              height: 28,
            }}>
              <MaterialCommunityIcons 
                name={iconName} 
                size={focused ? 26 : 24} 
                color={color} 
              />
            </View>
          );
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen
        name="TestsTab"
        component={MyTestsScreen}
        options={{
          tabBarLabel: 'My Tests',
        }}
      />
      <Tab.Screen
        name="ThermometerTab"
        component={EmotionalThermometerScreen}
        options={{
          tabBarLabel: 'Wellness',
        }}
      />
      <Tab.Screen
        name="SettingsTab"
        component={SettingsScreen}
        options={{
          tabBarLabel: 'Settings',
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;