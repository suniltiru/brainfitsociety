import React from 'react';
import { View, StyleSheet } from 'react-native';
import { BottomNavigation } from 'react-native-paper';
import { useThemeMode } from '../app/ThemeContext';

interface BottomMenuProps {
  navigationState: {
    index: number;
    routes: Array<{ key: string; title: string; focusedIcon: string; unfocusedIcon?: string }>;
  };
  onIndexChange: (index: number) => void;
  renderScene?: any;
}

const BottomMenu = ({ navigationState, onIndexChange, renderScene }: BottomMenuProps) => {
  const { theme } = useThemeMode();

  const styles = StyleSheet.create({
    container: {
      backgroundColor: theme.colors.surface,
      borderTopWidth: 1,
      borderTopColor: theme.colors.border,
      elevation: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
  });

  return (
    <View style={styles.container}>
      <BottomNavigation
        navigationState={navigationState}
        onIndexChange={onIndexChange}
        renderScene={renderScene}
        barStyle={{
          backgroundColor: theme.colors.surface,
          height: 70,
        }}
        activeColor={theme.colors.primary}
        inactiveColor={theme.colors.text + '80'}
        labeled={true}
        shifting={false}
        sceneAnimationEnabled={false}
      />
    </View>
  );
};

export default BottomMenu;
