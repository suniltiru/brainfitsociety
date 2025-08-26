import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Card, Text as PaperText, Button, List, Divider, Switch } from 'react-native-paper';
import { useThemeMode } from '../../app/ThemeContext';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

const MyAccountScreen = () => {
  const { theme } = useThemeMode();
  const navigation = useNavigation<any>();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);

  // Mock user data
  const user = {
    firstName: 'Peter-Jan',
    lastName: 'Doe',
    email: 'peter-jan@example.com',
    phone: '+31 6 12345678',
    subscription: {
      type: '3 Months',
      status: 'Active',
      expiryDate: '2025-11-20',
      amount: '€60'
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollContent: {
      padding: 16,
      paddingBottom: 100,
    },
    headerCard: {
      marginBottom: 16,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness * 2,
      elevation: 2,
      overflow: 'hidden',
    },
    headerGradient: {
      padding: 20,
      alignItems: 'center',
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#FFFFFF',
      fontFamily: theme.fonts.heading,
      marginBottom: 8,
    },
    headerSubtitle: {
      fontSize: 14,
      color: '#FFFFFF',
      fontFamily: theme.fonts.regular,
      opacity: 0.9,
      textAlign: 'center',
    },
    sectionCard: {
      marginBottom: 16,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness * 2,
      elevation: 2,
      overflow: 'hidden',
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: theme.colors.primary,
      fontFamily: theme.fonts.heading,
      padding: 16,
      paddingBottom: 8,
    },
    listItem: {
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    listTitle: {
      fontSize: 16,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
    },
    listDescription: {
      fontSize: 14,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      opacity: 0.7,
    },
    subscriptionStatus: {
      backgroundColor: theme.colors.primary + '20',
      borderRadius: theme.roundness,
      padding: 12,
      margin: 16,
      marginTop: 0,
    },
    statusText: {
      fontSize: 14,
      color: theme.colors.primary,
      fontFamily: theme.fonts.regular,
      fontWeight: 'bold',
      textAlign: 'center',
    },
    actionButton: {
      margin: 16,
      marginTop: 8,
      backgroundColor: theme.colors.primary,
      borderRadius: theme.roundness * 2,
    },
    outlineButton: {
      margin: 16,
      marginTop: 8,
      borderColor: theme.colors.primary,
      borderRadius: theme.roundness * 2,
    },
    dangerButton: {
      margin: 16,
      marginTop: 8,
      backgroundColor: theme.colors.error,
      borderRadius: theme.roundness * 2,
    },
    switchContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    switchLabel: {
      fontSize: 16,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      flex: 1,
    },
    switchDescription: {
      fontSize: 12,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      opacity: 0.7,
      marginTop: 2,
    },
  });

  const accountMenuItems = [
    {
      title: 'Profile Information',
      description: 'Edit your personal details',
      icon: 'account-edit',
      screen: 'Profile'
    },
    {
      title: 'Change Password',
      description: 'Update your account password',
      icon: 'lock-reset',
      screen: 'ChangePassword'
    },
    {
      title: 'My Tests & Progress',
      description: 'View your completed assessments',
      icon: 'chart-line',
      screen: 'MyTests'
    },
    {
      title: 'Emotional Thermometer',
      description: 'Check your emotional state',
      icon: 'thermometer',
      screen: 'EmotionalThermometer'
    }
  ];

  const billingMenuItems = [
    {
      title: 'Subscription Details',
      description: 'Manage your subscription plan',
      icon: 'credit-card',
      screen: 'Subscription'
    },
    {
      title: 'Invoices & Billing',
      description: 'View payment history',
      icon: 'receipt',
      screen: 'Invoices'
    }
  ];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <Card style={styles.headerCard}>
          <LinearGradient
            colors={[theme.colors.primary, theme.colors.accent]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.headerGradient}
          >
            <PaperText style={styles.headerTitle}>My Account</PaperText>
            <PaperText style={styles.headerSubtitle}>
              {user.firstName} {user.lastName}
            </PaperText>
          </LinearGradient>
        </Card>

        {/* Account Settings */}
        <Card style={styles.sectionCard}>
          <PaperText style={styles.sectionTitle}>Account Settings</PaperText>
          {accountMenuItems.map((item, index) => (
            <List.Item
              key={index}
              title={item.title}
              description={item.description}
              left={props => <List.Icon {...props} icon={item.icon} />}
              right={props => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => navigation.navigate(item.screen)}
              style={styles.listItem}
              titleStyle={styles.listTitle}
              descriptionStyle={styles.listDescription}
            />
          ))}
        </Card>

        {/* Subscription Status */}
        <Card style={styles.sectionCard}>
          <PaperText style={styles.sectionTitle}>Subscription</PaperText>
          <View style={styles.subscriptionStatus}>
            <PaperText style={styles.statusText}>
              {user.subscription.type} Plan - {user.subscription.status}
            </PaperText>
            <PaperText style={[styles.statusText, { fontSize: 12, marginTop: 4 }]}>
              Expires: {user.subscription.expiryDate}
            </PaperText>
          </View>
          {billingMenuItems.map((item, index) => (
            <List.Item
              key={index}
              title={item.title}
              description={item.description}
              left={props => <List.Icon {...props} icon={item.icon} />}
              right={props => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => navigation.navigate(item.screen)}
              style={styles.listItem}
              titleStyle={styles.listTitle}
              descriptionStyle={styles.listDescription}
            />
          ))}
        </Card>

        {/* Security & Privacy */}
        <Card style={styles.sectionCard}>
          <PaperText style={styles.sectionTitle}>Security & Privacy</PaperText>
          
          <View style={styles.switchContainer}>
            <View style={{ flex: 1 }}>
              <PaperText style={styles.switchLabel}>Two-Factor Authentication</PaperText>
              <PaperText style={styles.switchDescription}>
                Add an extra layer of security to your account
              </PaperText>
            </View>
            <Switch
              value={twoFAEnabled}
              onValueChange={setTwoFAEnabled}
              color={theme.colors.primary}
            />
          </View>
          
          <Divider />
          
          <List.Item
            title="Terms & Conditions"
            description="Review our terms of service"
            left={props => <List.Icon {...props} icon="file-document" />}
            right={props => <List.Icon {...props} icon="open-in-new" />}
            onPress={() => {
              // TODO: Open terms
              console.log('Open terms');
            }}
            style={styles.listItem}
            titleStyle={styles.listTitle}
            descriptionStyle={styles.listDescription}
          />
          
          <List.Item
            title="Privacy Policy"
            description="How we handle your data"
            left={props => <List.Icon {...props} icon="shield-account" />}
            right={props => <List.Icon {...props} icon="open-in-new" />}
            onPress={() => {
              // TODO: Open privacy policy
              console.log('Open privacy policy');
            }}
            style={styles.listItem}
            titleStyle={styles.listTitle}
            descriptionStyle={styles.listDescription}
          />
        </Card>

        {/* App Settings */}
        <Card style={styles.sectionCard}>
          <PaperText style={styles.sectionTitle}>App Settings</PaperText>
          
          <View style={styles.switchContainer}>
            <View style={{ flex: 1 }}>
              <PaperText style={styles.switchLabel}>Push Notifications</PaperText>
              <PaperText style={styles.switchDescription}>
                Receive reminders and updates
              </PaperText>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              color={theme.colors.primary}
            />
          </View>
          
          <Divider />
          
          <List.Item
            title="App Settings"
            description="General app preferences"
            left={props => <List.Icon {...props} icon="cog" />}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => navigation.navigate('Settings')}
            style={styles.listItem}
            titleStyle={styles.listTitle}
            descriptionStyle={styles.listDescription}
          />
          
          <List.Item
            title="About BrainFit Society"
            description="App version and information"
            left={props => <List.Icon {...props} icon="information" />}
            right={props => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {
              // TODO: Navigate to about screen
              console.log('Open about');
            }}
            style={styles.listItem}
            titleStyle={styles.listTitle}
            descriptionStyle={styles.listDescription}
          />

          <Button
            mode="outlined"
            style={styles.outlineButton}
            onPress={() => {
              // TODO: Contact support
              console.log('Contact support');
            }}
            icon="help-circle"
          >
            Contact Support
          </Button>
        </Card>

        {/* Danger Zone */}
        <Card style={styles.sectionCard}>
          <PaperText style={styles.sectionTitle}>Account Actions</PaperText>
          
          <Button
            mode="contained"
            style={styles.dangerButton}
            onPress={() => {
              // TODO: Implement logout
              navigation.reset({
                index: 0,
                routes: [{ name: 'Login' }],
              });
            }}
            icon="logout"
          >
            Log Out
          </Button>
          
          <Button
            mode="outlined"
            style={[styles.outlineButton, { borderColor: theme.colors.error }]}
            labelStyle={{ color: theme.colors.error }}
            onPress={() => {
              // TODO: Implement account deletion
              console.log('Delete account');
            }}
            icon="account-remove"
          >
            Delete Account
          </Button>
        </Card>

      </ScrollView>
    </View>
  );
};

export default MyAccountScreen;
