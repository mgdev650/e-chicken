import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Modal, FlatList, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' }
];

export default function SettingsScreen() {
  const router = useRouter();
  const { theme, toggleTheme, isDark } = useTheme();
  const { colors } = theme;
  const [notifications, setNotifications] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [showLanguagePicker, setShowLanguagePicker] = useState(false);

  const currentLanguage = LANGUAGES.find(lang => lang.code === selectedLanguage);

  const handleLanguageSelect = (langCode: string) => {
    setSelectedLanguage(langCode);
    setShowLanguagePicker(false);
    Alert.alert('Language Changed', `Language has been changed to ${LANGUAGES.find(l => l.code === langCode)?.name}`);
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Log Out', 
          style: 'destructive',
          onPress: () => {
            router.push('../(Auth)/onboarding');
          }
        }
      ]
    );
  };

  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    profileCard: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 24,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.3 : 0.05,
      shadowRadius: 6,
      elevation: isDark ? 4 : 2,
    },
    avatarPlaceholder: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    avatarText: {
      color: '#FFFFFF',
      fontSize: 20,
      fontWeight: '700',
    },
    profileInfo: {
      flex: 1,
      marginLeft: 14,
    },
    profileName: {
      fontSize: 17,
      fontWeight: '600',
      color: colors.textDark,
    },
    profileEmail: {
      fontSize: 14,
      color: colors.textGray,
      marginTop: 2,
    },
    groupContainer: {
      backgroundColor: colors.card,
      borderRadius: 16,
      marginBottom: 24,
      overflow: 'hidden',
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.3 : 0.05,
      shadowRadius: 6,
      elevation: isDark ? 4 : 2,
    },
    rowItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 14,
      paddingHorizontal: 16,
    },
    rowLeft: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    icon: {
      marginRight: 14,
    },
    rowLabel: {
      fontSize: 16,
      color: colors.textDark,
    },
    rowValue: {
      fontSize: 14,
      color: colors.textGray,
      marginRight: 8,
    },
    rowRight: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    separator: {
      height: 1,
      backgroundColor: colors.border,
      marginLeft: 52,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: colors.overlay,
      justifyContent: 'flex-end',
    },
    modalContent: {
      backgroundColor: colors.card,
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      padding: 20,
      paddingBottom: 40,
      maxHeight: '70%',
    },
    modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.textDark,
    },
    languageItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 16,
      paddingHorizontal: 20,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    languageItemActive: {
      backgroundColor: isDark ? 'rgba(227, 110, 43, 0.15)' : '#FFF3E0',
    },
    languageLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    languageFlag: {
      fontSize: 24,
    },
    languageName: {
      fontSize: 16,
      color: colors.textDark,
      fontWeight: '500',
    },
    languageNameActive: {
      color: colors.primary,
      fontWeight: '700',
    },
  });

  // Reusable Setting Item
  const SettingItem = ({ icon, color, label, onPress, rightElement }: { 
    icon: any; 
    color: string; 
    label: string; 
    onPress?: () => void;
    rightElement?: React.ReactNode;
  }) => (
    <TouchableOpacity style={dynamicStyles.rowItem} activeOpacity={0.7} onPress={onPress}>
      <View style={dynamicStyles.rowLeft}>
        <Ionicons name={icon} size={22} color={color} style={dynamicStyles.icon} />
        <Text style={dynamicStyles.rowLabel}>{label}</Text>
      </View>
      <View style={dynamicStyles.rowRight}>
        {rightElement}
        <Ionicons name="chevron-forward" size={16} color={colors.textGray} />
      </View>
    </TouchableOpacity>
  );

  const Separator = () => <View style={dynamicStyles.separator} />;

  return (
    <ScrollView style={dynamicStyles.container} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
      
      {/* Profile Card */}
      <TouchableOpacity 
        style={dynamicStyles.profileCard} 
        activeOpacity={0.7}
        onPress={() => router.push('../pages/accountDetails')}
      >
        <View style={dynamicStyles.avatarPlaceholder}>
          <Text style={dynamicStyles.avatarText}>EC</Text>
        </View>
        <View style={dynamicStyles.profileInfo}>
          <Text style={dynamicStyles.profileName}>E-Chicken & Chills</Text>
          <Text style={dynamicStyles.profileEmail}>support@echicken.cm</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.textGray} />
      </TouchableOpacity>

      {/* Group 1: Account */}
      <View style={dynamicStyles.groupContainer}>
        <SettingItem 
          icon="person-outline" 
          color={colors.primary} 
          label="Account Details" 
          onPress={() => router.push('../pages/accountDetails')}
        />
        <Separator />
        <SettingItem 
          icon="card-outline" 
          color={colors.primary} 
          label="Payment Methods" 
          onPress={() => router.push('../pages/paymentMethods')}
        />
        <Separator />
        <SettingItem 
          icon="location-outline" 
          color={colors.primary} 
          label="Saved Addresses" 
          onPress={() => router.push('/pages/savedAddresses')}
        />
      </View>

      {/* Group 2: Preferences */}
      <View style={dynamicStyles.groupContainer}>
        <View style={dynamicStyles.rowItem}>
          <View style={dynamicStyles.rowLeft}>
            <Ionicons name="notifications-outline" size={22} color={colors.primary} style={dynamicStyles.icon} />
            <Text style={dynamicStyles.rowLabel}>Notifications</Text>
          </View>
          <Switch 
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: colors.border, true: colors.primary }} 
            thumbColor={'#FFFFFF'} 
            ios_backgroundColor={colors.border}
          />
        </View>
        <Separator />
        {/* Language */}
        <SettingItem 
          icon="language-outline" 
          color={colors.primary} 
          label="Language" 
          onPress={() => setShowLanguagePicker(true)}
          rightElement={
            <Text style={dynamicStyles.rowValue}>
              {currentLanguage?.flag} {currentLanguage?.name}
            </Text>
          }
        />
        <Separator />
        <View style={dynamicStyles.rowItem}>
          <View style={dynamicStyles.rowLeft}>
            <Ionicons name="moon-outline" size={22} color={colors.primary} style={dynamicStyles.icon} />
            <Text style={dynamicStyles.rowLabel}>Dark Mode</Text>
          </View>
          <Switch 
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: colors.border, true: colors.primary }} 
            thumbColor={'#FFFFFF'} 
            ios_backgroundColor={colors.border}
          />
        </View>
      </View>

      {/* Group 3: Support */}
      <View style={dynamicStyles.groupContainer}>
        <SettingItem 
          icon="help-circle-outline" 
          color={colors.primary} 
          label="Help & Support" 
          onPress={() => router.push('../pages/helpSupport')}
        />
        <Separator />
        <SettingItem 
          icon="document-text-outline" 
          color={colors.primary} 
          label="Terms & Policies" 
          onPress={() => router.push('../pages/termsPolicies')}
        />
        <Separator />
        <TouchableOpacity style={dynamicStyles.rowItem} activeOpacity={0.7} onPress={handleLogout}>
          <View style={dynamicStyles.rowLeft}>
            <Ionicons name="log-out-outline" size={22} color={colors.delete} style={dynamicStyles.icon} />
            <Text style={[dynamicStyles.rowLabel, { color: colors.delete }]}>Log Out</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Language Picker Modal */}
      <Modal visible={showLanguagePicker} animationType="slide" transparent onRequestClose={() => setShowLanguagePicker(false)}>
        <View style={dynamicStyles.modalOverlay}>
          <View style={dynamicStyles.modalContent}>
            <View style={dynamicStyles.modalHeader}>
              <Text style={dynamicStyles.modalTitle}>Select Language</Text>
              <TouchableOpacity onPress={() => setShowLanguagePicker(false)}>
                <Ionicons name="close" size={24} color={colors.textDark} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={LANGUAGES}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    dynamicStyles.languageItem,
                    selectedLanguage === item.code && dynamicStyles.languageItemActive,
                  ]}
                  onPress={() => handleLanguageSelect(item.code)}
                >
                  <View style={dynamicStyles.languageLeft}>
                    <Text style={dynamicStyles.languageFlag}>{item.flag}</Text>
                    <Text style={[
                      dynamicStyles.languageName,
                      selectedLanguage === item.code && dynamicStyles.languageNameActive,
                    ]}>
                      {item.name}
                    </Text>
                  </View>
                  {selectedLanguage === item.code && (
                    <Ionicons name="checkmark-circle" size={22} color={colors.primary} />
                  )}
                </TouchableOpacity>
              )}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}