// Modern Profile Screen - Redesigned for Better UX & Design System Alignment
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  RefreshControl,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { Avatar, Button, Card, Chip, Divider } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { updateProfile } from '../../store/userSlice';
import type { RootState } from '../../store/store';
import { useAppTheme } from '../../theme/useAppTheme';
import { MinimalHeader } from '../../components/layout';


const ProfileScreen = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user);
  const insets = useSafeAreaInsets();
  
  // Dynamic theme for proper dark/light mode support
  const { colors, spacing, typography, isDark, shadows } = useAppTheme();
  
  // Performance optimized input component - defined inside to access theme
  const ProfileInput = React.memo<{
    label: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    icon: string;
    required?: boolean;
    multiline?: boolean;
    keyboardType?: 'default' | 'email-address' | 'phone-pad';
  }>(({ label, value, onChangeText, placeholder, icon, required, multiline = false, keyboardType = 'default' }) => (
    <View style={styles.inputContainer}>
      <View style={styles.inputHeader}>
        <View style={styles.inputLabelContainer}>
          <MaterialCommunityIcons
            name={icon as any}
            size={18}
            color={colors.primary.main}
          />
          <Text style={styles.inputLabel}>
            {label}
            {required && <Text style={styles.requiredStar}> *</Text>}
          </Text>
        </View>
      </View>
      <TextInput
        style={[styles.textInput, multiline && styles.textInputMultiline]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.neutral[400]}
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
        keyboardType={keyboardType}
        returnKeyType={multiline ? 'default' : 'next'}
        blurOnSubmit={!multiline}
        autoCapitalize={keyboardType === 'email-address' ? 'none' : 'words'}
        autoCorrect={keyboardType !== 'email-address'}
        textContentType={keyboardType === 'email-address' ? 'emailAddress' : keyboardType === 'phone-pad' ? 'telephoneNumber' : 'none'}
      />
    </View>
  ));

  // Profile stats component - defined inside to access theme
  const ProfileStats = React.memo<{
    profileCompletion: number;
    lastUpdate: string;
    totalTests: number;
  }>(({ profileCompletion, lastUpdate, totalTests }) => (
    <Card style={styles.statsCard}>
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{profileCompletion}%</Text>
          <Text style={styles.statLabel}>Complete</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${profileCompletion}%` }]} />
          </View>
        </View>
        <View style={styles.statsDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{totalTests}</Text>
          <Text style={styles.statLabel}>Tests</Text>
        </View>
        <View style={styles.statsDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            {lastUpdate ? new Date(lastUpdate).toLocaleDateString() : 'Never'}
          </Text>
          <Text style={styles.statLabel}>Updated</Text>
        </View>
      </View>
    </Card>
  ));
  
  // Dynamic styles using theme values
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.neutral[50],
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      paddingBottom: spacing.xxl,
    },
    header: {
      backgroundColor: colors.neutral.white,
      paddingTop: insets.top,
      marginBottom: spacing.lg,
    },
    headerGradient: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.xl,
    },
    backButton: {
      position: 'absolute',
      top: spacing.md,
      left: spacing.lg,
      zIndex: 10,
      backgroundColor: colors.neutral.white + '90',
      borderRadius: 20,
      padding: spacing.sm,
    },
    headerContent: {
      alignItems: 'center',
      paddingTop: spacing.lg,
    },
    avatarContainer: {
      marginBottom: spacing.lg,
      alignItems: 'center',
    },
    avatar: {
      backgroundColor: colors.primary.main,
    },
    changePhotoButton: {
      marginTop: spacing.sm,
      backgroundColor: colors.neutral.white,
      borderRadius: 20,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
    },
    changePhotoText: {
      ...typography.caption,
      color: colors.primary.main,
      fontWeight: '600',
    },
    userInfo: {
      alignItems: 'center',
    },
    userName: {
      ...typography.h2,
      color: colors.neutral.white,
      marginBottom: spacing.xs,
    },
    userEmail: {
      ...typography.body2,
      color: colors.neutral.white + '90',
    },
    content: {
      paddingHorizontal: spacing.lg,
    },
    section: {
      marginBottom: spacing.xl,
    },
    sectionTitle: {
      ...typography.h3,
      color: colors.neutral[900],
      marginBottom: spacing.md,
    },
    card: {
      backgroundColor: colors.neutral.white,
      borderRadius: 16,
      padding: spacing.lg,
      marginBottom: spacing.md,
      shadowColor: colors.neutral[900],
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    formRow: {
      marginBottom: spacing.md,
    },
    saveButton: {
      backgroundColor: colors.primary.main,
      borderRadius: 12,
      marginHorizontal: spacing.lg,
      marginBottom: spacing.lg,
    },
    saveButtonDisabled: {
      backgroundColor: colors.neutral[400],
    },
    profileStats: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingVertical: spacing.md,
    },
    statItem: {
      alignItems: 'center',
    },
    statNumber: {
      ...typography.h3,
      color: colors.primary.main,
      fontWeight: '700',
    },
    statLabel: {
      ...typography.caption,
      color: colors.neutral[600],
      marginTop: spacing.xs,
    },
    achievementChip: {
      marginRight: spacing.sm,
      marginBottom: spacing.sm,
    },
    moodItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: colors.neutral[200],
    },
    moodIcon: {
      marginRight: spacing.md,
    },
    moodInfo: {
      flex: 1,
    },
    moodDate: {
      ...typography.body2,
      color: colors.neutral[900],
      fontWeight: '600',
    },
    moodNote: {
      ...typography.caption,
      color: colors.neutral[600],
      marginTop: spacing.xs,
    },
    moodScore: {
      ...typography.h4,
      color: colors.primary.main,
      fontWeight: '700',
    },
    gradientBackground: {
      height: 200,
    },
    contentContainer: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.lg,
    },
    profileCard: {
      backgroundColor: colors.neutral.white,
      borderRadius: 16,
      marginBottom: spacing.lg,
      elevation: 4,
      shadowColor: colors.neutral[900],
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
    },
    profileHeader: {
      alignItems: 'center',
      paddingVertical: spacing.xl,
    },
    avatarImage: {
      backgroundColor: colors.primary.main,
    },
    avatarLabel: {
      ...typography.h2,
      color: colors.neutral.white,
    },
    editAvatarButton: {
      marginTop: spacing.md,
      backgroundColor: colors.primary.main + '20',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: 20,
    },
    profileName: {
      ...typography.h2,
      color: colors.neutral[900],
      marginTop: spacing.md,
      textAlign: 'center',
    },
    profileEmail: {
      ...typography.body2,
      color: colors.neutral[600],
      textAlign: 'center',
      marginTop: spacing.xs,
    },
    changesChip: {
      backgroundColor: colors.semantic.warning + '20',
      marginTop: spacing.md,
    },
    changesChipText: {
      color: colors.semantic.warning,
      fontWeight: '600',
    },
    messageCard: {
      backgroundColor: colors.semantic.success + '20',
      borderRadius: 12,
      marginBottom: spacing.lg,
      elevation: 2,
    },
    errorCard: {
      backgroundColor: colors.semantic.error + '20',
    },
    messageContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: spacing.md,
    },
    messageText: {
      ...typography.body2,
      color: colors.semantic.success,
      marginLeft: spacing.sm,
      flex: 1,
    },
    errorText: {
      color: colors.semantic.error,
    },
    formCard: {
      backgroundColor: colors.neutral.white,
      borderRadius: 16,
      marginBottom: spacing.lg,
      elevation: 4,
      shadowColor: colors.neutral[900],
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.lg,
      paddingBottom: spacing.md,
    },
    addressRow: {
      flexDirection: 'row',
      gap: spacing.md,
    },
    addressInputSmall: {
      flex: 1,
    },
    addressInputLarge: {
      flex: 2,
    },
    subscriptionContainer: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.lg,
    },
    subscriptionItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: colors.neutral[200],
    },
    subscriptionInfo: {
      flex: 1,
      marginLeft: spacing.md,
    },
    subscriptionLabel: {
      ...typography.body2,
      color: colors.neutral[900],
      fontWeight: '600',
    },
    subscriptionValue: {
      ...typography.caption,
      color: colors.neutral[600],
      marginTop: spacing.xs,
    },
    manageAccountButton: {
      backgroundColor: colors.primary.main + '20',
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      borderRadius: 12,
      marginTop: spacing.md,
    },
    manageAccountText: {
      ...typography.body2,
      color: colors.primary.main,
      fontWeight: '600',
      textAlign: 'center',
    },
    saveContainer: {
      backgroundColor: colors.neutral.white,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.md,
      borderTopWidth: 1,
      borderTopColor: colors.neutral[200],
    },
    saveButtonContent: {
      height: 56,
    },
    // Input component styles
    inputContainer: {
      marginBottom: spacing.md,
    },
    inputHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.sm,
    },
    inputLabelContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    inputLabel: {
      ...typography.body2,
      color: colors.neutral[900],
      fontWeight: '600',
      marginLeft: spacing.sm,
    },
    requiredStar: {
      color: colors.semantic.error,
    },
    textInput: {
      backgroundColor: colors.neutral[50],
      borderWidth: 1,
      borderColor: colors.neutral[200],
      borderRadius: 12,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
      ...typography.body1,
      color: colors.neutral[900],
    },
    textInputMultiline: {
      height: 100,
      textAlignVertical: 'top',
    },
    // Stats component styles
    statsCard: {
      backgroundColor: colors.neutral.white,
      borderRadius: 16,
      marginBottom: spacing.lg,
      elevation: 4,
      shadowColor: colors.neutral[900],
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
    },
    statsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      paddingVertical: spacing.lg,
    },
    progressBar: {
      height: 4,
      backgroundColor: colors.neutral[200],
      borderRadius: 2,
      marginTop: spacing.xs,
      width: 60,
    },
    progressFill: {
      height: '100%',
      backgroundColor: colors.primary.main,
      borderRadius: 2,
    },
    statsDivider: {
      width: 1,
      height: 40,
      backgroundColor: colors.neutral[200],
    },
  });
  
  // Optimized state management
  const [formData, setFormData] = useState({
    name: user.name || '',
    email: user.email || '',
    phone: user.phone || '',
    address: user.address || '',
    postcode: user.postcode || '',
    houseNumber: user.houseNumber || '',
  });
  
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [profileImage, setProfileImage] = useState<string | null>((user as any).profileImage || null);
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  // Memoized values for performance
  const profileCompletion = useMemo(() => {
    const requiredFields = ['name', 'email', 'phone', 'address'];
    const completedFields = requiredFields.filter(field => formData[field as keyof typeof formData]?.trim());
    return Math.round((completedFields.length / requiredFields.length) * 100);
  }, [formData]);

  const hasChanges = useMemo(() => {
    const formChanges = Object.keys(formData).some(key => 
      formData[key as keyof typeof formData] !== user[key as keyof typeof user]
    );
    const imageChanges = profileImage !== (user as any).profileImage;
    return formChanges || imageChanges;
  }, [formData, user, profileImage]);

  // Optimized update function
  const updateFormData = useCallback((field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (message) setMessage(null); // Clear message on edit
  }, [message]);

  // Refresh function
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    // Simulate API call - replace with actual API
    setTimeout(() => {
      setRefreshing(false);
      setMessage({ type: 'success', text: 'Profile refreshed!' });
    }, 1000);
  }, []);

  // Save function with optimistic updates
  const handleSave = useCallback(async () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      setMessage({ type: 'error', text: 'Name and email are required' });
      return;
    }

    setSaving(true);
    
    try {
      // Optimistic update with profile image
      const updatedData = { ...formData, profileImage };
      dispatch(updateProfile(updatedData));
      
      // Simulate API call - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update profile' });
    } finally {
      setSaving(false);
    }
  }, [formData, dispatch]);

  // Keyboard listeners
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => setKeyboardVisible(true));
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => setKeyboardVisible(false));
    
    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  // Auto-hide message
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  // Image picker function
  const handleImagePicker = useCallback(async () => {
    Alert.alert(
      'Change Profile Picture',
      'Choose an option',
      [
        { text: 'Camera', onPress: () => pickImage('camera') },
        { text: 'Gallery', onPress: () => pickImage('gallery') },
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  }, []);

  const pickImage = useCallback(async (source: 'camera' | 'gallery') => {
    try {
      // Request permissions
      const { status } = source === 'camera' 
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission needed', `Please grant ${source} permission to change your profile picture.`);
        return;
      }

      // Launch image picker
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

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { paddingTop: insets.top }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <LinearGradient
        colors={['#F8FAFC', '#E2E8F0']}
        style={styles.gradientBackground}
      />
      
      <ScrollView
        style={styles.content}
        contentContainerStyle={[
          styles.contentContainer, 
          { 
            paddingBottom: insets.bottom + (keyboardVisible ? 20 : 100)
          }
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Profile Header */}
        <Card style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              {profileImage ? (
                <Image
                  source={{ uri: profileImage }}
                  style={styles.avatarImage}
                />
              ) : (
                <Avatar.Text
                  size={80}
                  label={(formData.name || 'U').charAt(0).toUpperCase()}
                  style={styles.avatar}
                  labelStyle={styles.avatarLabel}
                />
              )}
              <TouchableOpacity style={styles.editAvatarButton} onPress={handleImagePicker}>
                <MaterialCommunityIcons
                  name="camera"
                  size={16}
                  color={colors.neutral.white}
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.profileName}>{formData.name || 'Your Name'}</Text>
            <Text style={styles.profileEmail}>{formData.email || 'your@email.com'}</Text>
            
            {hasChanges && (
              <Chip
                mode="outlined"
                style={styles.changesChip}
                textStyle={styles.changesChipText}
                icon="pencil"
              >
                Unsaved Changes
              </Chip>
            )}
          </View>
        </Card>

        {/* Profile Stats */}
        <ProfileStats
          profileCompletion={profileCompletion}
          lastUpdate={user.lastProfileUpdate || ''}
          totalTests={user.metadata?.totalTests || 0}
        />

        {/* Message */}
        {message && (
          <Card style={[styles.messageCard, message.type === 'error' && styles.errorCard]}>
            <View style={styles.messageContainer}>
              <MaterialCommunityIcons
                name={message.type === 'success' ? 'check-circle' : 'alert-circle'}
                size={20}
                color={message.type === 'success' ? colors.semantic.success : colors.semantic.error}
              />
              <Text style={[styles.messageText, message.type === 'error' && styles.errorText]}>
                {message.text}
              </Text>
            </View>
          </Card>
        )}

        {/* Personal Information */}
        <Card style={styles.formCard}>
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
        </Card>

        {/* Address Information */}
        <Card style={styles.formCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="map-marker"
              size={24}
              color={colors.primary.main}
            />
            <Text style={styles.sectionTitle}>Address Information</Text>
          </View>
          
          <View style={styles.addressRow}>
            <View style={styles.addressInputSmall}>
              <ProfileInput
                label="House Number"
                value={formData.houseNumber}
                onChangeText={(value) => updateFormData('houseNumber', value)}
                placeholder="123"
                icon="home"
              />
            </View>
            <View style={styles.addressInputLarge}>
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
        </Card>

        {/* Account & Subscription Overview */}
        <Card style={styles.formCard}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="account-credit-card"
              size={24}
              color={colors.primary.main}
            />
            <Text style={styles.sectionTitle}>Account Overview</Text>
          </View>
          
          <View style={styles.subscriptionContainer}>
            <View style={styles.subscriptionItem}>
              <MaterialCommunityIcons
                name="crown"
                size={20}
                color={colors.primary.main}
              />
              <View style={styles.subscriptionInfo}>
                <Text style={styles.subscriptionLabel}>Premium Subscription</Text>
                <Text style={styles.subscriptionValue}>Active until March 14, 2025</Text>
              </View>
            </View>
            
            <View style={styles.subscriptionItem}>
              <MaterialCommunityIcons
                name="calendar-month"
                size={20}
                color={colors.primary.main}
              />
              <View style={styles.subscriptionInfo}>
                <Text style={styles.subscriptionLabel}>Member Since</Text>
                <Text style={styles.subscriptionValue}>January 14, 2024</Text>
              </View>
            </View>
            
            <View style={styles.subscriptionItem}>
              <MaterialCommunityIcons
                name="brain"
                size={20}
                color={colors.primary.main}
              />
              <View style={styles.subscriptionInfo}>
                <Text style={styles.subscriptionLabel}>Tests Completed</Text>
                <Text style={styles.subscriptionValue}>47 cognitive assessments</Text>
              </View>
            </View>
          </View>
          
          <TouchableOpacity style={styles.manageAccountButton}>
            <Text style={styles.manageAccountText}>Manage Subscription & Billing</Text>
            <MaterialCommunityIcons
              name="arrow-right"
              size={16}
              color={colors.primary.main}
            />
          </TouchableOpacity>
        </Card>
      </ScrollView>

      {/* Save Button */}
      {hasChanges && (
        <View style={[styles.saveContainer, { paddingBottom: insets.bottom }]}>
          <Button
            mode="contained"
            onPress={handleSave}
            loading={saving}
            disabled={saving}
            style={styles.saveButton}
            contentStyle={styles.saveButtonContent}
            buttonColor={colors.primary.main}
            icon="content-save"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </View>
      )}
    </KeyboardAvoidingView>
  );
};


export { default } from './ModernProfileScreen';
