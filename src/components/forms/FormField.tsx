import React from 'react';
import { View } from 'react-native';
import { Text as PaperText, IconButton } from 'react-native-paper';
import { Controller, Control, FieldErrors } from 'react-hook-form';
import ThemedTextInput from './ThemedTextInput';
import { useThemeMode } from '../../hooks/useTheme';

interface FormFieldProps {
  control: Control<any>;
  name: string;
  label: string;
  error?: string;
  showInfoIcon?: boolean;
  onInfoPress?: () => void;
  containerStyle?: object;
  inputProps?: any;
}

export default function FormField({
  control,
  name,
  label,
  error,
  showInfoIcon,
  onInfoPress,
  containerStyle,
  inputProps = {}
}: FormFieldProps) {
  const { theme } = useThemeMode();

  return (
    <View style={[{ width: '100%', maxWidth: 308, marginBottom: 12 }, containerStyle]}>
      <View style={{ 
        flexDirection: 'row', 
        alignItems: 'center', 
        justifyContent: showInfoIcon ? 'space-between' : 'flex-start' 
      }}>
        <PaperText style={{
          fontSize: 15,
          color: theme.colors.text,
          fontWeight: 'bold',
          marginBottom: 2,
        }}>
          {label}
        </PaperText>
        {showInfoIcon && (
          <IconButton
            icon="information-outline"
            size={18}
            onPress={onInfoPress}
            accessibilityLabel={`${label} info`}
            style={{ marginBottom: 0 }}
          />
        )}
      </View>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value } }) => (
          <ThemedTextInput
            value={value}
            onChangeText={onChange}
            error={!!error}
            {...inputProps}
          />
        )}
      />
      {error && (
        <PaperText style={{
          color: theme.colors.error,
          textAlign: 'center',
          marginTop: 8,
          fontSize: 15,
        }}>
          {error}
        </PaperText>
      )}
    </View>
  );
}
