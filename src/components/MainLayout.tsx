import React, { useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Portal, Modal } from 'react-native-paper';
import { useThemeMode } from '../app/ThemeContext';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AppHeader from './AppHeader';
import BottomMenu from './BottomMenu';
import SideMenu from './SideMenu';

// Import screens for bottom navigation
import OverviewScreen from '../features/OverviewScreen';
import FavoritesScreen from '../features/FavoritesScreen';
import MyAccountScreen from '../features/MyAccountScreen';

interface MainLayoutProps {
  children?: React.ReactNode;
  showBottomNavigation?: boolean;
  headerTitle?: string;
  showBackButton?: boolean;
  showProfileInfo?: boolean;
}

const MainLayout = ({ 
  children, 
  showBottomNavigation = true,
  headerTitle = 'BrainFit Society',
  showBackButton = false,
  showProfileInfo = true 
}: MainLayoutProps) => {
  const { theme } = useThemeMode();
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const route = useRoute();
  const { height } = Dimensions.get('window');
  
  const [sideMenuVisible, setSideMenuVisible] = useState(false);
  const [bottomNavIndex, setBottomNavIndex] = useState(0);

  const bottomNavRoutes = [
    { key: 'overview', title: 'Overview', focusedIcon: 'view-dashboard', unfocusedIcon: 'view-dashboard-outline' },
    { key: 'favorites', title: 'Favorites', focusedIcon: 'heart', unfocusedIcon: 'heart-outline' },
    { key: 'account', title: 'My Account', focusedIcon: 'account', unfocusedIcon: 'account-outline' },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    modalOverlay: {
      flex: 1,
      flexDirection: 'row',
      backgroundColor: 'transparent',
    },
    sideMenuContainer: {
      width: 300,
      maxWidth: '80%',
      backgroundColor: theme.colors.surface,
      elevation: 16,
      shadowColor: '#000',
      shadowOffset: { width: 2, height: 0 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
    },
    overlayTouchable: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
  });

  const handleBackPress = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const handleMenuPress = () => {
    setSideMenuVisible(true);
  };

  const handleProfilePress = () => {
    navigation.navigate('Profile');
  };

  const handleSideMenuNavigate = (screen: string) => {
    navigation.navigate(screen);
  };

  const renderBottomNavScene = ({ route: bottomRoute }: any) => {
    switch (bottomRoute.key) {
      case 'overview':
        return children || <OverviewScreen />;
      case 'favorites':
        return <FavoritesScreen />;
      case 'account':
        return <MyAccountScreen />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <AppHeader
        title={headerTitle}
        showBackButton={showBackButton}
        showProfileInfo={showProfileInfo}
        onBackPress={handleBackPress}
        onMenuPress={handleMenuPress}
        onProfilePress={handleProfilePress}
      />

      {/* Main Content */}
      <View style={styles.content}>
        {showBottomNavigation ? (
          <BottomMenu
            navigationState={{
              index: bottomNavIndex,
              routes: bottomNavRoutes,
            }}
            onIndexChange={setBottomNavIndex}
            renderScene={renderBottomNavScene}
          />
        ) : (
          children
        )}
      </View>

      {/* Side Menu Modal */}
      <Portal>
        <Modal
          visible={sideMenuVisible}
          onDismiss={() => setSideMenuVisible(false)}
          contentContainerStyle={styles.modalOverlay}
        >
          <View style={styles.sideMenuContainer}>
            <SideMenu
              visible={sideMenuVisible}
              onClose={() => setSideMenuVisible(false)}
              onNavigate={handleSideMenuNavigate}
              currentRoute={route.name}
            />
          </View>
          <View 
            style={styles.overlayTouchable}
            onTouchEnd={() => setSideMenuVisible(false)}
          />
        </Modal>
      </Portal>
    </View>
  );
};

export default MainLayout;
