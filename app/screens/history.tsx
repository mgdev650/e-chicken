import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, FlatList, Image, Modal, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

interface OrderItem {
  id: string;
  name: string;
  price: number;
  totalPrice?: number;
  quantity?: number;
  customized?: boolean;
  customizations?: any;
  spiceLevel?: string;
  type?: string;
}

interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  paymentMethod: string;
  phoneNumber: string;
  status: string;
  date: string;
}

const getImageSource = (item: OrderItem) => {
  const images: Record<string, any> = {
    '1': require('../../assets/images/grill/poulet-DG.jpg'),
    '2': require('../../assets/images/grill/poulet-braisse.jpg'),
    '3': require('../../assets/images/grill/poulet-roti.jpg'),
    '4': require('../../assets/images/grill/poulet-fume.jpg'),
    '5': require('../../assets/images/grill/poulet-pimente.jpg'),
    'd1': require('../../assets/images/grill/drinks/folere.jpg'),
    'd2': require('../../assets/images/grill/drinks/ginger-juice.jpg'),
    'd3': require('../../assets/images/grill/drinks/baobab-juice.jpg'),
    'd4': require('../../assets/images/grill/drinks/coca-cola.jpg'),
  };
  return images[item.id] || null;
};

export default function History() {
  const { theme } = useTheme();
  const { colors, dark: isDark } = theme;
  
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  
  const openDetail = (o: Order) => { 
    setSelectedOrder(o); 
    setShowDetailModal(true); 
  };
  
  const statusColor = (s: string) => 
    s === 'preparing' ? colors.pending : 
    s === 'cooking' ? colors.primary : 
    s === 'ready' ? colors.success : 
    colors.textGray;
    
  const statusIcon = (s: string) => 
    s === 'preparing' ? 'time-outline' : 
    s === 'cooking' ? 'flame-outline' : 
    s === 'ready' ? 'checkmark-circle-outline' : 
    'checkmark-done-circle';
    
  const fmtDate = (d: string) => { 
    try { 
      return new Date(d).toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }); 
    } catch { 
      return d; 
    } 
  };
  
  const fmtTime = (d: string) => { 
    try { 
      return new Date(d).toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit', 
        hour12: true 
      }); 
    } catch { 
      return ''; 
    } 
  };

  const handleReorder = (order: Order) => {
    setShowDetailModal(false);
    Alert.alert(
      'Reorder', 
      `${order.items.length} items would be added to your cart!`,
      [{ text: 'OK' }]
    );
  };

  const dynamicStyles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
    headerTitle: { fontSize: 28, fontWeight: '800', color: colors.textDark, marginBottom: 4 },
    headerCount: { fontSize: 14, color: colors.textGray },
    listContent: { paddingHorizontal: 16, paddingBottom: 100, paddingTop: 8 },
    orderCard: { 
      backgroundColor: colors.card, 
      borderRadius: 20, 
      padding: 16, 
      marginBottom: 12, 
      ...Platform.select({ 
        ios: { shadowColor: colors.shadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: isDark ? 0.3 : 0.06, shadowRadius: 8 }, 
        android: { elevation: isDark ? 4 : 3 } 
      }) 
    },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
    orderIdRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    iconContainer: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.secondary, justifyContent: 'center', alignItems: 'center' },
    orderId: { fontSize: 16, fontWeight: '700', color: colors.textDark },
    orderDate: { fontSize: 12, color: colors.textGray, marginTop: 2 },
    statusBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10, gap: 5 },
    statusText: { fontSize: 12, fontWeight: '600' },
    itemsPreview: { backgroundColor: colors.background, borderRadius: 12, padding: 12, marginBottom: 12 },
    previewItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 3, gap: 6 },
    previewImage: { width: 28, height: 28, borderRadius: 6, resizeMode: 'cover' },
    placeholder: { backgroundColor: colors.secondary, justifyContent: 'center', alignItems: 'center' },
    previewQuantity: { fontSize: 13, fontWeight: '600', color: colors.textDark, width: 25 },
    previewName: { fontSize: 13, color: colors.textDark, flex: 1 },
    previewPrice: { fontSize: 13, fontWeight: '500', color: colors.textGray },
    moreItems: { fontSize: 12, color: colors.primary, fontWeight: '500', marginTop: 4, textAlign: 'center' },
    cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.border },
    paymentMethod: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    paymentText: { fontSize: 12, color: colors.textGray },
    totalRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    totalLabel: { fontSize: 14, color: colors.textGray },
    totalAmount: { fontSize: 16, fontWeight: '800', color: colors.primary },
    viewDetails: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, marginTop: 10, paddingTop: 10, borderTopWidth: 0.5, borderTopColor: colors.border },
    viewDetailsText: { fontSize: 13, color: colors.primary, fontWeight: '600' },
    emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 40 },
    emptyIconContainer: { width: 100, height: 100, borderRadius: 50, backgroundColor: colors.card, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
    emptyTitle: { fontSize: 20, fontWeight: '700', color: colors.textDark, marginBottom: 8 },
    emptySubtitle: { fontSize: 14, color: colors.textGray, textAlign: 'center', lineHeight: 20 },
    modalContainer: { flex: 1, backgroundColor: colors.background },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12, backgroundColor: colors.card, borderBottomWidth: 0.5, borderBottomColor: colors.border },
    modalTitle: { fontSize: 17, fontWeight: '600', color: colors.textDark },
    modalContent: { flex: 1, padding: 16 },
    detailSection: { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginBottom: 16 },
    detailHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
    detailOrderId: { fontSize: 20, fontWeight: '800', color: colors.textDark },
    detailStatusBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, gap: 6 },
    detailStatusText: { fontSize: 13, fontWeight: '600' },
    detailDate: { fontSize: 13, color: colors.textGray },
    sectionLabel: { fontSize: 16, fontWeight: '700', color: colors.textDark, marginBottom: 12 },
    detailItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border },
    detailItemLeft: { flexDirection: 'row', flex: 1, gap: 10, alignItems: 'flex-start' },
    detailImage: { width: 40, height: 40, borderRadius: 8, resizeMode: 'cover' },
    detailQuantity: { fontSize: 15, fontWeight: '700', color: colors.primary, width: 30 },
    detailItemName: { fontSize: 15, fontWeight: '600', color: colors.textDark },
    customizedTag: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
    customizedText: { fontSize: 11, color: colors.primary, fontWeight: '500' },
    spiceTag: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
    spiceText: { fontSize: 11, color: colors.pending, fontWeight: '500' },
    customizationsList: { marginTop: 6, paddingLeft: 4 },
    customizationDetail: { fontSize: 11, color: colors.textGray, marginTop: 2 },
    detailItemPrice: { fontSize: 14, fontWeight: '600', color: colors.textDark },
    detailRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border },
    detailLabel: { fontSize: 14, color: colors.textGray },
    detailValue: { fontSize: 14, fontWeight: '500', color: colors.textDark },
    totalRow2: { borderBottomWidth: 0, paddingTop: 12 },
    totalLabel2: { fontSize: 16, fontWeight: '700', color: colors.textDark },
    totalAmountValue: { fontSize: 20, fontWeight: '800', color: colors.primary },
    modalFooter: { flexDirection: 'row', padding: 16, backgroundColor: colors.card, borderTopWidth: 0.5, borderTopColor: colors.border, gap: 12 },
    reorderBtn: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, backgroundColor: colors.primary, paddingVertical: 14, borderRadius: 14 },
    reorderText: { color: '#FFF', fontSize: 15, fontWeight: '700' },
    supportBtn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, backgroundColor: colors.secondary, paddingHorizontal: 20, paddingVertical: 14, borderRadius: 14 },
    supportText: { color: colors.primary, fontSize: 14, fontWeight: '600' },
  });

  const renderOrderItem = ({ item }: { item: Order }) => (
    <TouchableOpacity style={dynamicStyles.orderCard} activeOpacity={0.7} onPress={() => openDetail(item)}>
      <View style={dynamicStyles.cardHeader}>
        <View style={dynamicStyles.orderIdRow}>
          <View style={dynamicStyles.iconContainer}>
            <Ionicons name="receipt-outline" size={22} color={colors.primary} />
          </View>
          <View>
            <Text style={dynamicStyles.orderId}>{item.id}</Text>
            <Text style={dynamicStyles.orderDate}>{fmtDate(item.date)} at {fmtTime(item.date)}</Text>
          </View>
        </View>
        <View style={[dynamicStyles.statusBadge, { backgroundColor: statusColor(item.status) + '20' }]}>
          <Ionicons name={statusIcon(item.status)} size={14} color={statusColor(item.status)} />
          <Text style={[dynamicStyles.statusText, { color: statusColor(item.status) }]}>
            {item.status?.charAt(0).toUpperCase() + item.status?.slice(1)}
          </Text>
        </View>
      </View>
      
      <View style={dynamicStyles.itemsPreview}>
        {item.items?.slice(0, 3).map((oi, i) => (
          <View key={i} style={dynamicStyles.previewItem}>
            {getImageSource(oi) ? (
              <Image source={getImageSource(oi)} style={dynamicStyles.previewImage} />
            ) : (
              <View style={[dynamicStyles.previewImage, dynamicStyles.placeholder]}>
                <Ionicons name="restaurant" size={12} color={colors.primary} />
              </View>
            )}
            <Text style={dynamicStyles.previewQuantity}>{oi.quantity || 1}x</Text>
            <Text style={dynamicStyles.previewName} numberOfLines={1}>{oi.name}</Text>
            <Text style={dynamicStyles.previewPrice}>{(oi.totalPrice || oi.price || 0)?.toLocaleString()} FCFA</Text>
          </View>
        ))}
        {item.items?.length > 3 && (
          <Text style={dynamicStyles.moreItems}>+{item.items.length - 3} more items</Text>
        )}
      </View>
      
      <View style={dynamicStyles.cardFooter}>
        <View style={dynamicStyles.paymentMethod}>
          <Ionicons name="card-outline" size={14} color={colors.textGray} />
          <Text style={dynamicStyles.paymentText}>
            {item.paymentMethod === 'orange' ? 'Orange Money' : 
             item.paymentMethod === 'mtn' ? 'MTN MoMo' : 'N/A'}
          </Text>
        </View>
        <View style={dynamicStyles.totalRow}>
          <Text style={dynamicStyles.totalLabel}>Total:</Text>
          <Text style={dynamicStyles.totalAmount}>{item.total?.toLocaleString()} FCFA</Text>
        </View>
      </View>
      
      <View style={dynamicStyles.viewDetails}>
        <Text style={dynamicStyles.viewDetailsText}>View Details</Text>
        <Ionicons name="chevron-forward" size={16} color={colors.primary} />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={dynamicStyles.container}>
      <View style={dynamicStyles.header}>
        <Text style={dynamicStyles.headerTitle}>Order History</Text>
        <Text style={dynamicStyles.headerCount}>{orders.length} orders</Text>
      </View>
      
      {orders.length > 0 ? (
        <FlatList 
          data={orders} 
          keyExtractor={(item) => item.id} 
          renderItem={renderOrderItem} 
          showsVerticalScrollIndicator={false} 
          contentContainerStyle={dynamicStyles.listContent} 
        />
      ) : (
        <View style={dynamicStyles.emptyContainer}>
          <View style={dynamicStyles.emptyIconContainer}>
            <Ionicons name="receipt-outline" size={60} color={colors.placeholder} />
          </View>
          <Text style={dynamicStyles.emptyTitle}>No Orders Yet</Text>
          <Text style={dynamicStyles.emptySubtitle}>
            Your order history will appear here{'\n'}once you place your first order
          </Text>
        </View>
      )}
      
      <Modal visible={showDetailModal} animationType="slide" onRequestClose={() => setShowDetailModal(false)}>
        {selectedOrder && (
          <View style={dynamicStyles.modalContainer}>
            <View style={dynamicStyles.modalHeader}>
              <TouchableOpacity onPress={() => setShowDetailModal(false)}>
                <Ionicons name="close" size={24} color={colors.textDark} />
              </TouchableOpacity>
              <Text style={dynamicStyles.modalTitle}>Order Details</Text>
              <View style={{ width: 24 }} />
            </View>
            
            <ScrollView style={dynamicStyles.modalContent}>
              <View style={dynamicStyles.detailSection}>
                <View style={dynamicStyles.detailHeaderRow}>
                  <Text style={dynamicStyles.detailOrderId}>{selectedOrder.id}</Text>
                  <View style={[dynamicStyles.detailStatusBadge, { backgroundColor: statusColor(selectedOrder.status) + '20' }]}>
                    <Ionicons name={statusIcon(selectedOrder.status)} size={16} color={statusColor(selectedOrder.status)} />
                    <Text style={[dynamicStyles.detailStatusText, { color: statusColor(selectedOrder.status) }]}>
                      {selectedOrder.status?.charAt(0).toUpperCase() + selectedOrder.status?.slice(1)}
                    </Text>
                  </View>
                </View>
                <Text style={dynamicStyles.detailDate}>
                  {fmtDate(selectedOrder.date)} at {fmtTime(selectedOrder.date)}
                </Text>
              </View>
              
              <View style={dynamicStyles.detailSection}>
                <Text style={dynamicStyles.sectionLabel}>Order Items</Text>
                {selectedOrder.items?.map((item, i) => (
                  <View key={i} style={dynamicStyles.detailItem}>
                    <View style={dynamicStyles.detailItemLeft}>
                      {getImageSource(item) ? (
                        <Image source={getImageSource(item)} style={dynamicStyles.detailImage} />
                      ) : (
                        <View style={[dynamicStyles.detailImage, dynamicStyles.placeholder]}>
                          <Ionicons name="restaurant" size={16} color={colors.primary} />
                        </View>
                      )}
                      <Text style={dynamicStyles.detailQuantity}>{item.quantity || 1}x</Text>
                      <View style={{ flex: 1 }}>
                        <Text style={dynamicStyles.detailItemName}>{item.name}</Text>
                        {item.customized && (
                          <View style={dynamicStyles.customizedTag}>
                            <Ionicons name="create-outline" size={12} color={colors.primary} />
                            <Text style={dynamicStyles.customizedText}>Customized</Text>
                          </View>
                        )}
                        {item.spiceLevel && (
                          <View style={dynamicStyles.spiceTag}>
                            <Ionicons name="flame-outline" size={12} color={colors.pending} />
                            <Text style={dynamicStyles.spiceText}>{item.spiceLevel}</Text>
                          </View>
                        )}
                        {item.customizations && (
                          <View style={dynamicStyles.customizationsList}>
                            {item.customizations.extras?.length > 0 && (
                              <Text style={dynamicStyles.customizationDetail}>
                                Extras: {item.customizations.extras.join(', ')}
                              </Text>
                            )}
                            {item.customizations.sides?.length > 0 && (
                              <Text style={dynamicStyles.customizationDetail}>
                                Sides: {item.customizations.sides.join(', ')}
                              </Text>
                            )}
                            {item.customizations.specialInstructions ? (
                              <Text style={dynamicStyles.customizationDetail}>
                                Note: {item.customizations.specialInstructions}
                              </Text>
                            ) : null}
                          </View>
                        )}
                      </View>
                    </View>
                    <Text style={dynamicStyles.detailItemPrice}>
                      {(item.totalPrice || item.price || 0)?.toLocaleString()} FCFA
                    </Text>
                  </View>
                ))}
              </View>
              
              <View style={dynamicStyles.detailSection}>
                <Text style={dynamicStyles.sectionLabel}>Payment Information</Text>
                <View style={dynamicStyles.detailRow}>
                  <Text style={dynamicStyles.detailLabel}>Payment Method</Text>
                  <Text style={dynamicStyles.detailValue}>
                    {selectedOrder.paymentMethod === 'orange' ? '📱 Orange Money' : 
                     selectedOrder.paymentMethod === 'mtn' ? '📱 MTN Mobile Money' : 'N/A'}
                  </Text>
                </View>
                <View style={dynamicStyles.detailRow}>
                  <Text style={dynamicStyles.detailLabel}>Phone Number</Text>
                  <Text style={dynamicStyles.detailValue}>+237 {selectedOrder.phoneNumber || 'N/A'}</Text>
                </View>
                <View style={dynamicStyles.detailRow}>
                  <Text style={dynamicStyles.detailLabel}>Transaction ID</Text>
                  <Text style={dynamicStyles.detailValue}>{selectedOrder.id}-PAY</Text>
                </View>
              </View>
              
              <View style={dynamicStyles.detailSection}>
                <Text style={dynamicStyles.sectionLabel}>Order Summary</Text>
                <View style={dynamicStyles.detailRow}>
                  <Text style={dynamicStyles.detailLabel}>Subtotal</Text>
                  <Text style={dynamicStyles.detailValue}>{selectedOrder.total?.toLocaleString()} FCFA</Text>
                </View>
                <View style={dynamicStyles.detailRow}>
                  <Text style={dynamicStyles.detailLabel}>Delivery Fee</Text>
                  <Text style={dynamicStyles.detailValue}>0 FCFA</Text>
                </View>
                <View style={[dynamicStyles.detailRow, dynamicStyles.totalRow2]}>
                  <Text style={dynamicStyles.totalLabel2}>Total Amount</Text>
                  <Text style={dynamicStyles.totalAmountValue}>{selectedOrder.total?.toLocaleString()} FCFA</Text>
                </View>
              </View>
              
              <View style={{ height: 40 }} />
            </ScrollView>
            
            <View style={dynamicStyles.modalFooter}>
              <TouchableOpacity 
                style={dynamicStyles.reorderBtn} 
                onPress={() => handleReorder(selectedOrder)}
              >
                <Ionicons name="refresh" size={18} color="#FFF" />
                <Text style={dynamicStyles.reorderText}>Reorder</Text>
              </TouchableOpacity>
              <TouchableOpacity style={dynamicStyles.supportBtn}>
                <Ionicons name="chatbubble-ellipses-outline" size={18} color={colors.primary} />
                <Text style={dynamicStyles.supportText}>Need Help?</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Modal>
    </View>
  );
}