import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';

interface ModernAppLogoProps {
  size?: number;
  showText?: boolean;
  variant?: string;
  showGradient?: boolean;
}

const ModernAppLogo: React.FC<ModernAppLogoProps> = ({ 
  size = 32,
  showText = true,
  variant = 'default',
  showGradient = false
}) => {
  const logoColor = variant === 'monochrome' ? '#FFFFFF' : '#43988E';
  const textColor = variant === 'monochrome' ? '#FFFFFF' : '#43988E';
  
  return (
    <View style={styles.container}>
      <View style={[
        styles.logo, 
        { 
          width: size, 
          height: size,
          backgroundColor: logoColor 
        }
      ]}>
        <Text style={[styles.logoText, { fontSize: size * 0.6, color: '#FFFFFF' }]}>
          BF
        </Text>
      </View>
      {showText && (
        <Text style={[styles.appName, { color: textColor }]}>BrainFit</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    backgroundColor: '#43988E',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  appName: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#43988E',
  },
});

export default ModernAppLogo;
