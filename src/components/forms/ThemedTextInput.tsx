import React from 'react';
import { TextInput as PaperTextInput, TextInputProps } from 'react-native-paper';
import { useAppTheme } from '../../theme';

export default function ThemedTextInput(props: TextInputProps) {
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
  
  // Use unified design system
  return (
    <PaperTextInput
      {...props}
      style={[
        {
          backgroundColor: colors.neutral.white,
          borderRadius: borderRadius.md,
          width: '100%',
          maxWidth: 308,
          fontSize: typography.body1.fontSize,
          marginBottom: 0,
          height: 48, // Standard touch target height
          fontFamily: typography.body1.fontFamily,
          alignSelf: 'center',
          paddingHorizontal: spacing.md,
          ...shadows.sm,
          shadowColor: colors.primary.main,
        },
        props.style,
      ]}
      outlineColor={colors.primary.main}
      activeOutlineColor={colors.primary.main}
      mode={props.mode || 'outlined'}
    />
  );
}
