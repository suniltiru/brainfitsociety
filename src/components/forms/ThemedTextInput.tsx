import React from 'react';
import { TextInput as PaperTextInput, TextInputProps } from 'react-native-paper';
import { DesignSystem } from '../../theme/DesignSystem';

export default function ThemedTextInput(props: TextInputProps) {
  // Use unified design system
  return (
    <PaperTextInput
      {...props}
      style={[
        {
          backgroundColor: DesignSystem.colors.neutral.white,
          borderRadius: DesignSystem.borderRadius.md,
          width: '100%',
          maxWidth: 308,
          fontSize: DesignSystem.typography.body1.fontSize,
          marginBottom: 0,
          height: DesignSystem.utils.accessibility.minTouchTarget,
          fontFamily: DesignSystem.typography.body1.fontFamily,
          alignSelf: 'center',
          paddingHorizontal: DesignSystem.spacing.md,
          ...DesignSystem.shadows.sm,
          shadowColor: DesignSystem.colors.primary.main,
        },
        props.style,
      ]}
      outlineColor={DesignSystem.colors.primary.main}
      activeOutlineColor={DesignSystem.colors.primary.main}
      mode={props.mode || 'outlined'}
    />
  );
}
