import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

export default function AccountDetailsScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { colors, dark: isDark } = theme;
  
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [fullName, setFullName] = useState('John Doe');
  const [email, setEmail] = useState('johndoe@email.com');
  const [phone, setPhone] = useState('678123456');

  const handleSave = () => {
    if (!fullName.trim()) {
      Alert.alert('Required', 'Please enter your full name');
      return;
    }
    if (!phone.trim()) {
      Alert.alert('Required', 'Please enter your phone number');
      return;
    }
    setIsEditing(false);
    Alert.alert('Success', 'Your account details have been updated.');
  };

  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: colors.card,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    backButton: {
      padding: 4,
    },
    headerTitle: {
      fontSize: 17,
      fontWeight: '600',
      color: colors.textDark,
    },
    editButton: {
      fontSize: 15,
      fontWeight: '600',
      color: colors.primary,
    },
    content: {
      padding: 16,
      paddingBottom: 40,
    },
    profilePicSection: {
      alignItems: 'center',
      marginBottom: 24,
    },
    profilePic: {
      width: 100,
      height: 100,
      borderRadius: 50,
      borderWidth: 3,
      borderColor: colors.primary,
    },
    profilePicPlaceholder: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 3,
      borderColor: colors.primary,
    },
    profilePicText: {
      color: '#FFFFFF',
      fontSize: 36,
      fontWeight: '700',
    },
    cameraIcon: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      backgroundColor: colors.primary,
      width: 32,
      height: 32,
      borderRadius: 16,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: '#FFFFFF',
    },
    formSection: {
      marginBottom: 24,
    },
    inputGroup: {
      marginBottom: 16,
    },
    label: {
      fontSize: 11,
      fontWeight: '700',
      color: colors.primary,
      marginBottom: 8,
      marginLeft: 4,
      letterSpacing: 2,
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.inputBg,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      paddingHorizontal: 14,
      paddingVertical: 12,
    },
    inputIcon: {
      marginRight: 10,
    },
    input: {
      flex: 1,
      fontSize: 15,
      color: colors.textDark,
      padding: 0,
    },
    inputDisabled: {
      color: colors.textGray,
    },
    phonePrefix: {
      fontSize: 15,
      fontWeight: '600',
      color: colors.primary,
      marginRight: 8,
      paddingRight: 8,
      borderRightWidth: 1,
      borderRightColor: colors.border,
    },
    infoSection: {
      marginTop: 8,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: colors.textDark,
      marginBottom: 12,
    },
    infoCard: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
    },
    infoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 10,
    },
    infoLabel: {
      fontSize: 14,
      color: colors.textGray,
    },
    infoValue: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.textDark,
    },
    statusBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#1B3D1F' : '#E8F5E9',
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 12,
      gap: 6,
    },
    statusDot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: colors.success,
    },
    statusText: {
      fontSize: 12,
      fontWeight: '600',
      color: colors.success,
    },
    separator: {
      height: 1,
      backgroundColor: colors.border,
    },
  });

  return (
    <SafeAreaView style={dynamicStyles.container}>
      <View style={dynamicStyles.header}>
        <TouchableOpacity onPress={() => router.back()} style={dynamicStyles.backButton}>
          <Ionicons name="chevron-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={dynamicStyles.headerTitle}>Account Details</Text>
        <TouchableOpacity onPress={() => isEditing ? handleSave() : setIsEditing(true)}>
          <Text style={dynamicStyles.editButton}>{isEditing ? 'Save' : 'Edit'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={dynamicStyles.content}>
        <View style={dynamicStyles.profilePicSection}>
          <View>
            {profileImage ? (
              <Image source={{ uri: profileImage }} style={dynamicStyles.profilePic} />
            ) : (
              <View style={dynamicStyles.profilePicPlaceholder}>
                <Text style={dynamicStyles.profilePicText}>JD</Text>
              </View>
            )}
            {isEditing && (
              <View style={dynamicStyles.cameraIcon}>
                <Ionicons name="camera" size={16} color="#FFF" />
              </View>
            )}
          </View>
        </View>

        <View style={dynamicStyles.formSection}>
          <View style={dynamicStyles.inputGroup}>
            <Text style={dynamicStyles.label}>FULL NAME</Text>
            <View style={dynamicStyles.inputWrapper}>
              <Ionicons name="person-outline" size={18} color={colors.primary} style={dynamicStyles.inputIcon} />
              <TextInput
                style={[dynamicStyles.input, !isEditing && dynamicStyles.inputDisabled]}
                value={fullName}
                onChangeText={setFullName}
                editable={isEditing}
                placeholderTextColor={colors.placeholder}
              />
            </View>
          </View>

          <View style={dynamicStyles.inputGroup}>
            <Text style={dynamicStyles.label}>EMAIL ADDRESS</Text>
            <View style={dynamicStyles.inputWrapper}>
              <Ionicons name="mail-outline" size={18} color={colors.primary} style={dynamicStyles.inputIcon} />
              <TextInput
                style={[dynamicStyles.input, !isEditing && dynamicStyles.inputDisabled]}
                value={email}
                onChangeText={setEmail}
                editable={isEditing}
                keyboardType="email-address"
                placeholderTextColor={colors.placeholder}
              />
            </View>
          </View>

          <View style={dynamicStyles.inputGroup}>
            <Text style={dynamicStyles.label}>PHONE NUMBER</Text>
            <View style={dynamicStyles.inputWrapper}>
              <Ionicons name="call-outline" size={18} color={colors.primary} style={dynamicStyles.inputIcon} />
              <Text style={dynamicStyles.phonePrefix}>+237</Text>
              <TextInput
                style={[dynamicStyles.input, !isEditing && dynamicStyles.inputDisabled]}
                value={phone}
                onChangeText={setPhone}
                editable={isEditing}
                keyboardType="phone-pad"
                maxLength={9}
                placeholderTextColor={colors.placeholder}
              />
            </View>
          </View>
        </View>

        <View style={dynamicStyles.infoSection}>
          <Text style={dynamicStyles.sectionTitle}>Account Information</Text>
          <View style={dynamicStyles.infoCard}>
            <View style={dynamicStyles.infoRow}>
              <Text style={dynamicStyles.infoLabel}>Member Since</Text>
              <Text style={dynamicStyles.infoValue}>January 2024</Text>
            </View>
            <View style={dynamicStyles.separator} />
            <View style={dynamicStyles.infoRow}>
              <Text style={dynamicStyles.infoLabel}>Total Orders</Text>
              <Text style={dynamicStyles.infoValue}>47</Text>
            </View>
            <View style={dynamicStyles.separator} />
            <View style={dynamicStyles.infoRow}>
              <Text style={dynamicStyles.infoLabel}>Account Status</Text>
              <View style={dynamicStyles.statusBadge}>
                <View style={dynamicStyles.statusDot} />
                <Text style={dynamicStyles.statusText}>Active</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}