import { Ionicons } from '@expo/vector-icons';
import React, { useState, useRef } from 'react';
import {
  Alert, Modal, Platform, ScrollView, StyleSheet, Text, TextInput,
  TouchableOpacity, View, ActivityIndicator, FlatList, KeyboardAvoidingView,
  Image
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';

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
  const { theme } = useTheme();
  const { colors, dark: isDark } = theme;
  
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeOrders, setActiveOrders] = useState<Order[]>([]);
  const [pastOrders, setPastOrders] = useState<Order[]>([]);
  const [showChatModal, setShowChatModal] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: '1', text: '👋 Welcome!', sender: 'support', timestamp: new Date().toISOString(), edited: false },
    { id: '2', text: 'How can we help?', sender: 'support', timestamp: new Date().toISOString(), edited: false }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [editingMessage, setEditingMessage] = useState<ChatMessage | null>(null);
  const flatListRef = useRef<FlatList>(null);
  
  const createMsg = (text: string, sender: string = 'user') => { 
    const m: ChatMessage = { 
      id: Date.now().toString(), 
      text, 
      sender, 
      timestamp: new Date().toISOString(), 
      edited: false 
    }; 
    setChatMessages(prev => [...prev, m]); 
  };
  
  const updateMsg = (id: string, txt: string) => { 
    setChatMessages(prev => prev.map(m => m.id === id ? { ...m, text: txt, edited: true } : m)); 
    setEditingMessage(null); 
    setNewMessage(''); 
  };
  
  const deleteMsg = (id: string) => { 
    setChatMessages(prev => prev.filter(m => m.id !== id)); 
  };
  
  const clearMsgs = () => { 
    Alert.alert('Clear Chat', 'Delete all messages?', [
      { text: 'Cancel', style: 'cancel' }, 
      { text: 'Clear', style: 'destructive', onPress: () => { 
        setChatMessages([]); 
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
      setTimeout(() => { 
        setIsTyping(false); 
        createMsg(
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
  
  const removeItem = (i: number) => { 
    setCartItems(prev => prev.filter((_, idx) => idx !== i)); 
  };
  
  const updateQty = (i: number, c: number) => { 
    setCartItems(prev => {
      const updated = [...prev];
      updated[i].quantity = (updated[i].quantity || 1) + c; 
      if (updated[i].quantity! < 1) updated[i].quantity = 1; 
      updated[i].totalPrice = (updated[i].price || 0) * updated[i].quantity!; 
      return updated;
    });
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
    setTimeout(() => { 
      const order: Order = { 
        id: '#ECG-' + Math.floor(1000 + Math.random() * 9000), 
        items: [...cartItems], 
        total: total(), 
        paymentMethod: selectedPayment, 
        phoneNumber, 
        status: 'preparing', 
        date: new Date().toISOString() 
      }; 
      
      createMsg(`🎉 Order ${order.id} confirmed! Total: ${order.total.toLocaleString()} FCFA`, 'support'); 
      setCartItems([]); 
      setShowPaymentModal(false); 
      setPhoneNumber(''); 
      setSelectedPayment(null); 
      setIsProcessing(false); 
      setActiveOrders(prev => [order, ...prev]); 
      Alert.alert('Order Placed! 🎉', `Order ${order.id} confirmed!\nTotal: ${order.total.toLocaleString()} FCFA`); 
    }, 2000); 
  };
  
  const statusColor = (s: string) => 
    s === 'preparing' ? colors.pending : 
    s === 'cooking' ? colors.primary : 
    s === 'ready' ? colors.success : 
    colors.textGray;

  const dynamicStyles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    sv: { flex: 1, paddingHorizontal: 16 },
    card: { 
      backgroundColor: colors.card, 
      borderRadius: 20, 
      padding: 16, 
      marginBottom: 16, 
      ...Platform.select({ 
        ios: { shadowColor: colors.shadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: isDark ? 0.3 : 0.06, shadowRadius: 8 }, 
        android: { elevation: isDark ? 4 : 3 } 
      }) 
    },
    st: { fontSize: 18, fontWeight: '700', color: colors.textDark, marginBottom: 12 },
    ci: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
    ciImage: { width: 60, height: 60, borderRadius: 12, marginRight: 12, resizeMode: 'cover' },
    placeholder: { backgroundColor: colors.secondary, justifyContent: 'center', alignItems: 'center' },
    in: { fontSize: 15, fontWeight: '600', color: colors.textDark },
    lbl: { fontSize: 11, color: colors.primary, marginTop: 2 },
    pr: { fontSize: 14, fontWeight: '700', color: colors.primary, marginTop: 4 },
    rw: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    qb: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.secondary, justifyContent: 'center', alignItems: 'center' },
    qt: { fontSize: 14, fontWeight: '600', color: colors.textDark },
    tr: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderTopWidth: 1, borderTopColor: colors.border, marginTop: 8 },
    tl: { fontSize: 16, fontWeight: '600', color: colors.textDark },
    ta: { fontSize: 20, fontWeight: '800', color: colors.primary },
    cb: { backgroundColor: colors.primary, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, paddingVertical: 16, borderRadius: 16, marginTop: 8 },
    cbt: { color: '#FFF', fontSize: 16, fontWeight: '700' },
    ec: { alignItems: 'center', paddingVertical: 60 },
    et: { fontSize: 18, fontWeight: '600', color: colors.textGray, marginTop: 16 },
    es: { fontSize: 14, color: colors.placeholder, marginTop: 4 },
    oh: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
    bdg: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, gap: 6 },
    dot: { width: 8, height: 8, borderRadius: 4 },
    bt: { fontSize: 12, fontWeight: '600', textTransform: 'capitalize' },
    oid: { fontSize: 12, color: colors.textGray, fontWeight: '500' },
    oi: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 4 },
    oiImage: { width: 30, height: 30, borderRadius: 6, resizeMode: 'cover' },
    pyr: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: colors.secondary, padding: 10, borderRadius: 10, marginVertical: 12 },
    cnb: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.secondary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, alignSelf: 'flex-end', marginTop: 8 },
    pc: { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginBottom: 10 },
    db: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: isDark ? '#1B3D1F' : '#E8F5E9', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10, alignSelf: 'flex-start' },
    fb: { 
      position: 'absolute', 
      bottom: 20, 
      right: 20, 
      width: 60, 
      height: 60, 
      borderRadius: 30, 
      backgroundColor: colors.primary, 
      justifyContent: 'center', 
      alignItems: 'center', 
      zIndex: 100, 
      ...Platform.select({ 
        ios: { shadowColor: colors.shadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: isDark ? 0.5 : 0.3, shadowRadius: 8 }, 
        android: { elevation: 8 } 
      }) 
    },
    ch: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 60, paddingBottom: 12, backgroundColor: colors.card, borderBottomWidth: 0.5, borderBottomColor: colors.border },
    av: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center' },
    bb: { maxWidth: '85%', padding: 12, borderRadius: 18, marginBottom: 8 },
    ub: { backgroundColor: colors.primary, alignSelf: 'flex-end', borderBottomRightRadius: 4 },
    sb: { backgroundColor: colors.secondary, alignSelf: 'flex-start', borderBottomLeftRadius: 4 },
    mt: { fontSize: 15, lineHeight: 20 },
    tt: { fontSize: 10 },
    tyr: { flexDirection: 'row', gap: 4, padding: 12, alignSelf: 'flex-start', backgroundColor: colors.secondary, borderRadius: 18, marginBottom: 8 },
    tyd: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.textGray },
    eb: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingVertical: 10, backgroundColor: isDark ? '#3D3520' : '#FFF9C4' },
    ir: { flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: 12, paddingVertical: 8, backgroundColor: colors.card, borderTopWidth: 0.5, borderTopColor: colors.border, gap: 8 },
    inp: { flex: 1, backgroundColor: colors.background, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, fontSize: 15, maxHeight: 100, color: colors.textDark },
    sb2: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center' },
    ov: { flex: 1, backgroundColor: colors.overlay, justifyContent: 'flex-end' },
    bs: { backgroundColor: colors.card, borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 24, maxHeight: '70%' },
    cancelBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, backgroundColor: colors.secondary, alignItems: 'center' },
    confirmBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, backgroundColor: colors.primary, alignItems: 'center' },
    po: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.card, padding: 16, borderRadius: 16, marginBottom: 10, borderWidth: 2, borderColor: 'transparent' },
    poa: { borderColor: colors.primary },
    pi: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    pnb: { backgroundColor: colors.primary, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 16, borderRadius: 16, marginTop: 24 },
  });

  return (
    <View style={dynamicStyles.container}>
      <ScrollView style={dynamicStyles.sv} showsVerticalScrollIndicator={false}>
        {cartItems.length > 0 ? (
          <View style={dynamicStyles.card}>
            <Text style={dynamicStyles.st}>🛒 Current Order</Text>
            {cartItems.map((item, i) => (
              <View key={i} style={dynamicStyles.ci}>
                {getImageSource(item) ? (
                  <Image source={getImageSource(item)} style={dynamicStyles.ciImage} />
                ) : (
                  <View style={[dynamicStyles.ciImage, dynamicStyles.placeholder]}>
                    <Ionicons name="restaurant" size={20} color={colors.primary} />
                  </View>
                )}
                <View style={{ flex: 1 }}>
                  <Text style={dynamicStyles.in}>{item.name}</Text>
                  {item.customized && <Text style={dynamicStyles.lbl}>✨ Customized</Text>}
                  {item.spiceLevel && <Text style={dynamicStyles.lbl}>🌶️ {item.spiceLevel}</Text>}
                  <Text style={dynamicStyles.pr}>{(item.totalPrice || item.price || 0)?.toLocaleString()} FCFA</Text>
                </View>
                <View style={dynamicStyles.rw}>
                  <View style={dynamicStyles.rw}>
                    <TouchableOpacity style={dynamicStyles.qb} onPress={() => updateQty(i, -1)}>
                      <Ionicons name="remove" size={16} color={colors.primary} />
                    </TouchableOpacity>
                    <Text style={dynamicStyles.qt}>{item.quantity || 1}</Text>
                    <TouchableOpacity style={dynamicStyles.qb} onPress={() => updateQty(i, 1)}>
                      <Ionicons name="add" size={16} color={colors.primary} />
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity onPress={() => removeItem(i)} style={{ padding: 6 }}>
                    <Ionicons name="trash-outline" size={18} color={colors.delete} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
            <View style={dynamicStyles.tr}>
              <Text style={dynamicStyles.tl}>Total:</Text>
              <Text style={dynamicStyles.ta}>{total().toLocaleString()} FCFA</Text>
            </View>
            <TouchableOpacity style={dynamicStyles.cb} onPress={() => setShowCheckoutModal(true)}>
              <Text style={dynamicStyles.cbt}>Proceed to Checkout</Text>
              <Ionicons name="arrow-forward" size={20} color="#FFF" />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={dynamicStyles.ec}>
            <Ionicons name="cart-outline" size={60} color={colors.placeholder} />
            <Text style={dynamicStyles.et}>Your cart is empty</Text>
            <Text style={dynamicStyles.es}>Add items from the menu</Text>
          </View>
        )}
        
        {activeOrders.length > 0 && (
          <>
            <Text style={[dynamicStyles.st, { marginTop: 30 }]}>📋 Active Orders</Text>
            {activeOrders.map((o, i) => (
              <View key={i} style={dynamicStyles.card}>
                <View style={dynamicStyles.oh}>
                  <View style={[dynamicStyles.bdg, { backgroundColor: statusColor(o.status) + '20' }]}>
                    <View style={[dynamicStyles.dot, { backgroundColor: statusColor(o.status) }]} />
                    <Text style={[dynamicStyles.bt, { color: statusColor(o.status) }]}>{o.status}</Text>
                  </View>
                  <Text style={dynamicStyles.oid}>{o.id}</Text>
                </View>
                {o.items.map((it, j) => (
                  <View key={j} style={dynamicStyles.oi}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 }}>
                      {getImageSource(it) ? (
                        <Image source={getImageSource(it)} style={dynamicStyles.oiImage} />
                      ) : (
                        <View style={[dynamicStyles.oiImage, dynamicStyles.placeholder]}>
                          <Ionicons name="restaurant" size={12} color={colors.primary} />
                        </View>
                      )}
                      <Text style={{ fontSize: 14, color: colors.textDark }}>{it.quantity || 1}x {it.name}</Text>
                    </View>
                    <Text style={{ fontSize: 14, color: colors.textDark }}>{(it.totalPrice || it.price || 0)?.toLocaleString()} FCFA</Text>
                  </View>
                ))}
                <View style={dynamicStyles.pyr}>
                  <Text style={{ fontSize: 13, color: colors.textDark }}>
                    {o.paymentMethod === 'orange' ? '📱 Orange Money' : '📱 MTN MoMo'}
                  </Text>
                  <Text style={{ fontSize: 13, color: colors.textGray }}>{o.phoneNumber}</Text>
                </View>
                <View style={dynamicStyles.tr}>
                  <Text style={{ fontSize: 15, color: colors.textDark }}>Total:</Text>
                  <Text style={{ fontSize: 18, fontWeight: '800', color: colors.primary }}>
                    {o.total.toLocaleString()} FCFA
                  </Text>
                </View>
                <TouchableOpacity style={dynamicStyles.cnb} onPress={openChat}>
                  <Ionicons name="chatbubble-ellipses" size={16} color={colors.primary} />
                  <Text style={{ fontSize: 12, color: colors.primary, fontWeight: '600' }}>Contact Support</Text>
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}
        
        {pastOrders.length > 0 && (
          <>
            <Text style={[dynamicStyles.st, { marginTop: 30 }]}>📜 Past Orders</Text>
            {pastOrders.map((o, i) => (
              <TouchableOpacity key={i} style={dynamicStyles.pc}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontWeight: '600', color: colors.textDark }}>{o.id}</Text>
                  <Text style={{ fontSize: 12, color: colors.textGray }}>
                    {new Date(o.date).toLocaleDateString()}
                  </Text>
                </View>
                <Text style={{ color: colors.textGray, marginVertical: 4 }}>
                  {o.items.length} items • {o.total.toLocaleString()} FCFA
                </Text>
                <View style={dynamicStyles.db}>
                  <Ionicons name="checkmark-circle" size={14} color={colors.success} />
                  <Text style={{ color: colors.success, fontSize: 12 }}>Delivered</Text>
                </View>
              </TouchableOpacity>
            ))}
          </>
        )}
        <View style={{ height: 100 }} />
      </ScrollView>
      
      <TouchableOpacity style={dynamicStyles.fb} onPress={openChat}>
        <Ionicons name="chatbubble-ellipses" size={28} color="#FFF" />
      </TouchableOpacity>
      
      <Modal visible={showChatModal} animationType="slide" onRequestClose={() => setShowChatModal(false)}>
        <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.background }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={dynamicStyles.ch}>
            <TouchableOpacity onPress={() => { 
              setShowChatModal(false); 
              setEditingMessage(null); 
              setNewMessage(''); 
            }}>
              <Ionicons name="chevron-back" size={24} color={colors.textDark} />
            </TouchableOpacity>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={dynamicStyles.av}>
                <Ionicons name="person" size={20} color="#FFF" />
              </View>
              <View>
                <Text style={{ fontWeight: '600', color: colors.textDark }}>E-Chicken Support</Text>
                <Text style={{ fontSize: 12, color: colors.success }}>🟢 Online</Text>
              </View>
            </View>
            <TouchableOpacity onPress={clearMsgs}>
              <Ionicons name="trash-outline" size={22} color={colors.delete} />
            </TouchableOpacity>
          </View>
          <FlatList 
            ref={flatListRef} 
            data={chatMessages} 
            keyExtractor={item => item.id} 
            style={{ flex: 1, backgroundColor: colors.card }} 
            contentContainerStyle={{ padding: 16 }} 
            onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })} 
            renderItem={({ item }) => (
              <TouchableOpacity 
                onLongPress={() => longPress(item)} 
                style={[dynamicStyles.bb, item.sender === 'user' ? dynamicStyles.ub : dynamicStyles.sb]}
              >
                <Text style={[dynamicStyles.mt, item.sender === 'user' ? { color: '#FFF' } : { color: colors.textDark }]}>
                  {item.text}
                </Text>
                <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 4, marginTop: 4 }}>
                  {item.edited && <Text style={{ fontSize: 10, color: colors.textGray, fontStyle: 'italic' }}>(edited)</Text>}
                  <Text style={[dynamicStyles.tt, item.sender === 'user' ? { color: 'rgba(255,255,255,0.7)' } : { color: colors.textGray }]}>
                    {fmtTime(item.timestamp)}
                  </Text>
                </View>
              </TouchableOpacity>
            )} 
            ListFooterComponent={isTyping ? <View style={dynamicStyles.tyr}><View style={dynamicStyles.tyd} /><View style={dynamicStyles.tyd} /><View style={dynamicStyles.tyd} /></View> : null} 
          />
          {editingMessage && (
            <View style={dynamicStyles.eb}>
              <Ionicons name="pencil" size={16} color={colors.primary} />
              <Text style={{ flex: 1, fontSize: 13, color: colors.textDark }}>Editing message</Text>
              <TouchableOpacity onPress={() => { setEditingMessage(null); setNewMessage(''); }}>
                <Ionicons name="close-circle" size={20} color={colors.textGray} />
              </TouchableOpacity>
            </View>
          )}
          <View style={dynamicStyles.ir}>
            <TextInput 
              style={dynamicStyles.inp} 
              placeholder="Type a message..." 
              placeholderTextColor={colors.placeholder} 
              value={newMessage} 
              onChangeText={setNewMessage} 
              multiline 
              maxLength={500} 
            />
            <TouchableOpacity 
              style={[dynamicStyles.sb2, !newMessage.trim() && { backgroundColor: colors.secondary }]} 
              onPress={sendMsg} 
              disabled={!newMessage.trim()}
            >
              <Ionicons 
                name={editingMessage ? "checkmark" : "send"} 
                size={20} 
                color={newMessage.trim() ? '#FFF' : colors.textGray} 
              />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
      
      <Modal visible={showCheckoutModal} animationType="slide" transparent onRequestClose={() => setShowCheckoutModal(false)}>
        <View style={dynamicStyles.ov}>
          <View style={dynamicStyles.bs}>
            <Text style={{ fontSize: 20, fontWeight: '700', textAlign: 'center', marginBottom: 20, color: colors.textDark }}>Order Summary</Text>
            <ScrollView style={{ maxHeight: 200 }}>
              {cartItems.map((item, i) => (
                <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border }}>
                  <Text style={{ fontSize: 14, color: colors.textDark }}>{item.name} x{item.quantity || 1}</Text>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: colors.textDark }}>{(item.totalPrice || item.price || 0)?.toLocaleString()} FCFA</Text>
                </View>
              ))}
            </ScrollView>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 16 }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: colors.textDark }}>Total</Text>
              <Text style={{ fontSize: 22, fontWeight: '800', color: colors.primary }}>{total().toLocaleString()} FCFA</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <TouchableOpacity style={dynamicStyles.cancelBtn} onPress={() => setShowCheckoutModal(false)}>
                <Text style={{ fontSize: 15, color: colors.textGray, fontWeight: '600' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={dynamicStyles.confirmBtn} onPress={checkout}>
                <Text style={{ color: '#FFF', fontSize: 15, fontWeight: '700' }}>Pay Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      
      <Modal visible={showPaymentModal} animationType="slide" onRequestClose={() => setShowPaymentModal(false)}>
        <View style={{ flex: 1, backgroundColor: colors.background }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border }}>
            <TouchableOpacity onPress={() => setShowPaymentModal(false)}>
              <Ionicons name="close" size={24} color={colors.textDark} />
            </TouchableOpacity>
            <Text style={{ fontSize: 17, fontWeight: '600', color: colors.textDark }}>Mobile Money Payment</Text>
            <View style={{ width: 24 }} />
          </View>
          <ScrollView style={{ padding: 20 }}>
            <Text style={{ fontSize: 28, fontWeight: '800', color: colors.primary, textAlign: 'center', marginBottom: 30 }}>
              {total().toLocaleString()} FCFA
            </Text>
            <Text style={{ fontSize: 15, fontWeight: '600', marginBottom: 12, color: colors.textDark }}>Select Payment Method</Text>
            <TouchableOpacity 
              style={[dynamicStyles.po, selectedPayment === 'orange' && dynamicStyles.poa]} 
              onPress={() => setSelectedPayment('orange')}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                <View style={[dynamicStyles.pi, { backgroundColor: '#FF6600' }]}>
                  <Text style={{ color: '#FFF', fontWeight: '800', fontSize: 14 }}>OM</Text>
                </View>
                <View>
                  <Text style={{ fontSize: 16, fontWeight: '600', color: colors.textDark }}>Orange Money</Text>
                  <Text style={{ fontSize: 12, color: colors.textGray }}>Pay with Orange Money</Text>
                </View>
              </View>
              {selectedPayment === 'orange' && <Ionicons name="checkmark-circle" size={24} color="#FF6600" />}
            </TouchableOpacity>
            <TouchableOpacity 
              style={[dynamicStyles.po, selectedPayment === 'mtn' && dynamicStyles.poa]} 
              onPress={() => setSelectedPayment('mtn')}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                <View style={[dynamicStyles.pi, { backgroundColor: '#FFCC00' }]}>
                  <Text style={{ color: '#000', fontWeight: '800', fontSize: 14 }}>MoMo</Text>
                </View>
                <View>
                  <Text style={{ fontSize: 16, fontWeight: '600', color: colors.textDark }}>MTN Mobile Money</Text>
                  <Text style={{ fontSize: 12, color: colors.textGray }}>Pay with MTN MoMo</Text>
                </View>
              </View>
              {selectedPayment === 'mtn' && <Ionicons name="checkmark-circle" size={24} color="#FFCC00" />}
            </TouchableOpacity>
            <Text style={{ fontSize: 15, fontWeight: '600', marginBottom: 12, marginTop: 20, color: colors.textDark }}>Phone Number</Text>
            <View style={{ flexDirection: 'row', backgroundColor: colors.inputBg, borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: colors.border }}>
              <Text style={{ padding: 14, fontWeight: '600', backgroundColor: colors.secondary, color: colors.textDark }}>+237</Text>
              <TextInput 
                style={{ flex: 1, padding: 14, fontSize: 15, color: colors.textDark }} 
                placeholder="6XX XXX XXX" 
                placeholderTextColor={colors.placeholder}
                keyboardType="phone-pad" 
                maxLength={9} 
                value={phoneNumber} 
                onChangeText={setPhoneNumber} 
              />
            </View>
            <TouchableOpacity 
              style={[dynamicStyles.pnb, isProcessing && { opacity: 0.6 }]} 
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
            <Text style={{ textAlign: 'center', color: colors.textGray, fontSize: 12, marginTop: 16 }}>
              🔒 Secured by {selectedPayment === 'orange' ? 'Orange Money' : selectedPayment === 'mtn' ? 'MTN MoMo' : 'Mobile Money'}
            </Text>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}