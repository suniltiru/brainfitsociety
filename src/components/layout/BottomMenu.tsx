import React from 'react';
import { View, StyleSheet } from 'react-native';
import { BottomNavigation } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '../../theme';

interface BottomMenuProps {
  navigationState: {
    index: number;
    routes: Array<{ key: string; title: string; focusedIcon: string; unfocusedIcon?: string }>;
  };
  onIndexChange: (index: number) => void;
  renderScene?: any;
}

const BottomMenu = ({ navigationState, onIndexChange, renderScene }: BottomMenuProps) => {
  const insets = useSafeAreaInsets();
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.neutral.white,
      borderTopWidth: 1,
      borderTopColor: colors.neutral[200],
      paddingBottom: insets.bottom, // Add safe area padding
      ...shadows.lg,
    },
  });

  return (
    <View style={styles.container}>
      <BottomNavigation
        navigationState={navigationState}
        onIndexChange={onIndexChange}
        renderScene={renderScene}
        barStyle={{
          backgroundColor: colors.neutral.white,
          height: 70,
        }}
        activeColor={colors.primary.main}
        inactiveColor={colors.neutral[400]}
        labeled={true}
        shifting={false}
        sceneAnimationEnabled={false}
      />
    </View>
  );
};

export default BottomMenu;
