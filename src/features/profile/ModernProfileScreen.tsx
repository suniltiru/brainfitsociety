import React, { useState, useCallback, useMemo } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  RefreshControl,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { Avatar, Button, Chip } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { useSafeAreaInsets, SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

import { updateProfile } from '../../store/userSlice';
import type { RootState } from '../../store/store';
import { useAppTheme } from '../../theme/useAppTheme';

interface ProfileInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  icon: string;
  required?: boolean;
  multiline?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
}

const ProfileInput: React.FC<ProfileInputProps> = React.memo(({
  label,
  value,
  onChangeText,
  placeholder,
  icon,
  required = false,
  multiline = false,
  keyboardType = 'default'
}) => {
  const { colors, spacing, typography } = useAppTheme();
  const [focused, setFocused] = useState(false);

  return (
    <View style={{ marginBottom: spacing.lg }}>
      <View style={{ 
        flexDirection: 'row', 
        alignItems: 'center', 
        marginBottom: spacing.sm 
      }}>
        <MaterialCommunityIcons
          name={icon as any}
          size={16}
          color={colors.primary.main}
          style={{ marginRight: spacing.sm }}
        />
        <Text style={{
          ...typography.body2,
          color: colors.neutral[700],
          fontWeight: '600',
        }}>
          {label}
          {required && <Text style={{ color: colors.semantic.error }}> *</Text>}
        </Text>
      </View>
      <TextInput
        style={[
          {
            backgroundColor: colors.neutral[50],
            borderWidth: 1,
            borderColor: focused ? colors.primary.main : colors.neutral[200],
            borderRadius: 12,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.md,
            ...typography.body1,
            color: colors.neutral[900],
            fontSize: 16,
          },
          multiline && { height: 100, textAlignVertical: 'top' as const }
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.neutral[400]}
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
        keyboardType={keyboardType}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        autoCapitalize={keyboardType === 'email-address' ? 'none' : 'words'}
        autoCorrect={keyboardType !== 'email-address'}
      />
    </View>
  );
});

const ModernProfileScreen: React.FC = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const user = useSelector((state: RootState) => state.user);
  const insets = useSafeAreaInsets();
  const { colors, spacing, typography, isDark } = useAppTheme();

  // State management
  const [formData, setFormData] = useState({
    name: user.name || '',
    email: user.email || '',
    phone: user.phone || '',
    address: user.address || '',
    postcode: user.postcode || '',
    houseNumber: user.houseNumber || '',
  });

  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [profileImage, setProfileImage] = useState<string | null>((user as any).profileImage || null);

  // Computed values
  const profileCompletion = useMemo(() => {
    const requiredFields = ['name', 'email', 'phone', 'address'];
    const completedFields = requiredFields.filter(field => 
      formData[field as keyof typeof formData]?.trim()
    );
    return Math.round((completedFields.length / requiredFields.length) * 100);
  }, [formData]);

  const hasChanges = useMemo(() => {
    return Object.keys(formData).some(key => 
      formData[key as keyof typeof formData] !== user[key as keyof typeof user]
    ) || profileImage !== (user as any).profileImage;
  }, [formData, user, profileImage]);

  // Handlers
  const updateFormData = useCallback((field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (message) setMessage(null);
  }, [message]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      setMessage({ type: 'success', text: 'Profile refreshed!' });
    }, 1000);
  }, []);

  const handleSave = useCallback(async () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      setMessage({ type: 'error', text: 'Name and email are required' });
      return;
    }

    setLoading(true);
    try {
      const updatedData = { ...formData, profileImage };
      dispatch(updateProfile(updatedData));
      await new Promise(resolve => setTimeout(resolve, 1500));
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update profile' });
    } finally {
      setLoading(false);
    }
  }, [formData, dispatch, profileImage]);

  const handleImagePicker = useCallback(async () => {
    Alert.alert(
      'Change Profile Picture',
      'Choose an option',
      [
        { text: 'Camera', onPress: () => pickImage('camera') },
        { text: 'Gallery', onPress: () => pickImage('gallery') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  }, []);

  const pickImage = useCallback(async (source: 'camera' | 'gallery') => {
    try {
      const { status } = source === 'camera' 
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission needed', `Please grant ${source} permission.`);
        return;
      }

      const result = source === 'camera'
        ? await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
          })
        : await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
          });

      if (!result.canceled && result.assets[0]) {
        setProfileImage(result.assets[0].uri);
        setMessage({ type: 'success', text: 'Profile picture updated!' });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  }, []);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? colors.neutral[900] : colors.neutral[50],
    },
    content: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.sm,
      paddingBottom: spacing.xxl,
    },
    
    // Profile Section
    profileSection: {
      alignItems: 'center',
      marginBottom: spacing.xl,
      backgroundColor: isDark ? colors.neutral[800] : colors.neutral.white,
      borderRadius: 20,
      padding: spacing.xl,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    avatarContainer: {
      position: 'relative',
      marginBottom: spacing.lg,
    },
    avatar: {
      backgroundColor: colors.primary.main,
      elevation: 4,
      shadowColor: colors.primary.main,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
    },
    avatarImage: {
      width: 100,
      height: 100,
      borderRadius: 50,
    },
    editButton: {
      position: 'absolute',
      bottom: -5,
      right: -5,
      backgroundColor: colors.primary.main,
      borderRadius: 20,
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      borderWidth: 3,
      borderColor: isDark ? colors.neutral[800] : colors.neutral.white,
    },
    profileName: {
      ...typography.h2,
      color: isDark ? colors.neutral.white : colors.neutral[900],
      textAlign: 'center',
      marginBottom: spacing.xs,
    },
    profileEmail: {
      ...typography.body1,
      color: isDark ? colors.neutral[300] : colors.neutral[600],
      textAlign: 'center',
    },
    
    // Stats Card
    statsCard: {
      backgroundColor: isDark ? colors.neutral[800] : colors.neutral.white,
      borderRadius: 16,
      padding: spacing.lg,
      marginBottom: spacing.xl,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
    },
    statItem: {
      alignItems: 'center',
      flex: 1,
    },
    statNumber: {
      ...typography.h3,
      color: colors.primary.main,
      fontWeight: '700',
      marginBottom: spacing.xs,
    },
    statLabel: {
      ...typography.caption,
      color: isDark ? colors.neutral[400] : colors.neutral[600],
      textAlign: 'center',
    },
    progressBar: {
      height: 4,
      backgroundColor: isDark ? colors.neutral[700] : colors.neutral[200],
      borderRadius: 2,
      marginTop: spacing.xs,
      width: 60,
    },
    progressFill: {
      height: '100%',
      backgroundColor: colors.primary.main,
      borderRadius: 2,
    },
    divider: {
      width: 1,
      height: 40,
      backgroundColor: isDark ? colors.neutral[700] : colors.neutral[200],
      marginHorizontal: spacing.md,
    },
    
    // Form Sections
    sectionCard: {
      backgroundColor: isDark ? colors.neutral[800] : colors.neutral.white,
      borderRadius: 16,
      padding: spacing.lg,
      marginBottom: spacing.lg,
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.lg,
    },
    sectionTitle: {
      ...typography.h4,
      color: isDark ? colors.neutral.white : colors.neutral[900],
      fontWeight: '600',
      marginLeft: spacing.md,
    },
    
    // Address Row
    addressRow: {
      flexDirection: 'row',
      gap: spacing.md,
    },
    addressSmall: {
      flex: 1,
    },
    addressLarge: {
      flex: 2,
    },
    
    // Account Overview
    overviewItem: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: spacing.md,
      backgroundColor: isDark ? colors.neutral[700] : colors.neutral[50],
      borderRadius: 12,
      marginBottom: spacing.md,
    },
    overviewContent: {
      flex: 1,
      marginLeft: spacing.md,
    },
    overviewLabel: {
      ...typography.body2,
      color: isDark ? colors.neutral[300] : colors.neutral[600],
      marginBottom: spacing.xs / 2,
    },
    overviewValue: {
      ...typography.body1,
      color: isDark ? colors.neutral.white : colors.neutral[900],
      fontWeight: '600',
    },
    
    // Message
    messageContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: spacing.md,
      borderRadius: 12,
      marginBottom: spacing.lg,
      borderLeftWidth: 4,
    },
    successMessage: {
      backgroundColor: colors.semantic.success + '10',
      borderLeftColor: colors.semantic.success,
    },
    errorMessage: {
      backgroundColor: colors.semantic.error + '10',
      borderLeftColor: colors.semantic.error,
    },
    messageText: {
      ...typography.body1,
      flex: 1,
      marginLeft: spacing.md,
    },
    successText: {
      color: colors.semantic.success,
    },
    errorText: {
      color: colors.semantic.error,
    },
    
    // Changes indicator
    changesChip: {
      marginTop: spacing.md,
      backgroundColor: colors.semantic.warning + '15',
      borderColor: colors.semantic.warning,
    },
    
    // Save Button
    saveButton: {
      borderRadius: 12,
      elevation: 0,
      marginTop: spacing.lg,
    },
    saveButtonContent: {
      height: 56,
    },
    
    // Manage Button
    manageButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      padding: spacing.md,
      backgroundColor: colors.primary.main + '10',
      borderRadius: 12,
      marginTop: spacing.lg,
    },
    manageButtonText: {
      ...typography.body1,
      color: colors.primary.main,
      fontWeight: '600',
      marginRight: spacing.sm,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
        {/* Profile Header */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            {profileImage ? (
              <Image source={{ uri: profileImage }} style={styles.avatarImage} />
            ) : (
              <Avatar.Text
                size={100}
                label={(formData.name || 'U').charAt(0).toUpperCase()}
                style={styles.avatar}
              />
            )}
            <TouchableOpacity style={styles.editButton} onPress={handleImagePicker}>
              <MaterialCommunityIcons
                name="camera"
                size={18}
                color={colors.neutral.white}
              />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.profileName}>
            {formData.name || 'Your Name'}
          </Text>
          <Text style={styles.profileEmail}>
            {formData.email || 'your@email.com'}
          </Text>
          
          {hasChanges && (
            <Chip
              mode="outlined"
              style={styles.changesChip}
              icon="pencil"
              textStyle={{ color: colors.semantic.warning, fontWeight: '600' }}
            >
              Unsaved Changes
            </Chip>
          )}
        </View>

        {/* Profile Stats */}
        <View style={styles.statsCard}>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{profileCompletion}%</Text>
              <Text style={styles.statLabel}>Complete</Text>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${profileCompletion}%` }]} />
              </View>
            </View>
            
            <View style={styles.divider} />
            
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{user.metadata?.totalTests || 0}</Text>
              <Text style={styles.statLabel}>Tests</Text>
            </View>
            
            <View style={styles.divider} />
            
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>47</Text>
              <Text style={styles.statLabel}>Days Active</Text>
            </View>
          </View>
        </View>

        {/* Message */}
        {message && (
          <View style={[
            styles.messageContainer,
            message.type === 'success' ? styles.successMessage : styles.errorMessage
          ]}>
            <MaterialCommunityIcons
              name={message.type === 'success' ? 'check-circle' : 'alert-circle'}
              size={20}
              color={message.type === 'success' ? colors.semantic.success : colors.semantic.error}
            />
            <Text style={[
              styles.messageText,
              message.type === 'success' ? styles.successText : styles.errorText
            ]}>
              {message.text}
            </Text>
          </View>
        )}

        {/* Personal Information */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="account"
              size={24}
              color={colors.primary.main}
            />
            <Text style={styles.sectionTitle}>Personal Information</Text>
          </View>
          
          <ProfileInput
            label="Full Name"
            value={formData.name}
            onChangeText={(value) => updateFormData('name', value)}
            placeholder="Enter your full name"
            icon="account"
            required
          />
          
          <ProfileInput
            label="Email Address"
            value={formData.email}
            onChangeText={(value) => updateFormData('email', value)}
            placeholder="Enter your email"
            icon="email"
            keyboardType="email-address"
            required
          />
          
          <ProfileInput
            label="Phone Number"
            value={formData.phone}
            onChangeText={(value) => updateFormData('phone', value)}
            placeholder="Enter your phone number"
            icon="phone"
            keyboardType="phone-pad"
          />
        </View>

        {/* Address Information */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="map-marker"
              size={24}
              color={colors.primary.main}
            />
            <Text style={styles.sectionTitle}>Address Information</Text>
          </View>
          
          <View style={styles.addressRow}>
            <View style={styles.addressSmall}>
              <ProfileInput
                label="House No."
                value={formData.houseNumber}
                onChangeText={(value) => updateFormData('houseNumber', value)}
                placeholder="123"
                icon="home"
              />
            </View>
            <View style={styles.addressLarge}>
              <ProfileInput
                label="Postcode"
                value={formData.postcode}
                onChangeText={(value) => updateFormData('postcode', value)}
                placeholder="SW1A 1AA"
                icon="map"
              />
            </View>
          </View>
          
          <ProfileInput
            label="Address"
            value={formData.address}
            onChangeText={(value) => updateFormData('address', value)}
            placeholder="Enter your address"
            icon="map-marker"
            multiline
          />

          {/* Save Button */}
          {hasChanges && (
            <Button
              mode="contained"
              onPress={handleSave}
              loading={loading}
              disabled={loading}
              style={styles.saveButton}
              contentStyle={styles.saveButtonContent}
              buttonColor={colors.primary.main}
              icon="content-save"
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </Button>
          )}
        </View>

        {/* Account Overview */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="account-heart"
              size={24}
              color={colors.primary.main}
            />
            <Text style={styles.sectionTitle}>Account Overview</Text>
          </View>
          
          <View style={styles.overviewItem}>
            <MaterialCommunityIcons
              name="crown"
              size={20}
              color={colors.primary.main}
            />
            <View style={styles.overviewContent}>
              <Text style={styles.overviewLabel}>Subscription</Text>
              <Text style={styles.overviewValue}>Premium • Active</Text>
            </View>
          </View>
          
          <View style={styles.overviewItem}>
            <MaterialCommunityIcons
              name="calendar-month"
              size={20}
              color={colors.primary.main}
            />
            <View style={styles.overviewContent}>
              <Text style={styles.overviewLabel}>Member Since</Text>
              <Text style={styles.overviewValue}>January 2024</Text>
            </View>
          </View>
          
          <View style={styles.overviewItem}>
            <MaterialCommunityIcons
              name="brain"
              size={20}
              color={colors.primary.main}
            />
            <View style={styles.overviewContent}>
              <Text style={styles.overviewLabel}>Tests Completed</Text>
              <Text style={styles.overviewValue}>47 assessments</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.manageButton}>
            <Text style={styles.manageButtonText}>Manage Subscription</Text>
            <MaterialCommunityIcons
              name="arrow-right"
              size={16}
              color={colors.primary.main}
            />
          </TouchableOpacity>
        </View>
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ModernProfileScreen;