import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { FlatList, Image, Modal, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const COLORS = { 
  primary: '#E36E2B', 
  secondary: '#F8F3EC', 
  textDark: '#1A1A1A', 
  textGray: '#8E8E93', 
  background: '#F2F2F7', 
  white: '#FFFFFF', 
  success: '#2E7D32', 
  pending: '#FF9800' 
};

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
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  useFocusEffect(useCallback(() => { 
    loadOrders(); 
  }, []));

  const loadOrders = async () => { 
    try { 
      const s = await AsyncStorage.getItem('orders'); 
      if (s) {
        const parsedOrders = JSON.parse(s);
        setOrders(parsedOrders); 
      } else {
        setOrders([]);
      }
    } catch (e) {
      console.error('Error loading orders:', e);
    }
  };
  
  const openDetail = (o: Order) => { 
    setSelectedOrder(o); 
    setShowDetailModal(true); 
  };
  
  const statusColor = (s: string) => 
    s === 'preparing' ? COLORS.pending : 
    s === 'cooking' ? COLORS.primary : 
    s === 'ready' ? COLORS.success : 
    COLORS.textGray;
    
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

  const handleReorder = async (order: Order) => {
    try {
      const cart = await AsyncStorage.getItem('cart');
      let cartList = cart ? JSON.parse(cart) : [];
      
      // Add all items from the order back to cart
      const reorderItems = order.items.map(item => ({
        ...item,
        quantity: item.quantity || 1,
        totalPrice: item.totalPrice || item.price,
        addedAt: new Date().toISOString(),
      }));
      
      cartList = [...cartList, ...reorderItems];
      await AsyncStorage.setItem('cart', JSON.stringify(cartList));
      
      setShowDetailModal(false);
      Alert.alert('Added to Cart', `${order.items.length} items added to your cart!`);
    } catch (error) {
      console.error('Error reordering:', error);
    }
  };

  const renderOrderItem = ({ item }: { item: Order }) => (
    <TouchableOpacity style={styles.orderCard} activeOpacity={0.7} onPress={() => openDetail(item)}>
      <View style={styles.cardHeader}>
        <View style={styles.orderIdRow}>
          <View style={styles.iconContainer}>
            <Ionicons name="receipt-outline" size={22} color={COLORS.primary} />
          </View>
          <View>
            <Text style={styles.orderId}>{item.id}</Text>
            <Text style={styles.orderDate}>{fmtDate(item.date)} at {fmtTime(item.date)}</Text>
          </View>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusColor(item.status) + '20' }]}>
          <Ionicons name={statusIcon(item.status)} size={14} color={statusColor(item.status)} />
          <Text style={[styles.statusText, { color: statusColor(item.status) }]}>
            {item.status?.charAt(0).toUpperCase() + item.status?.slice(1)}
          </Text>
        </View>
      </View>
      
      <View style={styles.itemsPreview}>
        {item.items?.slice(0, 3).map((oi, i) => (
          <View key={i} style={styles.previewItem}>
            {getImageSource(oi) ? (
              <Image source={getImageSource(oi)} style={styles.previewImage} />
            ) : (
              <View style={[styles.previewImage, styles.placeholder]}>
                <Ionicons name="restaurant" size={12} color={COLORS.primary} />
              </View>
            )}
            <Text style={styles.previewQuantity}>{oi.quantity || 1}x</Text>
            <Text style={styles.previewName} numberOfLines={1}>{oi.name}</Text>
            <Text style={styles.previewPrice}>{(oi.totalPrice || oi.price || 0)?.toLocaleString()} FCFA</Text>
          </View>
        ))}
        {item.items?.length > 3 && (
          <Text style={styles.moreItems}>+{item.items.length - 3} more items</Text>
        )}
      </View>
      
      <View style={styles.cardFooter}>
        <View style={styles.paymentMethod}>
          <Ionicons name="card-outline" size={14} color={COLORS.textGray} />
          <Text style={styles.paymentText}>
            {item.paymentMethod === 'orange' ? 'Orange Money' : 
             item.paymentMethod === 'mtn' ? 'MTN MoMo' : 'N/A'}
          </Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalAmount}>{item.total?.toLocaleString()} FCFA</Text>
        </View>
      </View>
      
      <View style={styles.viewDetails}>
        <Text style={styles.viewDetailsText}>View Details</Text>
        <Ionicons name="chevron-forward" size={16} color={COLORS.primary} />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Order History</Text>
        <Text style={styles.headerCount}>{orders.length} orders</Text>
      </View>
      
      {orders.length > 0 ? (
        <FlatList 
          data={orders} 
          keyExtractor={(item) => item.id} 
          renderItem={renderOrderItem} 
          showsVerticalScrollIndicator={false} 
          contentContainerStyle={styles.listContent} 
        />
      ) : (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconContainer}>
            <Ionicons name="receipt-outline" size={60} color="#D1D1D6" />
          </View>
          <Text style={styles.emptyTitle}>No Orders Yet</Text>
          <Text style={styles.emptySubtitle}>
            Your order history will appear here{'\n'}once you place your first order
          </Text>
        </View>
      )}
      
      <Modal visible={showDetailModal} animationType="slide" onRequestClose={() => setShowDetailModal(false)}>
        {selectedOrder && (
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setShowDetailModal(false)}>
                <Ionicons name="close" size={24} color={COLORS.textDark} />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Order Details</Text>
              <View style={{ width: 24 }} />
            </View>
            
            <ScrollView style={styles.modalContent}>
              <View style={styles.detailSection}>
                <View style={styles.detailHeaderRow}>
                  <Text style={styles.detailOrderId}>{selectedOrder.id}</Text>
                  <View style={[styles.detailStatusBadge, { backgroundColor: statusColor(selectedOrder.status) + '20' }]}>
                    <Ionicons name={statusIcon(selectedOrder.status)} size={16} color={statusColor(selectedOrder.status)} />
                    <Text style={[styles.detailStatusText, { color: statusColor(selectedOrder.status) }]}>
                      {selectedOrder.status?.charAt(0).toUpperCase() + selectedOrder.status?.slice(1)}
                    </Text>
                  </View>
                </View>
                <Text style={styles.detailDate}>
                  {fmtDate(selectedOrder.date)} at {fmtTime(selectedOrder.date)}
                </Text>
              </View>
              
              <View style={styles.detailSection}>
                <Text style={styles.sectionLabel}>Order Items</Text>
                {selectedOrder.items?.map((item, i) => (
                  <View key={i} style={styles.detailItem}>
                    <View style={styles.detailItemLeft}>
                      {getImageSource(item) ? (
                        <Image source={getImageSource(item)} style={styles.detailImage} />
                      ) : (
                        <View style={[styles.detailImage, styles.placeholder]}>
                          <Ionicons name="restaurant" size={16} color={COLORS.primary} />
                        </View>
                      )}
                      <Text style={styles.detailQuantity}>{item.quantity || 1}x</Text>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.detailItemName}>{item.name}</Text>
                        {item.customized && (
                          <View style={styles.customizedTag}>
                            <Ionicons name="create-outline" size={12} color={COLORS.primary} />
                            <Text style={styles.customizedText}>Customized</Text>
                          </View>
                        )}
                        {item.spiceLevel && (
                          <View style={styles.spiceTag}>
                            <Ionicons name="flame-outline" size={12} color="#FF9800" />
                            <Text style={styles.spiceText}>{item.spiceLevel}</Text>
                          </View>
                        )}
                        {item.customizations && (
                          <View style={styles.customizationsList}>
                            {item.customizations.extras?.length > 0 && (
                              <Text style={styles.customizationDetail}>
                                Extras: {item.customizations.extras.join(', ')}
                              </Text>
                            )}
                            {item.customizations.sides?.length > 0 && (
                              <Text style={styles.customizationDetail}>
                                Sides: {item.customizations.sides.join(', ')}
                              </Text>
                            )}
                            {item.customizations.specialInstructions ? (
                              <Text style={styles.customizationDetail}>
                                Note: {item.customizations.specialInstructions}
                              </Text>
                            ) : null}
                          </View>
                        )}
                      </View>
                    </View>
                    <Text style={styles.detailItemPrice}>
                      {(item.totalPrice || item.price || 0)?.toLocaleString()} FCFA
                    </Text>
                  </View>
                ))}
              </View>
              
              <View style={styles.detailSection}>
                <Text style={styles.sectionLabel}>Payment Information</Text>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Payment Method</Text>
                  <Text style={styles.detailValue}>
                    {selectedOrder.paymentMethod === 'orange' ? '📱 Orange Money' : 
                     selectedOrder.paymentMethod === 'mtn' ? '📱 MTN Mobile Money' : 'N/A'}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Phone Number</Text>
                  <Text style={styles.detailValue}>+237 {selectedOrder.phoneNumber || 'N/A'}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Transaction ID</Text>
                  <Text style={styles.detailValue}>{selectedOrder.id}-PAY</Text>
                </View>
              </View>
              
              <View style={styles.detailSection}>
                <Text style={styles.sectionLabel}>Order Summary</Text>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Subtotal</Text>
                  <Text style={styles.detailValue}>{selectedOrder.total?.toLocaleString()} FCFA</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Delivery Fee</Text>
                  <Text style={styles.detailValue}>0 FCFA</Text>
                </View>
                <View style={[styles.detailRow, styles.totalRow2]}>
                  <Text style={styles.totalLabel2}>Total Amount</Text>
                  <Text style={styles.totalAmountValue}>{selectedOrder.total?.toLocaleString()} FCFA</Text>
                </View>
              </View>
              
              <View style={{ height: 40 }} />
            </ScrollView>
            
            <View style={styles.modalFooter}>
              <TouchableOpacity 
                style={styles.reorderBtn} 
                onPress={() => handleReorder(selectedOrder)}
              >
                <Ionicons name="refresh" size={18} color="#FFF" />
                <Text style={styles.reorderText}>Reorder</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.supportBtn}>
                <Ionicons name="chatbubble-ellipses-outline" size={18} color={COLORS.primary} />
                <Text style={styles.supportText}>Need Help?</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: COLORS.background 
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.textDark,
    marginBottom: 4,
  },
  headerCount: { 
    fontSize: 14, 
    color: COLORS.textGray 
  },
  listContent: { 
    paddingHorizontal: 16, 
    paddingBottom: 100,
    paddingTop: 8,
  },
  orderCard: { 
    backgroundColor: COLORS.white, 
    borderRadius: 20, 
    padding: 16, 
    marginBottom: 12, 
    ...Platform.select({ 
      ios: { 
        shadowColor: '#000', 
        shadowOffset: { width: 0, height: 2 }, 
        shadowOpacity: 0.06, 
        shadowRadius: 8 
      }, 
      android: { 
        elevation: 3 
      } 
    }) 
  },
  cardHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'flex-start', 
    marginBottom: 12 
  },
  orderIdRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 12 
  },
  iconContainer: { 
    width: 42, 
    height: 42, 
    borderRadius: 21, 
    backgroundColor: COLORS.secondary, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  orderId: { 
    fontSize: 16, 
    fontWeight: '700', 
    color: COLORS.textDark 
  },
  orderDate: { 
    fontSize: 12, 
    color: COLORS.textGray, 
    marginTop: 2 
  },
  statusBadge: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 10, 
    paddingVertical: 5, 
    borderRadius: 10, 
    gap: 5 
  },
  statusText: { 
    fontSize: 12, 
    fontWeight: '600' 
  },
  itemsPreview: { 
    backgroundColor: COLORS.background, 
    borderRadius: 12, 
    padding: 12, 
    marginBottom: 12 
  },
  previewItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingVertical: 3,
    gap: 6,
  },
  previewImage: {
    width: 28,
    height: 28,
    borderRadius: 6,
    resizeMode: 'cover',
  },
  placeholder: { 
    backgroundColor: COLORS.secondary, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  previewQuantity: { 
    fontSize: 13, 
    fontWeight: '600', 
    color: COLORS.textDark, 
    width: 25 
  },
  previewName: { 
    fontSize: 13, 
    color: COLORS.textDark, 
    flex: 1 
  },
  previewPrice: { 
    fontSize: 13, 
    fontWeight: '500', 
    color: COLORS.textGray 
  },
  moreItems: { 
    fontSize: 12, 
    color: COLORS.primary, 
    fontWeight: '500', 
    marginTop: 4, 
    textAlign: 'center' 
  },
  cardFooter: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingTop: 12, 
    borderTopWidth: 1, 
    borderTopColor: '#F0F0F0' 
  },
  paymentMethod: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 4 
  },
  paymentText: { 
    fontSize: 12, 
    color: COLORS.textGray 
  },
  totalRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 6 
  },
  totalLabel: { 
    fontSize: 14, 
    color: COLORS.textGray 
  },
  totalAmount: { 
    fontSize: 16, 
    fontWeight: '800', 
    color: COLORS.primary 
  },
  viewDetails: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: 4, 
    marginTop: 10, 
    paddingTop: 10, 
    borderTopWidth: 0.5, 
    borderTopColor: '#F0F0F0' 
  },
  viewDetailsText: { 
    fontSize: 13, 
    color: COLORS.primary, 
    fontWeight: '600' 
  },
  emptyContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    paddingHorizontal: 40 
  },
  emptyIconContainer: { 
    width: 100, 
    height: 100, 
    borderRadius: 50, 
    backgroundColor: COLORS.white, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 20 
  },
  emptyTitle: { 
    fontSize: 20, 
    fontWeight: '700', 
    color: COLORS.textDark, 
    marginBottom: 8 
  },
  emptySubtitle: { 
    fontSize: 14, 
    color: COLORS.textGray, 
    textAlign: 'center', 
    lineHeight: 20 
  },
  modalContainer: { 
    flex: 1, 
    backgroundColor: COLORS.background 
  },
  modalHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 16, 
    paddingTop: 16, 
    paddingBottom: 12, 
    backgroundColor: COLORS.white, 
    borderBottomWidth: 0.5, 
    borderBottomColor: 'rgba(0,0,0,0.1)' 
  },
  modalTitle: { 
    fontSize: 17, 
    fontWeight: '600', 
    color: COLORS.textDark 
  },
  modalContent: { 
    flex: 1, 
    padding: 16 
  },
  detailSection: { 
    backgroundColor: COLORS.white, 
    borderRadius: 16, 
    padding: 16, 
    marginBottom: 16 
  },
  detailHeaderRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 6 
  },
  detailOrderId: { 
    fontSize: 20, 
    fontWeight: '800', 
    color: COLORS.textDark 
  },
  detailStatusBadge: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 12, 
    gap: 6 
  },
  detailStatusText: { 
    fontSize: 13, 
    fontWeight: '600' 
  },
  detailDate: { 
    fontSize: 13, 
    color: COLORS.textGray 
  },
  sectionLabel: { 
    fontSize: 16, 
    fontWeight: '700', 
    color: COLORS.textDark, 
    marginBottom: 12 
  },
  detailItem: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'flex-start', 
    paddingVertical: 10, 
    borderBottomWidth: 1, 
    borderBottomColor: '#F0F0F0' 
  },
  detailItemLeft: { 
    flexDirection: 'row', 
    flex: 1, 
    gap: 10,
    alignItems: 'flex-start',
  },
  detailImage: {
    width: 40,
    height: 40,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  detailQuantity: { 
    fontSize: 15, 
    fontWeight: '700', 
    color: COLORS.primary, 
    width: 30 
  },
  detailItemName: { 
    fontSize: 15, 
    fontWeight: '600', 
    color: COLORS.textDark 
  },
  customizedTag: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 4, 
    marginTop: 4 
  },
  customizedText: { 
    fontSize: 11, 
    color: COLORS.primary, 
    fontWeight: '500' 
  },
  spiceTag: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 4, 
    marginTop: 4 
  },
  spiceText: { 
    fontSize: 11, 
    color: '#FF9800', 
    fontWeight: '500' 
  },
  customizationsList: { 
    marginTop: 6, 
    paddingLeft: 4 
  },
  customizationDetail: { 
    fontSize: 11, 
    color: COLORS.textGray, 
    marginTop: 2 
  },
  detailItemPrice: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: COLORS.textDark 
  },
  detailRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 8, 
    borderBottomWidth: 1, 
    borderBottomColor: '#F0F0F0' 
  },
  detailLabel: { 
    fontSize: 14, 
    color: COLORS.textGray 
  },
  detailValue: { 
    fontSize: 14, 
    fontWeight: '500', 
    color: COLORS.textDark 
  },
  totalRow2: { 
    borderBottomWidth: 0, 
    paddingTop: 12 
  },
  totalLabel2: { 
    fontSize: 16, 
    fontWeight: '700', 
    color: COLORS.textDark 
  },
  totalAmountValue: { 
    fontSize: 20, 
    fontWeight: '800', 
    color: COLORS.primary 
  },
  modalFooter: { 
    flexDirection: 'row', 
    padding: 16, 
    backgroundColor: COLORS.white, 
    borderTopWidth: 0.5, 
    borderTopColor: 'rgba(0,0,0,0.1)', 
    gap: 12 
  },
  reorderBtn: { 
    flex: 1, 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center', 
    gap: 8, 
    backgroundColor: COLORS.primary, 
    paddingVertical: 14, 
    borderRadius: 14 
  },
  reorderText: { 
    color: '#FFF', 
    fontSize: 15, 
    fontWeight: '700' 
  },
  supportBtn: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center', 
    gap: 8, 
    backgroundColor: COLORS.secondary, 
    paddingHorizontal: 20, 
    paddingVertical: 14, 
    borderRadius: 14 
  },
  supportText: { 
    color: COLORS.primary, 
    fontSize: 14, 
    fontWeight: '600' 
  },
});