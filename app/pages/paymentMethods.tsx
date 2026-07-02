import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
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

export default function PaymentMethodsScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { colors, dark: isDark } = theme;
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<string>('orange');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [paymentMethods, setPaymentMethods] = useState([
    { id: '1', type: 'orange', name: 'Orange Money', number: '678123456', isDefault: true },
    { id: '2', type: 'mtn', name: 'MTN MoMo', number: '677987654', isDefault: false },
  ]);

  const handleAddPayment = () => {
    if (!phoneNumber || phoneNumber.length < 9) {
      Alert.alert('Invalid', 'Please enter a valid phone number');
      return;
    }
    
    const newMethod = {
      id: Date.now().toString(),
      type: selectedPayment,
      name: selectedPayment === 'orange' ? 'Orange Money' : 'MTN MoMo',
      number: phoneNumber,
      isDefault: paymentMethods.length === 0,
    };
    
    setPaymentMethods([...paymentMethods, newMethod]);
    setShowAddModal(false);
    setPhoneNumber('');
    setSelectedPayment('orange');
    Alert.alert('Success', 'Payment method added successfully');
  };

  const handleSetDefault = (id: string) => {
    const updated = paymentMethods.map(method => ({
      ...method,
      isDefault: method.id === id,
    }));
    setPaymentMethods(updated);
  };

  const handleDelete = (id: string) => {
    Alert.alert('Remove', 'Remove this payment method?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          setPaymentMethods(paymentMethods.filter(m => m.id !== id));
        },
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
    paymentCard: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
      marginBottom: 12,
    },
    paymentHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    paymentIcon: {
      width: 44,
      height: 44,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
    },
    paymentInfo: {
      flex: 1,
    },
    paymentName: {
      fontSize: 15,
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: 2,
    },
    paymentNumber: {
      fontSize: 13,
      color: colors.textGray,
    },
    defaultBadge: {
      backgroundColor: isDark ? '#1B3D1F' : '#E8F5E9',
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 8,
    },
    defaultText: {
      fontSize: 11,
      fontWeight: '600',
      color: colors.success,
    },
    paymentActions: {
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
      fontSize: 13,
      fontWeight: '600',
      color: colors.textGray,
      marginBottom: 10,
      marginTop: 16,
    },
    typeSelector: {
      flexDirection: 'row',
      gap: 10,
    },
    typeOption: {
      flex: 1,
      paddingVertical: 12,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: colors.border,
      alignItems: 'center',
    },
    typeOptionActive: {
      borderColor: colors.primary,
      backgroundColor: isDark ? '#3D2E1A' : '#FFF3E0',
    },
    typeText: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.textGray,
    },
    typeTextActive: {
      color: colors.primary,
    },
    phoneInput: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      overflow: 'hidden',
    },
    phonePrefix: {
      paddingHorizontal: 14,
      paddingVertical: 12,
      fontWeight: '600',
      backgroundColor: colors.secondary,
      color: colors.primary,
    },
    phoneField: {
      flex: 1,
      paddingVertical: 12,
      paddingHorizontal: 14,
      fontSize: 15,
      color: colors.textDark,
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
        <Text style={dynamicStyles.headerTitle}>Payment Methods</Text>
        <TouchableOpacity onPress={() => setShowAddModal(true)}>
          <Ionicons name="add-circle" size={28} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={dynamicStyles.content}>
        {paymentMethods.length > 0 ? (
          paymentMethods.map((method) => (
            <View key={method.id} style={dynamicStyles.paymentCard}>
              <View style={dynamicStyles.paymentHeader}>
                <View style={[
                  dynamicStyles.paymentIcon,
                  { backgroundColor: method.type === 'orange' ? (isDark ? '#3D2E1A' : '#FFF3E0') : (isDark ? '#3D3A1A' : '#FFF9C4') }
                ]}>
                  <Ionicons
                    name="phone-portrait-outline"
                    size={22}
                    color={method.type === 'orange' ? colors.orange : colors.mtn}
                  />
                </View>
                <View style={dynamicStyles.paymentInfo}>
                  <Text style={dynamicStyles.paymentName}>{method.name}</Text>
                  <Text style={dynamicStyles.paymentNumber}>+237 {method.number}</Text>
                </View>
                {method.isDefault && (
                  <View style={dynamicStyles.defaultBadge}>
                    <Text style={dynamicStyles.defaultText}>Default</Text>
                  </View>
                )}
              </View>
              <View style={dynamicStyles.paymentActions}>
                {!method.isDefault && (
                  <TouchableOpacity
                    style={dynamicStyles.actionButton}
                    onPress={() => handleSetDefault(method.id)}
                  >
                    <Ionicons name="checkmark-circle-outline" size={18} color={colors.primary} />
                    <Text style={dynamicStyles.actionText}>Set as Default</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  style={dynamicStyles.actionButton}
                  onPress={() => handleDelete(method.id)}
                >
                  <Ionicons name="trash-outline" size={18} color={colors.delete} />
                  <Text style={[dynamicStyles.actionText, dynamicStyles.actionTextDelete]}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        ) : (
          <View style={dynamicStyles.emptyContainer}>
            <Ionicons name="card-outline" size={60} color={colors.placeholder} />
            <Text style={dynamicStyles.emptyTitle}>No Payment Methods</Text>
            <Text style={dynamicStyles.emptyDesc}>Add a payment method to get started</Text>
          </View>
        )}
      </ScrollView>

      {/* Add Payment Modal */}
      <Modal visible={showAddModal} animationType="slide" transparent>
        <View style={dynamicStyles.modalOverlay}>
          <View style={dynamicStyles.modalContent}>
            <View style={dynamicStyles.modalHeader}>
              <Text style={dynamicStyles.modalTitle}>Add Payment Method</Text>
              <TouchableOpacity onPress={() => setShowAddModal(false)}>
                <Ionicons name="close" size={24} color={colors.textDark} />
              </TouchableOpacity>
            </View>

            <Text style={dynamicStyles.modalLabel}>Select Payment Type</Text>
            <View style={dynamicStyles.typeSelector}>
              <TouchableOpacity
                style={[
                  dynamicStyles.typeOption,
                  selectedPayment === 'orange' && dynamicStyles.typeOptionActive,
                ]}
                onPress={() => setSelectedPayment('orange')}
              >
                <Text style={[
                  dynamicStyles.typeText,
                  selectedPayment === 'orange' && dynamicStyles.typeTextActive,
                ]}>Orange Money</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  dynamicStyles.typeOption,
                  selectedPayment === 'mtn' && dynamicStyles.typeOptionActive,
                ]}
                onPress={() => setSelectedPayment('mtn')}
              >
                <Text style={[
                  dynamicStyles.typeText,
                  selectedPayment === 'mtn' && dynamicStyles.typeTextActive,
                ]}>MTN MoMo</Text>
              </TouchableOpacity>
            </View>

            <Text style={dynamicStyles.modalLabel}>Phone Number</Text>
            <View style={dynamicStyles.phoneInput}>
              <Text style={dynamicStyles.phonePrefix}>+237</Text>
              <TextInput
                style={dynamicStyles.phoneField}
                placeholder="6XX XXX XXX"
                placeholderTextColor={colors.placeholder}
                keyboardType="phone-pad"
                maxLength={9}
                value={phoneNumber}
                onChangeText={setPhoneNumber}
              />
            </View>

            <TouchableOpacity style={dynamicStyles.addButton} onPress={handleAddPayment}>
              <Text style={dynamicStyles.addButtonText}>Add Payment Method</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}