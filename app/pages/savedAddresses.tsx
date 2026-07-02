import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    FlatList,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

const CAMEROON_REGIONS = [
  'Adamawa', 'Centre', 'East', 'Far North', 'Littoral',
  'North', 'Northwest', 'South', 'Southwest', 'West',
];

export default function SavedAddressesScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { colors, dark: isDark } = theme;
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [showRegionPicker, setShowRegionPicker] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState('');
  const [town, setTown] = useState('');
  const [quarter, setQuarter] = useState('');
  const [addresses, setAddresses] = useState([
    {
      id: '1',
      label: 'Delivery Address',
      region: 'Centre',
      town: 'Yaoundé',
      quarter: 'Etoug-ebe',
      isDefault: true,
    },
    {
      id: '2',
      label: 'Work',
      region: 'Littoral',
      town: 'Douala',
      quarter: 'Bonapriso',
      isDefault: false,
    },
  ]);

  const handleAddAddress = () => {
    if (!selectedRegion) {
      Alert.alert('Required', 'Please select a region');
      return;
    }
    if (!town.trim()) {
      Alert.alert('Required', 'Please enter your town');
      return;
    }
    if (!quarter.trim()) {
      Alert.alert('Required', 'Please enter your quarter');
      return;
    }

    const newAddress = {
      id: Date.now().toString(),
      label: 'Other',
      region: selectedRegion,
      town,
      quarter,
      isDefault: addresses.length === 0,
    };

    setAddresses([...addresses, newAddress]);
    setShowAddModal(false);
    setSelectedRegion('');
    setTown('');
    setQuarter('');
    Alert.alert('Success', 'Address added successfully');
  };

  const handleSetDefault = (id: string) => {
    setAddresses(addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id,
    })));
  };

  const handleDelete = (id: string) => {
    Alert.alert('Delete', 'Remove this address?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => setAddresses(addresses.filter(a => a.id !== id)),
      },
    ]);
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
    content: {
      padding: 16,
      paddingBottom: 40,
    },
    addressCard: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
      marginBottom: 12,
    },
    addressHeader: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 12,
    },
    addressIcon: {
      width: 44,
      height: 44,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
    },
    addressInfo: {
      flex: 1,
    },
    labelRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 4,
    },
    addressLabel: {
      fontSize: 15,
      fontWeight: '600',
      color: colors.textDark,
    },
    defaultBadge: {
      backgroundColor: isDark ? '#1B3D1F' : '#E8F5E9',
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 6,
    },
    defaultText: {
      fontSize: 10,
      fontWeight: '600',
      color: colors.success,
    },
    addressDetails: {
      fontSize: 13,
      color: colors.textGray,
      marginBottom: 2,
    },
    addressRegion: {
      fontSize: 12,
      color: colors.placeholder,
    },
    addressActions: {
      flexDirection: 'row',
      gap: 16,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    actionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    actionText: {
      fontSize: 13,
      fontWeight: '500',
      color: colors.primary,
    },
    actionTextDelete: {
      color: colors.delete,
    },
    emptyContainer: {
      alignItems: 'center',
      paddingTop: 60,
    },
    emptyTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.textGray,
      marginTop: 16,
    },
    emptyDesc: {
      fontSize: 14,
      color: colors.placeholder,
      marginTop: 4,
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
    modalLabel: {
      fontSize: 12,
      fontWeight: '700',
      color: colors.primary,
      marginBottom: 8,
      marginTop: 12,
      letterSpacing: 1,
    },
    regionSelector: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      paddingHorizontal: 14,
      paddingVertical: 12,
    },
    regionText: {
      fontSize: 15,
      color: colors.textDark,
    },
    placeholderText: {
      color: colors.placeholder,
    },
    modalInput: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      paddingHorizontal: 14,
      paddingVertical: 12,
      fontSize: 15,
      color: colors.textDark,
    },
    regionItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 16,
      paddingHorizontal: 20,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    regionItemActive: {
      backgroundColor: isDark ? '#3D2E1A' : '#FFF3E0',
    },
    regionItemText: {
      fontSize: 16,
      color: colors.textDark,
    },
    regionItemTextActive: {
      color: colors.primary,
      fontWeight: '600',
    },
    addButton: {
      backgroundColor: colors.primary,
      paddingVertical: 16,
      borderRadius: 16,
      alignItems: 'center',
      marginTop: 24,
    },
    addButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '700',
    },
  });

  return (
    <SafeAreaView style={dynamicStyles.container}>
      <View style={dynamicStyles.header}>
        <TouchableOpacity onPress={() => router.back()} style={dynamicStyles.backButton}>
          <Ionicons name="chevron-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={dynamicStyles.headerTitle}>Saved Addresses</Text>
        <TouchableOpacity onPress={() => setShowAddModal(true)}>
          <Ionicons name="add-circle" size={28} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={dynamicStyles.content}>
        {addresses.length > 0 ? (
          addresses.map((address) => (
            <View key={address.id} style={dynamicStyles.addressCard}>
              <View style={dynamicStyles.addressHeader}>
                <View style={[dynamicStyles.addressIcon, { backgroundColor: isDark ? '#3D2E1A' : '#FFF3E0' }]}>
                  <Ionicons name="location" size={22} color={colors.primary} />
                </View>
                <View style={dynamicStyles.addressInfo}>
                  <View style={dynamicStyles.labelRow}>
                    <Text style={dynamicStyles.addressLabel}>{address.label}</Text>
                    {address.isDefault && (
                      <View style={dynamicStyles.defaultBadge}>
                        <Text style={dynamicStyles.defaultText}>Default</Text>
                      </View>
                    )}
                  </View>
                  <Text style={dynamicStyles.addressDetails}>
                    {address.quarter}, {address.town}
                  </Text>
                  <Text style={dynamicStyles.addressRegion}>{address.region} Region</Text>
                </View>
              </View>
              <View style={dynamicStyles.addressActions}>
                {!address.isDefault && (
                  <TouchableOpacity
                    style={dynamicStyles.actionButton}
                    onPress={() => handleSetDefault(address.id)}
                  >
                    <Ionicons name="checkmark-circle-outline" size={18} color={colors.primary} />
                    <Text style={dynamicStyles.actionText}>Set as Default</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  style={dynamicStyles.actionButton}
                  onPress={() => handleDelete(address.id)}
                >
                  <Ionicons name="trash-outline" size={18} color={colors.delete} />
                  <Text style={[dynamicStyles.actionText, dynamicStyles.actionTextDelete]}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        ) : (
          <View style={dynamicStyles.emptyContainer}>
            <Ionicons name="location-outline" size={60} color={colors.placeholder} />
            <Text style={dynamicStyles.emptyTitle}>No Saved Addresses</Text>
            <Text style={dynamicStyles.emptyDesc}>Add an address for faster checkout</Text>
          </View>
        )}
      </ScrollView>

      {/* Add Address Modal */}
      <Modal visible={showAddModal} animationType="slide" transparent>
        <View style={dynamicStyles.modalOverlay}>
          <View style={dynamicStyles.modalContent}>
            <View style={dynamicStyles.modalHeader}>
              <Text style={dynamicStyles.modalTitle}>Add New Address</Text>
              <TouchableOpacity onPress={() => setShowAddModal(false)}>
                <Ionicons name="close" size={24} color={colors.textDark} />
              </TouchableOpacity>
            </View>

            <Text style={dynamicStyles.modalLabel}>REGION</Text>
            <TouchableOpacity
              style={dynamicStyles.regionSelector}
              onPress={() => setShowRegionPicker(true)}
            >
              <Text style={[dynamicStyles.regionText, !selectedRegion && dynamicStyles.placeholderText]}>
                {selectedRegion || 'Select your region'}
              </Text>
              <Ionicons name="chevron-down" size={20} color={colors.primary} />
            </TouchableOpacity>

            <Text style={dynamicStyles.modalLabel}>TOWN/CITY</Text>
            <TextInput
              style={dynamicStyles.modalInput}
              placeholder="Enter your town or city"
              placeholderTextColor={colors.placeholder}
              value={town}
              onChangeText={setTown}
            />

            <Text style={dynamicStyles.modalLabel}>QUARTER/DISTRICT</Text>
            <TextInput
              style={dynamicStyles.modalInput}
              placeholder="Enter your quarter or district"
              placeholderTextColor={colors.placeholder}
              value={quarter}
              onChangeText={setQuarter}
            />

            <TouchableOpacity style={dynamicStyles.addButton} onPress={handleAddAddress}>
              <Text style={dynamicStyles.addButtonText}>Save Address</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Region Picker Modal */}
      <Modal visible={showRegionPicker} animationType="slide" transparent>
        <View style={dynamicStyles.modalOverlay}>
          <View style={dynamicStyles.modalContent}>
            <View style={dynamicStyles.modalHeader}>
              <Text style={dynamicStyles.modalTitle}>Select Region</Text>
              <TouchableOpacity onPress={() => setShowRegionPicker(false)}>
                <Ionicons name="close" size={24} color={colors.textDark} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={CAMEROON_REGIONS}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    dynamicStyles.regionItem,
                    selectedRegion === item && dynamicStyles.regionItemActive,
                  ]}
                  onPress={() => {
                    setSelectedRegion(item);
                    setShowRegionPicker(false);
                  }}
                >
                  <Text style={[
                    dynamicStyles.regionItemText,
                    selectedRegion === item && dynamicStyles.regionItemTextActive,
                  ]}>{item}</Text>
                  {selectedRegion === item && (
                    <Ionicons name="checkmark-circle" size={22} color={colors.primary} />
                  )}
                </TouchableOpacity>
              )}
              style={{ maxHeight: 400 }}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}