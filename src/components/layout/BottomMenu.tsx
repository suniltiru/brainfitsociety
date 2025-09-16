import React from 'react';
import { View, StyleSheet } from 'react-native';
import { BottomNavigation } from 'react-native-paper';
import { DesignSystem } from '../../theme/DesignSystem';

interface BottomMenuProps {
  navigationState: {
    index: number;
    routes: Array<{ key: string; title: string; focusedIcon: string; unfocusedIcon?: string }>;
  };
  onIndexChange: (index: number) => void;
  renderScene?: any;
}

const BottomMenu = ({ navigationState, onIndexChange, renderScene }: BottomMenuProps) => {
  const styles = StyleSheet.create({
    container: {
      backgroundColor: DesignSystem.colors.neutral.white,
      borderTopWidth: 1,
      borderTopColor: DesignSystem.colors.neutral[200],
      ...DesignSystem.shadows.lg,
    },
  });

  return (
    <View style={styles.container}>
      <BottomNavigation
        navigationState={navigationState}
        onIndexChange={onIndexChange}
        renderScene={renderScene}
        barStyle={{
          backgroundColor: DesignSystem.colors.neutral.white,
          height: 70,
        }}
        activeColor={DesignSystem.colors.primary.main}
        inactiveColor={DesignSystem.utils.hexToRgba(DesignSystem.colors.neutral[600], 0.5)}
        labeled={true}
        shifting={false}
        sceneAnimationEnabled={false}
      />
    </View>
  );
};

export default BottomMenu;
