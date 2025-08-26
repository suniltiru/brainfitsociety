import React from 'react';
import { TextInput as PaperTextInput, TextInputProps } from 'react-native-paper';
import { DesignAssetColors, DesignAssetTypography, DesignAssetLayout } from '../theme/DesignAssetSystem';

export default function ThemedTextInput(props: TextInputProps) {
  // Remove theme usage, use design asset system
  return (
    <PaperTextInput
      {...props}
      style={[
        {
          backgroundColor: DesignAssetColors.background.white,
          borderRadius: DesignAssetLayout.borderRadius.medium,
          width: '100%',
          maxWidth: 308,
          fontSize: DesignAssetTypography.styles.bodyLarge.fontSize,
          marginBottom: 0,
          height: DesignAssetLayout.components.button.height,
          fontFamily: DesignAssetTypography.fonts.primary,
          alignSelf: 'center',
          paddingHorizontal: DesignAssetLayout.spacing.md,
          shadowColor: DesignAssetColors.teal.primary,
          shadowOpacity: 0.08,
          shadowRadius: 6,
          shadowOffset: { width: 0, height: 2 },
        },
        props.style,
      ]}
      outlineColor={DesignAssetColors.teal.primary}
      activeOutlineColor={DesignAssetColors.teal.primary}
      mode={props.mode || 'outlined'}
    />
  );
}
