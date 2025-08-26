import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

// Define RootStackParamList and DeepLinkHandler params
// Adjust these types to match your navigation setup
type RootStackParamList = {
  Root: undefined;
  DeepLinkHandler: { url: string };
  // ...other screens
};

type QRScannerScreenNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<RootStackParamList, 'Root'>,
  NativeStackNavigationProp<RootStackParamList>
>;

const QRScannerScreen = () => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const navigation = useNavigation<QRScannerScreenNavigationProp>();

  React.useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    setScanned(true);
    // If data is a deep link, navigate accordingly
    if (data.startsWith('brainfitsociety://') || data.startsWith('https://brainfitsociety.com')) {
      navigation.navigate('DeepLinkHandler', { url: data });
    } else {
      alert(`Scanned: ${data}`);
    }
  };

  if (hasPermission === null) {
    return <View style={styles.center}><Text>Requesting camera permission...</Text></View>;
  }
  if (hasPermission === false) {
    return <View style={styles.center}><Text>No access to camera</Text></View>;
  }

  return (
    <View style={{ flex: 1 }}>
      <BarCodeScanner
        onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
        style={{ flex: 1 }}
      />
      {scanned && <Button mode="contained" onPress={() => setScanned(false)} style={{ margin: 16 }}>Scan Again</Button>}
    </View>
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default QRScannerScreen;
