import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState, useRef } from 'react';
import {
  Alert, Modal, Platform, ScrollView, StyleSheet, Text, TextInput,
  TouchableOpacity, View, ActivityIndicator, FlatList, KeyboardAvoidingView,
  Image
} from 'react-native';

const COLORS = {
  primary: '#E36E2B', secondary: '#F8F3EC', textDark: '#1A1A1A', textGray: '#8E8E93',
  background: '#F2F2F7', white: '#FFFFFF', success: '#2E7D32', delete: '#FF3B30',
};

interface CartItem {
  id: string;
  name: string;
  price: number;
  totalPrice?: number;
  quantity?: number;
  customized?: boolean;
  customizations?: any;
  spiceLevel?: string;
  type?: string;
  image?: any;
}

interface Order {
  id: string;
  items: CartItem[];
  total: number;
  paymentMethod: string;
  phoneNumber: string;
  status: string;
  date: string;
}

interface ChatMessage {
  id: string;
  text: string;
  sender: string;
  timestamp: string;
  edited: boolean;
}

const getImageSource = (item: CartItem) => {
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

export default function Orders() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeOrders, setActiveOrders] = useState<Order[]>([]);
  const [pastOrders, setPastOrders] = useState<Order[]>([]);
  const [showChatModal, setShowChatModal] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [editingMessage, setEditingMessage] = useState<ChatMessage | null>(null);
  const flatListRef = useRef<FlatList>(null);

  useFocusEffect(useCallback(() => { 
    loadCartItems(); 
    loadOrders(); 
    loadChatMessages(); 
  }, []));

  const loadCartItems = async () => { 
    try { 
      const c = await AsyncStorage.getItem('cart'); 
      console.log('Loaded cart:', c);
      setCartItems(c ? JSON.parse(c) : []); 
    } catch (e) {
      console.error('Error loading cart:', e);
    }
  };
  
  const loadOrders = async () => { 
    try { 
      const o = await AsyncStorage.getItem('orders'); 
      if (o) { 
        const all: Order[] = JSON.parse(o); 
        setActiveOrders(all.filter((x: Order) => x.status !== 'delivered')); 
        setPastOrders(all.filter((x: Order) => x.status === 'delivered')); 
      } else {
        setActiveOrders([]);
        setPastOrders([]);
      }
    } catch (e) {
      console.error('Error loading orders:', e);
    }
  };
  
  const loadChatMessages = async () => { 
    try { 
      const m = await AsyncStorage.getItem('chatMessages'); 
      if (m) { 
        setChatMessages(JSON.parse(m)); 
      } else { 
        const init: ChatMessage[] = [
          { id: '1', text: '👋 Welcome!', sender: 'support', timestamp: new Date().toISOString(), edited: false }, 
          { id: '2', text: 'How can we help?', sender: 'support', timestamp: new Date().toISOString(), edited: false }
        ]; 
        setChatMessages(init); 
        await AsyncStorage.setItem('chatMessages', JSON.stringify(init)); 
      } 
    } catch (e) {
      console.error('Error loading chat:', e);
    }
  };
  
  const saveMsgs = async (msgs: ChatMessage[]) => { 
    await AsyncStorage.setItem('chatMessages', JSON.stringify(msgs)); 
  };
  
  const createMsg = async (text: string, sender: string = 'user') => { 
    const m: ChatMessage = { 
      id: Date.now().toString(), 
      text, 
      sender, 
      timestamp: new Date().toISOString(), 
      edited: false 
    }; 
    const u = [...chatMessages, m]; 
    setChatMessages(u); 
    await saveMsgs(u); 
  };
  
  const updateMsg = async (id: string, txt: string) => { 
    const u = chatMessages.map(m => m.id === id ? { ...m, text: txt, edited: true } : m); 
    setChatMessages(u); 
    await saveMsgs(u); 
    setEditingMessage(null); 
    setNewMessage(''); 
  };
  
  const deleteMsg = async (id: string) => { 
    const u = chatMessages.filter(m => m.id !== id); 
    setChatMessages(u); 
    await saveMsgs(u); 
  };
  
  const clearMsgs = () => { 
    Alert.alert('Clear Chat', 'Delete all messages?', [
      { text: 'Cancel', style: 'cancel' }, 
      { text: 'Clear', style: 'destructive', onPress: async () => { 
        setChatMessages([]); 
        await AsyncStorage.removeItem('chatMessages'); 
      }}
    ]); 
  };
  
  const longPress = (m: ChatMessage) => { 
    Alert.alert('Message Options', m.text, [
      { text: 'Cancel', style: 'cancel' }, 
      { text: 'Edit', onPress: () => { 
        setEditingMessage(m); 
        setNewMessage(m.text); 
      }}, 
      { text: 'Delete', style: 'destructive', onPress: () => deleteMsg(m.id) }
    ]); 
  };
  
  const sendMsg = () => { 
    if (!newMessage.trim()) return; 
    if (editingMessage) { 
      updateMsg(editingMessage.id, newMessage.trim()); 
    } else { 
      createMsg(newMessage.trim(), 'user'); 
      setNewMessage(''); 
      setIsTyping(true); 
      setTimeout(async () => { 
        setIsTyping(false); 
        await createMsg(
          ['Thank you! 🍗', 'Processing your order!', 'Any questions?'][Math.floor(Math.random() * 3)], 
          'support'
        ); 
      }, 1500); 
    } 
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100); 
  };
  
  const openChat = () => { 
    setShowChatModal(true); 
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: false }), 300); 
  };
  
  const fmtTime = (ts: string) => { 
    try { 
      return new Date(ts).toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit', 
        hour12: true 
      }); 
    } catch { 
      return ''; 
    } 
  };
  
  const total = () => cartItems.reduce((t: number, i: CartItem) => t + (i.totalPrice || i.price || 0), 0);
  
  const removeItem = async (i: number) => { 
    const u = cartItems.filter((_, idx) => idx !== i); 
    setCartItems(u); 
    await AsyncStorage.setItem('cart', JSON.stringify(u)); 
  };
  
  const updateQty = async (i: number, c: number) => { 
    const u = [...cartItems]; 
    u[i].quantity = (u[i].quantity || 1) + c; 
    if (u[i].quantity < 1) u[i].quantity = 1; 
    u[i].totalPrice = (u[i].price || 0) * u[i].quantity; 
    setCartItems(u); 
    await AsyncStorage.setItem('cart', JSON.stringify(u)); 
  };
  
  const checkout = () => { 
    if (cartItems.length === 0) { 
      Alert.alert('Empty Cart', 'Add items first'); 
      return; 
    } 
    setShowCheckoutModal(false); 
    setShowPaymentModal(true); 
  };
  
  const pay = () => { 
    if (!phoneNumber || phoneNumber.length < 9) { 
      Alert.alert('Invalid Number', 'Enter valid phone number'); 
      return; 
    } 
    if (!selectedPayment) { 
      Alert.alert('Select Payment', 'Choose payment method'); 
      return; 
    } 
    setIsProcessing(true); 
    setTimeout(async () => { 
      try { 
        const order: Order = { 
          id: '#ECG-' + Math.floor(1000 + Math.random() * 9000), 
          items: [...cartItems], 
          total: total(), 
          paymentMethod: selectedPayment, 
          phoneNumber, 
          status: 'preparing', 
          date: new Date().toISOString() 
        }; 
        const o = await AsyncStorage.getItem('orders'); 
        const list: Order[] = o ? JSON.parse(o) : []; 
        list.unshift(order); 
        await AsyncStorage.setItem('orders', JSON.stringify(list)); 
        await AsyncStorage.removeItem('cart'); 
        await createMsg(`🎉 Order ${order.id} confirmed! Total: ${order.total.toLocaleString()} FCFA`, 'support'); 
        setCartItems([]); 
        setShowPaymentModal(false); 
        setPhoneNumber(''); 
        setSelectedPayment(null); 
        setIsProcessing(false); 
        setActiveOrders(prev => [order, ...prev]); 
        Alert.alert('Order Placed! 🎉', `Order ${order.id} confirmed!\nTotal: ${order.total.toLocaleString()} FCFA`); 
      } catch (e) { 
        console.error('Payment error:', e);
        setIsProcessing(false); 
        Alert.alert('Error', 'Payment failed. Please try again.');
      } 
    }, 2000); 
  };
  
  const statusColor = (s: string) => 
    s === 'preparing' ? '#FF9800' : 
    s === 'cooking' ? '#E36E2B' : 
    s === 'ready' ? '#2E7D32' : 
    '#8E8E93';

  return (
    <View style={styles.container}>
      <ScrollView style={styles.sv} showsVerticalScrollIndicator={false}>
        {cartItems.length > 0 ? (
          <View style={styles.card}>
            <Text style={styles.st}>🛒 Current Order</Text>
            {cartItems.map((item, i) => (
              <View key={i} style={styles.ci}>
                {getImageSource(item) ? (
                  <Image source={getImageSource(item)} style={styles.ciImage} />
                ) : (
                  <View style={[styles.ciImage, styles.placeholder]}>
                    <Ionicons name="restaurant" size={20} color={COLORS.primary} />
                  </View>
                )}
                <View style={{ flex: 1 }}>
                  <Text style={styles.in}>{item.name}</Text>
                  {item.customized && <Text style={styles.lbl}>✨ Customized</Text>}
                  {item.spiceLevel && <Text style={styles.lbl}>🌶️ {item.spiceLevel}</Text>}
                  <Text style={styles.pr}>{(item.totalPrice || item.price || 0)?.toLocaleString()} FCFA</Text>
                </View>
                <View style={styles.rw}>
                  <View style={styles.rw}>
                    <TouchableOpacity style={styles.qb} onPress={() => updateQty(i, -1)}>
                      <Ionicons name="remove" size={16} color={COLORS.primary} />
                    </TouchableOpacity>
                    <Text style={styles.qt}>{item.quantity || 1}</Text>
                    <TouchableOpacity style={styles.qb} onPress={() => updateQty(i, 1)}>
                      <Ionicons name="add" size={16} color={COLORS.primary} />
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity onPress={() => removeItem(i)} style={{ padding: 6 }}>
                    <Ionicons name="trash-outline" size={18} color="#FF3B30" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
            <View style={styles.tr}>
              <Text style={styles.tl}>Total:</Text>
              <Text style={styles.ta}>{total().toLocaleString()} FCFA</Text>
            </View>
            <TouchableOpacity style={styles.cb} onPress={() => setShowCheckoutModal(true)}>
              <Text style={styles.cbt}>Proceed to Checkout</Text>
              <Ionicons name="arrow-forward" size={20} color="#FFF" />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.ec}>
            <Ionicons name="cart-outline" size={60} color="#D1D1D6" />
            <Text style={styles.et}>Your cart is empty</Text>
            <Text style={styles.es}>Add items from the menu</Text>
          </View>
        )}
        
        {activeOrders.length > 0 && (
          <>
            <Text style={[styles.st, { marginTop: 30 }]}>📋 Active Orders</Text>
            {activeOrders.map((o, i) => (
              <View key={i} style={styles.card}>
                <View style={styles.oh}>
                  <View style={[styles.bdg, { backgroundColor: statusColor(o.status) + '20' }]}>
                    <View style={[styles.dot, { backgroundColor: statusColor(o.status) }]} />
                    <Text style={[styles.bt, { color: statusColor(o.status) }]}>{o.status}</Text>
                  </View>
                  <Text style={styles.oid}>{o.id}</Text>
                </View>
                {o.items.map((it, j) => (
                  <View key={j} style={styles.oi}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 }}>
                      {getImageSource(it) ? (
                        <Image source={getImageSource(it)} style={styles.oiImage} />
                      ) : (
                        <View style={[styles.oiImage, styles.placeholder]}>
                          <Ionicons name="restaurant" size={12} color={COLORS.primary} />
                        </View>
                      )}
                      <Text style={{ fontSize: 14 }}>{it.quantity || 1}x {it.name}</Text>
                    </View>
                    <Text style={{ fontSize: 14 }}>{(it.totalPrice || it.price || 0)?.toLocaleString()} FCFA</Text>
                  </View>
                ))}
                <View style={styles.pyr}>
                  <Text style={{ fontSize: 13 }}>
                    {o.paymentMethod === 'orange' ? '📱 Orange Money' : '📱 MTN MoMo'}
                  </Text>
                  <Text style={{ fontSize: 13, color: COLORS.textGray }}>{o.phoneNumber}</Text>
                </View>
                <View style={styles.tr}>
                  <Text style={{ fontSize: 15 }}>Total:</Text>
                  <Text style={{ fontSize: 18, fontWeight: '800', color: COLORS.primary }}>
                    {o.total.toLocaleString()} FCFA
                  </Text>
                </View>
                <TouchableOpacity style={styles.cnb} onPress={openChat}>
                  <Ionicons name="chatbubble-ellipses" size={16} color={COLORS.primary} />
                  <Text style={{ fontSize: 12, color: COLORS.primary, fontWeight: '600' }}>Contact Support</Text>
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}
        
        {pastOrders.length > 0 && (
          <>
            <Text style={[styles.st, { marginTop: 30 }]}>📜 Past Orders</Text>
            {pastOrders.map((o, i) => (
              <TouchableOpacity key={i} style={styles.pc}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontWeight: '600' }}>{o.id}</Text>
                  <Text style={{ fontSize: 12, color: COLORS.textGray }}>
                    {new Date(o.date).toLocaleDateString()}
                  </Text>
                </View>
                <Text style={{ color: '#555', marginVertical: 4 }}>
                  {o.items.length} items • {o.total.toLocaleString()} FCFA
                </Text>
                <View style={styles.db}>
                  <Ionicons name="checkmark-circle" size={14} color={COLORS.success} />
                  <Text style={{ color: COLORS.success, fontSize: 12 }}>Delivered</Text>
                </View>
              </TouchableOpacity>
            ))}
          </>
        )}
        <View style={{ height: 100 }} />
      </ScrollView>
      
      <TouchableOpacity style={styles.fb} onPress={openChat}>
        <Ionicons name="chatbubble-ellipses" size={28} color="#FFF" />
      </TouchableOpacity>
      
      <Modal visible={showChatModal} animationType="slide" onRequestClose={() => setShowChatModal(false)}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.ch}>
            <TouchableOpacity onPress={() => { 
              setShowChatModal(false); 
              setEditingMessage(null); 
              setNewMessage(''); 
            }}>
              <Ionicons name="chevron-back" size={24} color={COLORS.textDark} />
            </TouchableOpacity>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={styles.av}>
                <Ionicons name="person" size={20} color="#FFF" />
              </View>
              <View>
                <Text style={{ fontWeight: '600' }}>E-Chicken Support</Text>
                <Text style={{ fontSize: 12, color: COLORS.success }}>🟢 Online</Text>
              </View>
            </View>
            <TouchableOpacity onPress={clearMsgs}>
              <Ionicons name="trash-outline" size={22} color={COLORS.delete} />
            </TouchableOpacity>
          </View>
          <FlatList 
            ref={flatListRef} 
            data={chatMessages} 
            keyExtractor={item => item.id} 
            style={{ flex: 1, backgroundColor: COLORS.white }} 
            contentContainerStyle={{ padding: 16 }} 
            onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })} 
            renderItem={({ item }) => (
              <TouchableOpacity 
                onLongPress={() => longPress(item)} 
                style={[styles.bb, item.sender === 'user' ? styles.ub : styles.sb]}
              >
                <Text style={[styles.mt, item.sender === 'user' ? { color: '#FFF' } : { color: COLORS.textDark }]}>
                  {item.text}
                </Text>
                <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 4, marginTop: 4 }}>
                  {item.edited && <Text style={{ fontSize: 10, color: COLORS.textGray, fontStyle: 'italic' }}>(edited)</Text>}
                  <Text style={[styles.tt, item.sender === 'user' ? { color: 'rgba(255,255,255,0.7)' } : { color: COLORS.textGray }]}>
                    {fmtTime(item.timestamp)}
                  </Text>
                </View>
              </TouchableOpacity>
            )} 
            ListFooterComponent={isTyping ? <View style={styles.tyr}><View style={styles.tyd} /><View style={styles.tyd} /><View style={styles.tyd} /></View> : null} 
          />
          {editingMessage && (
            <View style={styles.eb}>
              <Ionicons name="pencil" size={16} color={COLORS.primary} />
              <Text style={{ flex: 1, fontSize: 13 }}>Editing message</Text>
              <TouchableOpacity onPress={() => { setEditingMessage(null); setNewMessage(''); }}>
                <Ionicons name="close-circle" size={20} color={COLORS.textGray} />
              </TouchableOpacity>
            </View>
          )}
          <View style={styles.ir}>
            <TextInput 
              style={styles.inp} 
              placeholder="Type a message..." 
              placeholderTextColor={COLORS.textGray} 
              value={newMessage} 
              onChangeText={setNewMessage} 
              multiline 
              maxLength={500} 
            />
            <TouchableOpacity 
              style={[styles.sb2, !newMessage.trim() && { backgroundColor: COLORS.secondary }]} 
              onPress={sendMsg} 
              disabled={!newMessage.trim()}
            >
              <Ionicons 
                name={editingMessage ? "checkmark" : "send"} 
                size={20} 
                color={newMessage.trim() ? '#FFF' : COLORS.textGray} 
              />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
      
      <Modal visible={showCheckoutModal} animationType="slide" transparent onRequestClose={() => setShowCheckoutModal(false)}>
        <View style={styles.ov}>
          <View style={styles.bs}>
            <Text style={{ fontSize: 20, fontWeight: '700', textAlign: 'center', marginBottom: 20 }}>Order Summary</Text>
            <ScrollView style={{ maxHeight: 200 }}>
              {cartItems.map((item, i) => (
                <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' }}>
                  <Text style={{ fontSize: 14 }}>{item.name} x{item.quantity || 1}</Text>
                  <Text style={{ fontSize: 14, fontWeight: '600' }}>{(item.totalPrice || item.price || 0)?.toLocaleString()} FCFA</Text>
                </View>
              ))}
            </ScrollView>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 16 }}>
              <Text style={{ fontSize: 16, fontWeight: '600' }}>Total</Text>
              <Text style={{ fontSize: 22, fontWeight: '800', color: COLORS.primary }}>{total().toLocaleString()} FCFA</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowCheckoutModal(false)}>
                <Text style={{ fontSize: 15, color: COLORS.textGray, fontWeight: '600' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmBtn} onPress={checkout}>
                <Text style={{ color: '#FFF', fontSize: 15, fontWeight: '700' }}>Pay Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      
      <Modal visible={showPaymentModal} animationType="slide" onRequestClose={() => setShowPaymentModal(false)}>
        <View style={{ flex: 1, backgroundColor: COLORS.background }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: COLORS.white }}>
            <TouchableOpacity onPress={() => setShowPaymentModal(false)}>
              <Ionicons name="close" size={24} color={COLORS.textDark} />
            </TouchableOpacity>
            <Text style={{ fontSize: 17, fontWeight: '600' }}>Mobile Money Payment</Text>
            <View style={{ width: 24 }} />
          </View>
          <ScrollView style={{ padding: 20 }}>
            <Text style={{ fontSize: 28, fontWeight: '800', color: COLORS.primary, textAlign: 'center', marginBottom: 30 }}>
              {total().toLocaleString()} FCFA
            </Text>
            <Text style={{ fontSize: 15, fontWeight: '600', marginBottom: 12 }}>Select Payment Method</Text>
            <TouchableOpacity 
              style={[styles.po, selectedPayment === 'orange' && styles.poa]} 
              onPress={() => setSelectedPayment('orange')}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                <View style={[styles.pi, { backgroundColor: '#FF6600' }]}>
                  <Text style={{ color: '#FFF', fontWeight: '800', fontSize: 14 }}>OM</Text>
                </View>
                <View>
                  <Text style={{ fontSize: 16, fontWeight: '600' }}>Orange Money</Text>
                  <Text style={{ fontSize: 12, color: COLORS.textGray }}>Pay with Orange Money</Text>
                </View>
              </View>
              {selectedPayment === 'orange' && <Ionicons name="checkmark-circle" size={24} color="#FF6600" />}
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.po, selectedPayment === 'mtn' && styles.poa]} 
              onPress={() => setSelectedPayment('mtn')}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                <View style={[styles.pi, { backgroundColor: '#FFCC00' }]}>
                  <Text style={{ color: '#000', fontWeight: '800', fontSize: 14 }}>MoMo</Text>
                </View>
                <View>
                  <Text style={{ fontSize: 16, fontWeight: '600' }}>MTN Mobile Money</Text>
                  <Text style={{ fontSize: 12, color: COLORS.textGray }}>Pay with MTN MoMo</Text>
                </View>
              </View>
              {selectedPayment === 'mtn' && <Ionicons name="checkmark-circle" size={24} color="#FFCC00" />}
            </TouchableOpacity>
            <Text style={{ fontSize: 15, fontWeight: '600', marginBottom: 12, marginTop: 20 }}>Phone Number</Text>
            <View style={{ flexDirection: 'row', backgroundColor: COLORS.white, borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: '#E5E5EA' }}>
              <Text style={{ padding: 14, fontWeight: '600', backgroundColor: COLORS.secondary }}>+237</Text>
              <TextInput 
                style={{ flex: 1, padding: 14, fontSize: 15 }} 
                placeholder="6XX XXX XXX" 
                keyboardType="phone-pad" 
                maxLength={9} 
                value={phoneNumber} 
                onChangeText={setPhoneNumber} 
              />
            </View>
            <TouchableOpacity 
              style={[styles.pnb, isProcessing && { opacity: 0.6 }]} 
              onPress={pay} 
              disabled={isProcessing}
            >
              {isProcessing ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={{ color: '#FFF', fontSize: 16, fontWeight: '700' }}>
                    Pay {total().toLocaleString()} FCFA
                  </Text>
                  <Ionicons name="lock-closed" size={18} color="#FFF" />
                </View>
              )}
            </TouchableOpacity>
            <Text style={{ textAlign: 'center', color: COLORS.textGray, fontSize: 12, marginTop: 16 }}>
              🔒 Secured by {selectedPayment === 'orange' ? 'Orange Money' : selectedPayment === 'mtn' ? 'MTN MoMo' : 'Mobile Money'}
            </Text>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  sv: { flex: 1, paddingHorizontal: 16 },
  card: { backgroundColor: COLORS.white, borderRadius: 20, padding: 16, marginBottom: 16, ...Platform.select({ ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8 }, android: { elevation: 3 } }) },
  st: { fontSize: 18, fontWeight: '700', color: COLORS.textDark, marginBottom: 12 },
  ci: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  ciImage: { width: 60, height: 60, borderRadius: 12, marginRight: 12, resizeMode: 'cover' },
  placeholder: { backgroundColor: COLORS.secondary, justifyContent: 'center', alignItems: 'center' },
  in: { fontSize: 15, fontWeight: '600', color: COLORS.textDark },
  lbl: { fontSize: 11, color: COLORS.primary, marginTop: 2 },
  pr: { fontSize: 14, fontWeight: '700', color: COLORS.primary, marginTop: 4 },
  rw: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qb: { width: 28, height: 28, borderRadius: 14, backgroundColor: COLORS.secondary, justifyContent: 'center', alignItems: 'center' },
  qt: { fontSize: 14, fontWeight: '600', color: COLORS.textDark },
  tr: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderTopWidth: 1, borderTopColor: '#F0F0F0', marginTop: 8 },
  tl: { fontSize: 16, fontWeight: '600', color: COLORS.textDark },
  ta: { fontSize: 20, fontWeight: '800', color: COLORS.primary },
  cb: { backgroundColor: COLORS.primary, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, paddingVertical: 16, borderRadius: 16, marginTop: 8 },
  cbt: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  ec: { alignItems: 'center', paddingVertical: 60 },
  et: { fontSize: 18, fontWeight: '600', color: COLORS.textGray, marginTop: 16 },
  es: { fontSize: 14, color: '#C7C7CC', marginTop: 4 },
  oh: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  bdg: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  bt: { fontSize: 12, fontWeight: '600', textTransform: 'capitalize' },
  oid: { fontSize: 12, color: COLORS.textGray, fontWeight: '500' },
  oi: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 4 },
  oiImage: { width: 30, height: 30, borderRadius: 6, resizeMode: 'cover' },
  pyr: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: COLORS.secondary, padding: 10, borderRadius: 10, marginVertical: 12 },
  cnb: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: COLORS.secondary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, alignSelf: 'flex-end', marginTop: 8 },
  pc: { backgroundColor: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 10 },
  db: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#E8F5E9', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10, alignSelf: 'flex-start' },
  fb: { position: 'absolute', bottom: 20, right: 20, width: 60, height: 60, borderRadius: 30, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', zIndex: 100, ...Platform.select({ ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 }, android: { elevation: 8 } }) },
  ch: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 60, paddingBottom: 12, backgroundColor: COLORS.white, borderBottomWidth: 0.5, borderBottomColor: 'rgba(0,0,0,0.1)' },
  av: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center' },
  bb: { maxWidth: '85%', padding: 12, borderRadius: 18, marginBottom: 8 },
  ub: { backgroundColor: COLORS.primary, alignSelf: 'flex-end', borderBottomRightRadius: 4 },
  sb: { backgroundColor: COLORS.secondary, alignSelf: 'flex-start', borderBottomLeftRadius: 4 },
  mt: { fontSize: 15, lineHeight: 20 },
  tt: { fontSize: 10 },
  tyr: { flexDirection: 'row', gap: 4, padding: 12, alignSelf: 'flex-start', backgroundColor: COLORS.secondary, borderRadius: 18, marginBottom: 8 },
  tyd: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.textGray },
  eb: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingVertical: 10, backgroundColor: '#FFF9C4' },
  ir: { flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: 12, paddingVertical: 8, backgroundColor: COLORS.white, borderTopWidth: 0.5, borderTopColor: 'rgba(0,0,0,0.1)', gap: 8 },
  inp: { flex: 1, backgroundColor: COLORS.background, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, fontSize: 15, maxHeight: 100, color: COLORS.textDark },
  sb2: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center' },
  ov: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  bs: { backgroundColor: COLORS.white, borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 24, maxHeight: '70%' },
  cancelBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, backgroundColor: COLORS.secondary, alignItems: 'center' },
  confirmBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, backgroundColor: COLORS.primary, alignItems: 'center' },
  po: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.white, padding: 16, borderRadius: 16, marginBottom: 10, borderWidth: 2, borderColor: 'transparent' },
  poa: { borderColor: COLORS.primary },
  pi: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  pnb: { backgroundColor: COLORS.primary, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 16, borderRadius: 16, marginTop: 24 },
});