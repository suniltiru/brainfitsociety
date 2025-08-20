import React from 'react';
import { TextInput as PaperTextInput, TextInputProps } from 'react-native-paper';
import { useThemeMode } from '../app/ThemeContext';

export default function ThemedTextInput(props: TextInputProps) {
  const { theme } = useThemeMode();
  return (
    <PaperTextInput
      {...props}
      style={[
        {
          // backgroundColor: theme.colors.surface, // Remove to prevent gray
          borderRadius: 18,
          width: '100%',
          maxWidth: 308,
          fontSize: 16,
          marginBottom: 0,
          height: 48,
          fontFamily: theme.fonts.regular,
          alignSelf: 'center',
          paddingHorizontal: 16,
          shadowColor: theme.colors.primary,
          shadowOpacity: 0.08,
          shadowRadius: 6,
          shadowOffset: { width: 0, height: 2 },
          // borderWidth: 1.5,
          // borderColor: theme.colors.border,
        },
        props.style,
      ]}
  outlineColor={theme.colors.primary}
  activeOutlineColor={theme.colors.primary}
      mode={props.mode || 'outlined'}
    />
  );
}
