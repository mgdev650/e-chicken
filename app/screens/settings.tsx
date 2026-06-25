import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

export default function SettingsScreen() {
  const [notifications, setNotifications] = React.useState(true);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
      
      {/* Profile Card */}
      <TouchableOpacity style={styles.profileCard} activeOpacity={0.7}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>EC</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>E-Chicken & Chills</Text>
          <Text style={styles.profileEmail}>support@echicken.cm</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
      </TouchableOpacity>

      {/* Group 1: Account */}
      <View style={styles.groupContainer}>
        <SettingItem icon="person-outline" color="#E36E2B" label="Account Details" />
        <Separator />
        <SettingItem icon="card-outline" color="#E36E2B" label="Payment Methods" />
        <Separator />
        <SettingItem icon="location-outline" color="#E36E2B" label="Saved Addresses" />
      </View>

      {/* Group 2: Preferences */}
      <View style={styles.groupContainer}>
        <SettingItem icon="notifications-outline" color="#E36E2B" label="Notifications" />
        <Separator />
        <View style={styles.rowItem}>
          <View style={styles.rowLeft}>
            <Ionicons name="moon-outline" size={22} color="#E36E2B" style={styles.icon} />
            <Text style={styles.rowLabel}>Dark Mode</Text>
          </View>
          <Switch 
            trackColor={{ false: '#E5E5EA', true: '#E36E2B' }} 
            thumbColor={'#FFFFFF'} 
            ios_backgroundColor="#E5E5EA"
          />
        </View>
      </View>

      {/* Group 3: Support */}
      <View style={styles.groupContainer}>
        <SettingItem icon="help-circle-outline" color="#E36E2B" label="Help & Support" />
        <Separator />
        <SettingItem icon="document-text-outline" color="#E36E2B" label="Terms & Policies" />
        <Separator />
        <SettingItem 
          icon="log-out-outline" color="#FF3B30" label="Log Out" 
        />
      </View>
    </ScrollView>
  );
}

// Reusable Setting Item
const SettingItem = ({ icon, color, label }: { icon: any, color: string, label: string }) => (
  <TouchableOpacity style={styles.rowItem} activeOpacity={0.7}>
    <View style={styles.rowLeft}>
      <Ionicons name={icon} size={22} color={color} style={styles.icon} />
      <Text style={styles.rowLabel}>{label}</Text>
    </View>
    <Ionicons name="chevron-forward" size={16} color="#C7C7CC" />
  </TouchableOpacity>
);

const Separator = () => <View style={styles.separator} />;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  avatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E36E2B',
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
    color: '#1A1A1A',
  },
  profileEmail: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
  },
  groupContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 24,
    overflow: 'hidden',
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
    color: '#1A1A1A',
  },
  separator: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginLeft: 52,
  },
});