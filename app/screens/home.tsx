import { Ionicons } from '@expo/vector-icons';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Modal,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_MARGIN = 8;
const CONTAINER_PADDING = 16;
const TOTAL_HORIZONTAL_SPACING = (CONTAINER_PADDING * 2) + (CARD_MARGIN * 2);
const CARD_WIDTH = (SCREEN_WIDTH - TOTAL_HORIZONTAL_SPACING) / 2;

// Admin/Restaurant default location (Mecc, Yaoundé, Cameroon)
const RESTAURANT_LOCATION = {
  latitude: 3.8480,
  longitude: 11.5021,
  address: 'Mecc, Yaoundé, Cameroon',
};

// Google Maps API Key - Replace with your actual key
const GOOGLE_MAPS_API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY_HERE';

// Delivery fee structure based on distance ranges
const DELIVERY_FEE_STRUCTURE = [
  { minKm: 0, maxKm: 10, fee: 1000 },
  { minKm: 10, maxKm: 15, fee: 2000 },
  { minKm: 15, maxKm: 25, fee: 2500 },
  { minKm: 25, maxKm: 35, fee: 3000 },
  { minKm: 35, maxKm: 45, fee: 3000 },
  { minKm: 45, maxKm: 50, fee: 5000 },
  { minKm: 50, maxKm: Infinity, fee: 5000 }, // 50km+ = 5000 FCFA
];

// Interfaces
interface GrillItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: any;
  category: string;
  spiceLevel: string;
  prepTime: string;
  isFavorite: boolean;
}

interface DrinkItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: any;
  category: string;
  isFavorite: boolean;
}

interface CarouselItem {
  id: string;
  title: string;
  subtitle: string;
  discount: string;
  image: any;
  color: string;
}

interface Customizations {
  spiceLevel: string;
  extras: string[];
  cookingPreference: string;
  sides: string[];
  specialInstructions: string;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  totalPrice?: number;
  quantity?: number;
  customized?: boolean;
  customizations?: Customizations | null;
  spiceLevel?: string;
  type?: string;
}

interface ChatMessage {
  id: string;
  text: string;
  sender: string;
  timestamp: string;
  edited: boolean;
}

interface DeliveryAddress {
  recipientName: string;
  phone: string;
  region: string;
  town: string;
  quarter: string;
  additionalInfo: string;
}

interface OrderData {
  id: string;
  items: CartItem[];
  orderType: 'delivery' | 'pickup';
  deliveryAddress?: DeliveryAddress;
  deliveryDistance?: number;
  deliveryFee: number;
  subtotal: number;
  total: number;
  paymentMethod: string;
  phoneNumber: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  date: string;
}

type OrderStep = 'cart' | 'orderType' | 'deliveryAddress' | 'payment' | 'processing';

const CAMEROON_GRILLS: GrillItem[] = [
  { id: '1', name: 'Poulet DG', description: 'Premium chicken sautéed with vegetables, plantains, and spices', price: 5000, image: require('../../assets/images/grill/poulet-DG.jpg'), category: 'Premium', spiceLevel: 'Medium', prepTime: '25-30 min', isFavorite: false },
  { id: '2', name: 'Poulet Braisé', description: 'Traditional Cameroonian grilled chicken with aromatic herbs', price: 3500, image: require('../../assets/images/grill/poulet-braisse.jpg'), category: 'Classic', spiceLevel: 'Spicy', prepTime: '30-35 min', isFavorite: false },
  { id: '3', name: 'Poulet Roti', description: 'Oven-roasted chicken with Cameroonian spice blend', price: 4000, image: require('../../assets/images/grill/poulet-roti.jpg'), category: 'Classic', spiceLevel: 'Mild', prepTime: '35-40 min', isFavorite: false },
  { id: '4', name: 'Poulet Fumé', description: 'Smoked chicken with traditional Cameroonian smoking technique', price: 4500, image: require('../../assets/images/grill/poulet-fume.jpg'), category: 'Specialty', spiceLevel: 'Medium', prepTime: '40-45 min', isFavorite: false },
  { id: '5', name: 'Poulet Pimenté', description: 'Extra spicy grilled chicken with Scotch bonnet pepper', price: 3800, image: require('../../assets/images/grill/poulet-pimente.jpg'), category: 'Spicy', spiceLevel: 'Extra Hot', prepTime: '25-30 min', isFavorite: false },
];

const CAMEROON_DRINKS: DrinkItem[] = [
  { id: 'd1', name: 'Folere Juice', description: 'Refreshing hibiscus drink with pineapple and ginger', price: 1500, image: require('../../assets/images/grill/drinks/folere.jpg'), category: 'Traditional', isFavorite: false },
  { id: 'd2', name: 'Ginger Juice', description: 'Homemade spicy ginger drink with lemon', price: 1200, image: require('../../assets/images/grill/drinks/ginger-juice.jpg'), category: 'Traditional', isFavorite: false },
  { id: 'd3', name: 'Baobab Juice', description: 'Creamy baobab fruit smoothie (Bouye)', price: 1800, image: require('../../assets/images/grill/drinks/baobab-juice.jpg'), category: 'Refreshing', isFavorite: false },
  { id: 'd4', name: 'Coca-Cola', description: 'Classic refreshing cola', price: 800, image: require('../../assets/images/grill/drinks/coca-cola.jpg'), category: 'Soft Drink', isFavorite: false },
];

const CUSTOMIZATION_OPTIONS: Record<string, string[]> = {
  spiceLevel: ['Mild', 'Medium', 'Spicy', 'Extra Hot', 'Cameroon Pepper'],
  extras: ['Extra Onions', 'Extra Pepper', 'Extra Garlic', 'Mayonnaise', 'Ketchup', 'Mustard', 'BBQ Sauce', 'Plantains', 'Fried Rice', 'Miondo (Cassava)', 'Bobolo', 'Ndole'],
  cookingPreference: ['Well Done', 'Medium', 'Medium Rare', 'Juicy'],
  sides: ['French Fries', 'Fried Plantains', 'Rice', 'Sweet Potatoes', 'Mixed Vegetables', 'Coleslaw'],
};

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

// Calculate delivery fee based on distance
const calculateDeliveryFeeByDistance = (distanceKm: number): number => {
  for (const range of DELIVERY_FEE_STRUCTURE) {
    if (distanceKm >= range.minKm && distanceKm < range.maxKm) {
      return range.fee;
    }
  }
  return DELIVERY_FEE_STRUCTURE[DELIVERY_FEE_STRUCTURE.length - 1].fee;
};

// Get distance from Google Maps Distance Matrix API
const getDistanceFromGoogleMaps = async (originAddress: string, destinationAddress: string): Promise<{ distanceKm: number; durationText: string } | null> => {
  try {
    const apiKey = 'AIzaSyAOVYRIgupAurZup5y1PRh8Ismb1A3lLao';
    const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(originAddress)}&destinations=${encodeURIComponent(destinationAddress)}&key=${apiKey}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.status === 'OK' && data.rows[0]?.elements[0]?.status === 'OK') {
      const distanceMeters = data.rows[0].elements[0].distance.value;
      const distanceKm = distanceMeters / 1000;
      const durationText = data.rows[0].elements[0].duration.text;
      return { distanceKm, durationText };
    }
    
    console.warn('Google Maps API error:', data);
    return null;
  } catch (error) {
    console.error('Error fetching distance:', error);
    return null;
  }
};

// Fallback: Calculate distance using Haversine formula
const calculateHaversineDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Simulate geocoding (convert address to coordinates)
const simulateGeocode = (town: string, quarter: string): { lat: number; lng: number } => {
  // Simple simulation based on town name
  const coordinates: Record<string, { lat: number; lng: number }> = {
    'yaoundé': { lat: 3.8480, lng: 11.5021 },
    'yaounde': { lat: 3.8480, lng: 11.5021 },
    'douala': { lat: 4.0511, lng: 9.7679 },
    'bafoussam': { lat: 5.4778, lng: 10.4172 },
    'bamenda': { lat: 5.9597, lng: 10.1454 },
    'garoua': { lat: 9.2914, lng: 13.3937 },
    'maroua': { lat: 10.5910, lng: 14.3157 },
    'ngaoundéré': { lat: 7.3210, lng: 13.5837 },
    'ngaoundere': { lat: 7.3210, lng: 13.5837 },
    'bertoua': { lat: 4.5833, lng: 13.6833 },
    'ebolowa': { lat: 2.9167, lng: 11.1500 },
    'kumba': { lat: 4.6363, lng: 9.4464 },
    'limbe': { lat: 4.0236, lng: 9.2064 },
    'buea': { lat: 4.1527, lng: 9.2410 },
    'edéa': { lat: 3.8000, lng: 10.1333 },
    'edea': { lat: 3.8000, lng: 10.1333 },
  };

  const townLower = town.toLowerCase().trim();
  const found = coordinates[townLower];
  
  if (found) {
    // Add slight variation based on quarter
    const quarterOffset = (quarter.length * 0.001) % 0.01;
    return {
      lat: found.lat + quarterOffset,
      lng: found.lng + quarterOffset,
    };
  }
  
  // Default: slightly different from restaurant location
  return {
    lat: RESTAURANT_LOCATION.latitude + (Math.random() * 0.1 - 0.05),
    lng: RESTAURANT_LOCATION.longitude + (Math.random() * 0.1 - 0.05),
  };
};

export default function Home() {
  const { theme } = useTheme();
  const { colors, dark: isDark } = theme;
  const { t } = useLanguage();
  
  const [activeMenuTab, setActiveMenuTab] = useState<string>('meals');
  const [meals, setMeals] = useState<GrillItem[]>(CAMEROON_GRILLS);
  const [drinks, setDrinks] = useState<DrinkItem[]>(CAMEROON_DRINKS);
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [showCustomizeModal, setShowCustomizeModal] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<GrillItem | null>(null);
  const [customizations, setCustomizations] = useState<Customizations>({ 
    spiceLevel: 'Medium', extras: [], cookingPreference: 'Well Done', sides: [], specialInstructions: '' 
  });
  const flatListRef = useRef<FlatList>(null);
  const carouselTimerRef = useRef<NodeJS.Timeout | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showCartModal, setShowCartModal] = useState<boolean>(false);
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  // Order flow states
  const [orderStep, setOrderStep] = useState<OrderStep>('cart');
  const [orderType, setOrderType] = useState<'delivery' | 'pickup' | null>(null);
  const [deliveryAddress, setDeliveryAddress] = useState<DeliveryAddress>({
    recipientName: '', phone: '', region: '', town: '', quarter: '', additionalInfo: '',
  });
  const [deliveryFee, setDeliveryFee] = useState(0);
  const [deliveryDistance, setDeliveryDistance] = useState<number | null>(null);
  const [isCalculatingDistance, setIsCalculatingDistance] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [estimatedDuration, setEstimatedDuration] = useState<string>('');

  const [showChatModal, setShowChatModal] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: '1', text: '👋 Welcome to E-Chicken!', sender: 'support', timestamp: new Date().toISOString(), edited: false },
    { id: '2', text: 'How can we help you today?', sender: 'support', timestamp: new Date().toISOString(), edited: false }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [editingMessage, setEditingMessage] = useState<ChatMessage | null>(null);
  const chatListRef = useRef<FlatList>(null);

  const carouselData: CarouselItem[] = [
    { id: '1', title: 'Poulet DG Special', subtitle: 'Premium Chicken Experience', discount: '20% OFF', image: require('../../assets/images/grill/poulet-DG.jpg'), color: '#E36E2B' },
    { id: '2', title: 'Weekend Grill Party', subtitle: 'Family Combo Deals', discount: 'Buy 2 Get 1', image: require('../../assets/images/grill/grill-party.jpg'), color: '#2E7D32' },
    { id: '3', title: 'New: Poulet Fumé', subtitle: 'Traditional Smoked Flavor', discount: 'Try Now', image: require('../../assets/images/grill/poulet-braisse.jpg'), color: '#6D4C41' },
    { id: '4', title: 'Chills & Drinks', subtitle: 'Refreshing Combos', discount: '30% OFF', image: require('../../assets/images/grill/drinks/drinks-party.jpeg'), color: '#0277BD' },
  ];

  useEffect(() => {
    startCarouselTimer();
    return () => { if (carouselTimerRef.current) clearInterval(carouselTimerRef.current); };
  }, []);

  const startCarouselTimer = useCallback(() => {
    if (carouselTimerRef.current) clearInterval(carouselTimerRef.current);
    carouselTimerRef.current = setInterval(() => {
      setCurrentSlide(prev => {
        const nextSlide = (prev + 1) % carouselData.length;
        if (flatListRef.current) flatListRef.current.scrollToIndex({ index: nextSlide, animated: true });
        return nextSlide;
      });
    }, 4000);
  }, []);

  const handleCarouselScroll = useCallback((index: number) => {
    setCurrentSlide(index);
    startCarouselTimer();
  }, [startCarouselTimer]);

  const toggleFavorite = (item: GrillItem | DrinkItem, type: string) => {
    if (type === 'grill') {
      setMeals(prev => prev.map(g => g.id === item.id ? { ...g, isFavorite: !g.isFavorite } : g));
    } else {
      setDrinks(prev => prev.map(d => d.id === item.id ? { ...d, isFavorite: !d.isFavorite } : d));
    }
  };

  const openCustomizeModal = (item: GrillItem) => {
    setSelectedItem(item);
    setCustomizations({ spiceLevel: item.spiceLevel || 'Medium', extras: [], cookingPreference: 'Well Done', sides: [], specialInstructions: '' });
    setShowCustomizeModal(true);
  };

  const toggleCustomOption = (category: string, option: string) => {
    setCustomizations(prev => {
      const current = [...(prev[category as keyof Customizations] as string[] || [])];
      const index = current.indexOf(option);
      if (index > -1) { current.splice(index, 1); } else { current.push(option); }
      return { ...prev, [category]: current };
    });
  };

  const addToCart = (item: GrillItem | DrinkItem, customized: boolean = false) => {
    const extrasCount = customizations.extras ? customizations.extras.length : 0;
    const sidesCount = customizations.sides ? customizations.sides.length : 0;
    const cartItem: CartItem = {
      id: item.id, name: item.name, price: item.price, customized,
      customizations: customized ? customizations : null, quantity: 1,
      totalPrice: customized ? item.price + extrasCount * 500 + sidesCount * 300 : item.price,
      spiceLevel: 'spiceLevel' in item ? item.spiceLevel : undefined,
      type: 'category' in item ? 'grill' : 'drink',
    };
    setCartItems(prev => [...prev, cartItem]);
    setShowCustomizeModal(false);
    Alert.alert(t('addToCart'), `${item.name} ${t('addedToOrders')}`);
  };

  const removeFromCart = (index: number) => setCartItems(prev => prev.filter((_, i) => i !== index));

  const updateQuantity = (index: number, change: number) => {
    setCartItems(prev => {
      const updated = [...prev];
      updated[index].quantity = (updated[index].quantity || 1) + change;
      if (updated[index].quantity! < 1) updated[index].quantity = 1;
      updated[index].totalPrice = (updated[index].price || 0) * updated[index].quantity!;
      return updated;
    });
  };

  const clearCart = () => { setCartItems([]); setShowCartModal(false); };

  const cartTotal = () => cartItems.reduce((total, item) => total + (item.totalPrice || item.price || 0), 0);
  const cartItemCount = () => cartItems.reduce((count, item) => count + (item.quantity || 1), 0);

  const getTotalPrice = (): number => {
    if (!selectedItem) return 0;
    const extrasCount = customizations.extras ? customizations.extras.length : 0;
    const sidesCount = customizations.sides ? customizations.sides.length : 0;
    return selectedItem.price + extrasCount * 500 + sidesCount * 300;
  };

  // Calculate delivery fee with real API or fallback
  const calculateDeliveryFee = async () => {
    if (!deliveryAddress.town || !deliveryAddress.quarter) {
      Alert.alert(t('required'), t('enterFullAddress'));
      return;
    }

    setIsCalculatingDistance(true);
    setDeliveryFee(0);
    setDeliveryDistance(null);
    setEstimatedDuration('');

    try {
      const destinationAddress = `${deliveryAddress.quarter}, ${deliveryAddress.town}, ${deliveryAddress.region}, Cameroon`;
      const originAddress = RESTAURANT_LOCATION.address;
      
      let distanceKm: number;
      let durationText: string = '';

      // Try Google Maps API first
      const apiResult = await getDistanceFromGoogleMaps(originAddress, destinationAddress);
      
      if (apiResult) {
        distanceKm = apiResult.distanceKm;
        durationText = apiResult.durationText;
      } else {
        // Fallback to Haversine formula with simulated geocoding
        const destCoords = simulateGeocode(deliveryAddress.town, deliveryAddress.quarter);
        distanceKm = calculateHaversineDistance(
          RESTAURANT_LOCATION.latitude,
          RESTAURANT_LOCATION.longitude,
          destCoords.lat,
          destCoords.lng
        );
        // Add road factor (straight line * 1.4 for road distance approximation)
        distanceKm = Math.round(distanceKm * 1.4 * 10) / 10;
        const avgSpeedKmh = 30;
        const durationMinutes = Math.round((distanceKm / avgSpeedKmh) * 60);
        durationText = `${durationMinutes} mins`;
      }

      // Calculate fee based on distance
      const fee = calculateDeliveryFeeByDistance(distanceKm);
      
      setDeliveryDistance(distanceKm);
      setDeliveryFee(fee);
      setEstimatedDuration(durationText);
      setOrderStep('payment');

      Alert.alert(
        t('distanceCalculated'),
        `${t('distance')}: ${distanceKm} km\n${t('estimatedTime')}: ${durationText}\n${t('deliveryFee')}: ${fee.toLocaleString()} FCFA`,
        [{ text: t('ok') }]
      );
    } catch (error) {
      console.error('Error calculating distance:', error);
      // Fallback: set default fee
      setDeliveryFee(1000);
      setDeliveryDistance(null);
      setOrderStep('payment');
      Alert.alert(
        t('defaultFeeApplied'),
        `${t('couldNotCalculate')}\n${t('defaultFee')}: 1,000 FCFA`,
        [{ text: t('ok') }]
      );
    } finally {
      setIsCalculatingDistance(false);
    }
  };

  // Order flow functions
  const handleCheckout = () => {
    if (cartItems.length === 0) { Alert.alert(t('emptyCart'), t('addItems')); return; }
    setShowCartModal(false);
    setOrderStep('orderType');
  };

  const selectOrderType = (type: 'delivery' | 'pickup') => {
    setOrderType(type);
    if (type === 'pickup') {
      setDeliveryFee(0);
      setDeliveryDistance(null);
      setEstimatedDuration('');
      setOrderStep('payment');
    } else {
      setOrderStep('deliveryAddress');
    }
  };

  const sendOrderToAdmin = (order: OrderData) => {
    console.log('Order sent to admin:', JSON.stringify(order, null, 2));
    setTimeout(() => {
      setOrderConfirmed(true);
      Alert.alert(
        'Order Confirmed! ✅',
        'The restaurant has confirmed your order. Proceed to payment.',
        [{ text: t('ok') }]
      );
    }, 3000);
  };

  const processPayment = () => {
    if (!phoneNumber || phoneNumber.length < 9) { Alert.alert(t('invalid'), t('enterValidPhone')); return; }
    if (!selectedPayment) { Alert.alert(t('selectPayment'), t('choosePayment')); return; }
    
    setIsProcessing(true);
    const orderId = '#ECG-' + Math.floor(1000 + Math.random() * 9000);
    const subtotal = cartTotal();
    const total = subtotal + deliveryFee;
    
    const order: OrderData = {
      id: orderId,
      items: [...cartItems],
      orderType: orderType || 'pickup',
      deliveryAddress: orderType === 'delivery' ? deliveryAddress : undefined,
      deliveryDistance: deliveryDistance || undefined,
      deliveryFee,
      subtotal,
      total,
      paymentMethod: selectedPayment,
      phoneNumber,
      status: 'pending',
      date: new Date().toISOString(),
    };
    
    sendOrderToAdmin(order);
    setIsProcessing(false);
    setOrderStep('cart');
    setPhoneNumber('');
    setSelectedPayment(null);
    setCartItems([]);
    setOrderType(null);
    setDeliveryFee(0);
    setDeliveryDistance(null);
    setEstimatedDuration('');
    setOrderConfirmed(false);
    
    Alert.alert(
      t('orderPlaced'),
      `${t('order')} ${orderId} ${t('sentToRestaurant')}\n${t('total')}: ${total.toLocaleString()} FCFA`,
      [{ text: t('ok') }]
    );
  };

  // Chat functions
  const createMsg = (text: string, sender: string = 'user') => {
    const m: ChatMessage = { id: Date.now().toString(), text, sender, timestamp: new Date().toISOString(), edited: false };
    setChatMessages(prev => [...prev, m]);
  };
  const updateMsg = (id: string, txt: string) => {
    setChatMessages(prev => prev.map(m => m.id === id ? { ...m, text: txt, edited: true } : m));
    setEditingMessage(null); setNewMessage('');
  };
  const deleteMsg = (id: string) => setChatMessages(prev => prev.filter(m => m.id !== id));
  const clearMsgs = () => {
    Alert.alert('Clear Chat', 'Delete all messages?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: () => setChatMessages([]) }
    ]);
  };
  const longPress = (m: ChatMessage) => {
    Alert.alert('Message Options', m.text, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Edit', onPress: () => { setEditingMessage(m); setNewMessage(m.text); }},
      { text: 'Delete', style: 'destructive', onPress: () => deleteMsg(m.id) }
    ]);
  };
  const sendMsg = () => {
    if (!newMessage.trim()) return;
    if (editingMessage) { updateMsg(editingMessage.id, newMessage.trim()); }
    else {
      createMsg(newMessage.trim(), 'user'); setNewMessage(''); setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        createMsg(['Thank you! 🍗', 'Processing your order!', 'Any questions?'][Math.floor(Math.random() * 3)], 'support');
      }, 1500);
    }
    setTimeout(() => chatListRef.current?.scrollToEnd({ animated: true }), 100);
  };
  const openChat = () => { setShowChatModal(true); setTimeout(() => chatListRef.current?.scrollToEnd({ animated: false }), 300); };
  const fmtTime = (ts: string) => {
    try { return new Date(ts).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }); }
    catch { return ''; }
  };

  const dynamicStyles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    scrollView: { flex: 1 },
    carouselSection: { marginTop: 16, marginBottom: 24 },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginBottom: 12 },
    sectionTitleSmall: { fontSize: 16, fontWeight: '700', color: colors.textDark },
    seeAllText: { fontSize: 14, color: colors.primary, fontWeight: '600' },
    carouselList: { marginBottom: 12 },
    carouselItem: { width: SCREEN_WIDTH - 32, height: 200, marginHorizontal: 16, borderRadius: 20, overflow: 'hidden' },
    carouselBg: { position: 'absolute', width: '100%', height: '100%', resizeMode: 'cover' },
    carouselOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center' },
    carouselContent: { padding: 24 },
    discountBadge: { backgroundColor: 'rgba(255,255,255,0.3)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12, alignSelf: 'flex-start', marginBottom: 8 },
    discountText: { color: '#FFF', fontSize: 12, fontWeight: '700' },
    carouselTitle: { fontSize: 28, fontWeight: '800', color: '#FFF', marginBottom: 4 },
    carouselSubtitle: { fontSize: 15, color: 'rgba(255,255,255,0.95)', marginBottom: 16 },
    carouselBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primary, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, alignSelf: 'flex-start', gap: 6 },
    carouselBtnText: { color: '#FFF', fontSize: 14, fontWeight: '600' },
    indicators: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 8 },
    dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.border },
    dotActive: { backgroundColor: colors.primary, width: 20 },
    menuSection: { paddingHorizontal: 16 },
    menuTitle: { fontSize: 20, fontWeight: '700', color: colors.textDark, marginBottom: 16 },
    tabs: { flexDirection: 'row', backgroundColor: colors.card, borderRadius: 16, padding: 4, marginBottom: 20, ...Platform.select({ ios: { shadowColor: colors.shadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: isDark ? 0.3 : 0.06, shadowRadius: 8 }, android: { elevation: isDark ? 4 : 3 } }) },
    tab: { flex: 1, flexDirection: 'row', paddingVertical: 10, alignItems: 'center', justifyContent: 'center', borderRadius: 14, gap: 6 },
    tabActive: { backgroundColor: colors.primary },
    tabText: { fontSize: 13, fontWeight: '500', color: colors.textGray },
    tabTextActive: { color: '#FFFFFF', fontWeight: '600' },
    menuItem: { backgroundColor: colors.card, borderRadius: 16, overflow: 'hidden', marginBottom: 16, ...Platform.select({ ios: { shadowColor: colors.shadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: isDark ? 0.3 : 0.06, shadowRadius: 8 }, android: { elevation: isDark ? 4 : 3 } }) },
    favBtn: { position: 'absolute', top: 12, right: 12, zIndex: 10, backgroundColor: colors.card, borderRadius: 20, padding: 6 },
    menuImg: { width: '100%', height: 200, resizeMode: 'cover' },
    menuInfo: { padding: 16 },
    catBadge: { marginBottom: 6 },
    catText: { fontSize: 11, color: colors.primary, fontWeight: '600', backgroundColor: colors.secondary, paddingHorizontal: 10, paddingVertical: 3, borderRadius: 8, overflow: 'hidden' },
    menuName: { fontSize: 18, fontWeight: '700', color: colors.textDark, marginBottom: 4 },
    menuDesc: { fontSize: 13, color: colors.textGray, lineHeight: 18, marginBottom: 12 },
    metaRow: { flexDirection: 'row', gap: 16, marginBottom: 12 },
    meta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    metaText: { fontSize: 12, color: colors.primary, fontWeight: '500' },
    bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    price: { fontSize: 18, fontWeight: '800', color: colors.primary },
    actions: { flexDirection: 'row', gap: 8 },
    customBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: colors.secondary, borderWidth: 1, borderColor: colors.border },
    customText: { fontSize: 12, color: colors.primary, fontWeight: '600' },
    addBtn: { backgroundColor: colors.primary, width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
    customSection: { marginBottom: 20 },
    customTitle: { fontSize: 20, fontWeight: '700', color: colors.textDark, marginBottom: 4 },
    customSub: { fontSize: 14, color: colors.textGray, marginBottom: 20 },
    customCard: { backgroundColor: colors.card, borderRadius: 16, padding: 16 },
    customLabel: { fontSize: 16, fontWeight: '600', color: colors.textDark, marginBottom: 12 },
    baseOption: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 8, borderRadius: 12, marginBottom: 8, backgroundColor: colors.secondary },
    baseInfo: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    baseImg: { width: 60, height: 60, borderRadius: 12, resizeMode: 'cover' },
    baseName: { fontSize: 15, fontWeight: '600', color: colors.textDark },
    basePrice: { fontSize: 13, color: colors.primary, fontWeight: '500' },
    drinkItem: { width: CARD_WIDTH, backgroundColor: colors.card, borderRadius: 16, overflow: 'hidden', marginBottom: 16 },
    drinkFav: { position: 'absolute', top: 8, right: 8, zIndex: 10, backgroundColor: colors.card, borderRadius: 16, padding: 4 },
    drinkImg: { width: '100%', height: 120, resizeMode: 'cover' },
    drinkInfo: { padding: 12 },
    drinkCat: { marginBottom: 4 },
    drinkCatText: { fontSize: 10, color: colors.primary, fontWeight: '600', backgroundColor: colors.secondary, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, overflow: 'hidden' },
    drinkName: { fontSize: 14, fontWeight: '600', color: colors.textDark, marginBottom: 4 },
    drinkDesc: { fontSize: 11, color: colors.textGray, lineHeight: 16, marginBottom: 10 },
    drinkBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    drinkPrice: { fontSize: 15, fontWeight: '700', color: colors.primary },
    drinkAdd: { backgroundColor: colors.primary, width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
    modalContainer: { flex: 1, backgroundColor: colors.background },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12, backgroundColor: colors.card, borderBottomWidth: 0.5, borderBottomColor: colors.border },
    modalTitle: { fontSize: 17, fontWeight: '600', color: colors.textDark },
    modalContent: { flex: 1, padding: 16 },
    selectedCard: { backgroundColor: colors.card, borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 20 },
    selectedImg: { width: 80, height: 80, borderRadius: 12, resizeMode: 'cover' },
    selectedName: { fontSize: 18, fontWeight: '700', color: colors.textDark, marginBottom: 4 },
    selectedPrice: { fontSize: 14, color: colors.primary, fontWeight: '600' },
    group: { marginBottom: 20 },
    groupTitle: { fontSize: 15, fontWeight: '600', color: colors.textDark, marginBottom: 12 },
    chipGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    chip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: colors.inputBg, borderWidth: 1, borderColor: colors.border },
    chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
    chipText: { fontSize: 13, color: colors.textDark, fontWeight: '500' },
    chipTextActive: { color: '#FFFFFF' },
    instructionsInput: { backgroundColor: colors.inputBg, borderRadius: 12, padding: 12, fontSize: 14, color: colors.textDark, minHeight: 80, textAlignVertical: 'top', borderWidth: 1, borderColor: colors.border },
    totalCard: { backgroundColor: colors.primary, borderRadius: 16, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    totalLabel: { fontSize: 16, fontWeight: '600', color: '#FFFFFF' },
    totalValue: { fontSize: 20, fontWeight: '800', color: '#FFFFFF' },
    modalFooter: { padding: 16, backgroundColor: colors.card, borderTopWidth: 0.5, borderTopColor: colors.border },
    addToCartBtn: { backgroundColor: colors.primary, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, paddingVertical: 16, borderRadius: 16 },
    addToCartText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
    floatingCartBtn: { position: 'absolute', bottom: 100, left: 20, right: 20, backgroundColor: colors.primary, borderRadius: 20, flexDirection: 'row', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 20, shadowColor: colors.shadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: isDark ? 0.5 : 0.3, shadowRadius: 8, elevation: 8, borderWidth: 2, borderColor: '#FF6B35' },
    cartBadge: { backgroundColor: '#FFF', borderRadius: 12, width: 24, height: 24, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
    cartBadgeText: { color: colors.primary, fontSize: 12, fontWeight: '800' },
    cartInfo: { marginLeft: 12, flex: 1 },
    cartTotalText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
    viewCartText: { color: 'rgba(255,255,255,0.8)', fontSize: 12, fontWeight: '500' },
    fb: { position: 'absolute', bottom: 20, right: 20, width: 60, height: 60, borderRadius: 30, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center', zIndex: 100, ...Platform.select({ ios: { shadowColor: colors.shadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: isDark ? 0.5 : 0.3, shadowRadius: 8 }, android: { elevation: 8 } }) },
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
    cartItem: { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 12 },
    cartItemImage: { width: 60, height: 60, borderRadius: 12, resizeMode: 'cover' },
    placeholder: { backgroundColor: colors.secondary, justifyContent: 'center', alignItems: 'center' },
    cartItemInfo: { flex: 1 },
    cartItemName: { fontSize: 15, fontWeight: '600', color: colors.textDark, marginBottom: 4 },
    customizationsContainer: { marginBottom: 4 },
    customizationText: { fontSize: 11, color: colors.textGray, marginTop: 1 },
    cartItemPrice: { fontSize: 14, fontWeight: '700', color: colors.primary },
    cartItemActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    quantityControls: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    quantityBtn: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.secondary, justifyContent: 'center', alignItems: 'center' },
    quantityText: { fontSize: 14, fontWeight: '600', color: colors.textDark, minWidth: 20, textAlign: 'center' },
    cartFooter: { padding: 16, backgroundColor: colors.card, borderTopWidth: 0.5, borderTopColor: colors.border },
    cartTotalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    cartTotalLabel: { fontSize: 16, fontWeight: '600', color: colors.textDark },
    cartTotalAmount: { fontSize: 22, fontWeight: '800', color: colors.primary },
    checkoutBtn: { backgroundColor: colors.primary, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, paddingVertical: 16, borderRadius: 16 },
    checkoutBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
    paymentTotal: { fontSize: 32, fontWeight: '800', color: colors.primary, textAlign: 'center', marginBottom: 24 },
    paymentLabel: { fontSize: 15, fontWeight: '600', color: colors.textDark, marginBottom: 12 },
    paymentOption: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, padding: 16, borderRadius: 16, marginBottom: 12, borderWidth: 2, borderColor: 'transparent', gap: 12 },
    paymentOptionActive: { borderColor: colors.primary },
    paymentIcon: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    paymentIconText: { color: '#FFF', fontWeight: '800', fontSize: 14 },
    paymentMethodName: { fontSize: 16, fontWeight: '600', color: colors.textDark },
    paymentMethodDesc: { fontSize: 12, color: colors.textGray, marginTop: 2 },
    phoneInput: { flexDirection: 'row', backgroundColor: colors.inputBg, borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: colors.border, marginBottom: 24 },
    phonePrefix: { padding: 14, fontWeight: '600', backgroundColor: colors.secondary, color: colors.textDark },
    phoneField: { flex: 1, padding: 14, fontSize: 15, color: colors.textDark },
    payBtn: { backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
    payBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
    ov: { flex: 1, backgroundColor: colors.overlay, justifyContent: 'flex-end' },
    bs: { backgroundColor: colors.card, borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 24, maxHeight: '70%' },
    cancelBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, backgroundColor: colors.secondary, alignItems: 'center' },
    confirmBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, backgroundColor: colors.primary, alignItems: 'center' },
    po: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.card, padding: 16, borderRadius: 16, marginBottom: 10, borderWidth: 2, borderColor: 'transparent' },
    poa: { borderColor: colors.primary },
    pi: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    pnb: { backgroundColor: colors.primary, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 16, borderRadius: 16, marginTop: 24 },
    // Order flow styles
    modalOverlay: { flex: 1, backgroundColor: colors.overlay, justifyContent: 'flex-end' },
    orderTypeOption: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, padding: 20, borderRadius: 16, marginBottom: 12, gap: 16, borderWidth: 1, borderColor: colors.border },
    orderTypeIcon: { width: 60, height: 60, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
    orderTypeTitle: { fontSize: 17, fontWeight: '700', color: colors.textDark, marginBottom: 4 },
    orderTypeDesc: { fontSize: 13, color: colors.textGray, lineHeight: 18 },
    modalInput: { backgroundColor: colors.inputBg, borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, color: colors.textDark },
    phoneInputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.inputBg, borderWidth: 1, borderColor: colors.border, borderRadius: 12, overflow: 'hidden' },
    phonePrefixText: { padding: 14, fontWeight: '600', backgroundColor: colors.secondary, color: colors.primary },
    feeInfoCard: { flexDirection: 'row', backgroundColor: colors.secondary, padding: 14, borderRadius: 12, marginBottom: 20, gap: 10, alignItems: 'flex-start' },
    feeInfoText: { flex: 1, fontSize: 13, color: colors.textGray, lineHeight: 18 },
    feeBreakdownCard: { backgroundColor: colors.card, borderRadius: 12, padding: 14, marginBottom: 20, borderWidth: 1, borderColor: colors.border },
    feeBreakdownTitle: { fontSize: 14, fontWeight: '700', color: colors.textDark, marginBottom: 10 },
    feeBreakdownRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
    feeBreakdownLabel: { fontSize: 13, color: colors.textGray },
    feeBreakdownValue: { fontSize: 13, fontWeight: '600', color: colors.textDark },
    feeBreakdownTotal: { fontSize: 15, fontWeight: '800', color: colors.primary },
    calculateBtn: { backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 16, alignItems: 'center', marginBottom: 20 },
    calculateBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
    summaryCard: { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginBottom: 20 },
    summaryTitle: { fontSize: 18, fontWeight: '700', color: colors.textDark, marginBottom: 16 },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
    summaryLabel: { fontSize: 14, color: colors.textGray },
    summaryValue: { fontSize: 14, fontWeight: '600', color: colors.textDark },
    summaryTotalLabel: { fontSize: 16, fontWeight: '700', color: colors.textDark },
    summaryTotalValue: { fontSize: 20, fontWeight: '800', color: colors.primary },
    confirmedBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.success + '15', padding: 12, borderRadius: 10, marginTop: 12, gap: 8 },
    confirmedText: { fontSize: 13, fontWeight: '600' },
    waitingCard: { alignItems: 'center', paddingVertical: 40, gap: 12 },
    waitingText: { fontSize: 16, fontWeight: '600', color: colors.textDark },
    waitingSubtext: { fontSize: 13, color: colors.textGray, textAlign: 'center' },
    inputGroup: { marginBottom: 16 },
    label: { fontSize: 11, fontWeight: '700', color: colors.primary, marginBottom: 8, marginLeft: 4, letterSpacing: 2 },
  });

  return (
    <View style={dynamicStyles.container}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={colors.background} />
      <ScrollView style={dynamicStyles.scrollView} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Carousel */}
        <View style={dynamicStyles.carouselSection}>
          <View style={dynamicStyles.sectionHeader}>
            <Text style={dynamicStyles.sectionTitleSmall}>{t('specialOffers')}</Text>
            <TouchableOpacity><Text style={dynamicStyles.seeAllText}>{t('seeAll')}</Text></TouchableOpacity>
          </View>
          <FlatList ref={flatListRef} data={carouselData} renderItem={({ item }) => (
            <View style={[dynamicStyles.carouselItem, { backgroundColor: item.color }]}>
              <Image source={item.image} style={dynamicStyles.carouselBg} />
              <View style={dynamicStyles.carouselOverlay}>
                <View style={dynamicStyles.carouselContent}>
                  <View style={dynamicStyles.discountBadge}><Text style={dynamicStyles.discountText}>{item.discount}</Text></View>
                  <Text style={dynamicStyles.carouselTitle}>{item.title}</Text>
                  <Text style={dynamicStyles.carouselSubtitle}>{item.subtitle}</Text>
                  <TouchableOpacity style={dynamicStyles.carouselBtn}><Text style={dynamicStyles.carouselBtnText}>{t('orderNow')}</Text><Ionicons name="arrow-forward" size={16} color="#FFF" /></TouchableOpacity>
                </View>
              </View>
            </View>
          )} keyExtractor={item => item.id} horizontal pagingEnabled showsHorizontalScrollIndicator={false} onMomentumScrollEnd={(e) => { const i = Math.round(e.nativeEvent.contentOffset.x / (SCREEN_WIDTH - 32)); handleCarouselScroll(i); }} style={dynamicStyles.carouselList} getItemLayout={(_, index) => ({ length: SCREEN_WIDTH - 32, offset: (SCREEN_WIDTH - 32) * index, index })} />
          <View style={dynamicStyles.indicators}>{carouselData.map((_, i) => (
            <TouchableOpacity key={i} onPress={() => { handleCarouselScroll(i); flatListRef.current?.scrollToIndex({ index: i, animated: true }); }}>
              <View style={[dynamicStyles.dot, currentSlide === i && dynamicStyles.dotActive]} />
            </TouchableOpacity>
          ))}</View>
        </View>

        {/* Menu */}
        <View style={dynamicStyles.menuSection}>
          <Text style={dynamicStyles.menuTitle}>{t('ourMenu')}</Text>
          <View style={dynamicStyles.tabs}>
            {['meals', 'customized', 'chills'].map(tab => (
              <TouchableOpacity key={tab} style={[dynamicStyles.tab, activeMenuTab === tab && dynamicStyles.tabActive]} onPress={() => setActiveMenuTab(tab)}>
                <Ionicons name={tab === 'meals' ? 'flame' : tab === 'customized' ? 'create' : 'cafe'} size={18} color={activeMenuTab === tab ? '#FFFFFF' : colors.textGray} />
                <Text style={[dynamicStyles.tabText, activeMenuTab === tab && dynamicStyles.tabTextActive]}>{t(tab)}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {activeMenuTab === 'meals' && meals.map(item => (
            <View key={item.id} style={dynamicStyles.menuItem}>
              <TouchableOpacity style={dynamicStyles.favBtn} onPress={() => toggleFavorite(item, 'grill')}>
                <Ionicons name={item.isFavorite ? "heart" : "heart-outline"} size={20} color={item.isFavorite ? colors.delete : colors.textGray} />
              </TouchableOpacity>
              <Image source={item.image} style={dynamicStyles.menuImg} />
              <View style={dynamicStyles.menuInfo}>
                <View style={dynamicStyles.catBadge}><Text style={dynamicStyles.catText}>{item.category}</Text></View>
                <Text style={dynamicStyles.menuName}>{item.name}</Text>
                <Text style={dynamicStyles.menuDesc} numberOfLines={2}>{item.description}</Text>
                <View style={dynamicStyles.metaRow}>
                  <View style={dynamicStyles.meta}><Ionicons name="flame-outline" size={14} color={colors.primary} /><Text style={dynamicStyles.metaText}>{item.spiceLevel}</Text></View>
                  <View style={dynamicStyles.meta}><Ionicons name="time-outline" size={14} color={colors.primary} /><Text style={dynamicStyles.metaText}>{item.prepTime}</Text></View>
                </View>
                <View style={dynamicStyles.bottomRow}>
                  <Text style={dynamicStyles.price}>{item.price.toLocaleString()} FCFA</Text>
                  <View style={dynamicStyles.actions}>
                    <TouchableOpacity style={dynamicStyles.customBtn} onPress={() => openCustomizeModal(item)}>
                      <Ionicons name="create-outline" size={16} color={colors.primary} /><Text style={dynamicStyles.customText}>{t('customize')}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={dynamicStyles.addBtn} onPress={() => addToCart(item)}>
                      <Ionicons name="add" size={20} color="#FFF" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          ))}

          {activeMenuTab === 'customized' && (
            <View style={dynamicStyles.customSection}>
              <Text style={dynamicStyles.customTitle}>{t('createYourOwn')}</Text>
              <Text style={dynamicStyles.customSub}>{t('choosePreferred')}</Text>
              <View style={dynamicStyles.customCard}>
                <Text style={dynamicStyles.customLabel}>{t('selectBase')}</Text>
                {meals.slice(0, 4).map(grill => (
                  <TouchableOpacity key={grill.id} style={dynamicStyles.baseOption} onPress={() => openCustomizeModal(grill)}>
                    <View style={dynamicStyles.baseInfo}>
                      <Image source={grill.image} style={dynamicStyles.baseImg} />
                      <View style={{ flex: 1 }}><Text style={dynamicStyles.baseName}>{grill.name}</Text><Text style={dynamicStyles.basePrice}>{t('from')} {grill.price.toLocaleString()} FCFA</Text></View>
                    </View>
                    <Ionicons name="create-outline" size={20} color={colors.primary} />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {activeMenuTab === 'chills' && (
            <FlatList data={drinks} renderItem={({ item, index }) => (
              <View style={[dynamicStyles.drinkItem, index % 2 === 0 ? { marginRight: CARD_MARGIN } : { marginLeft: CARD_MARGIN }]}>
                <TouchableOpacity style={dynamicStyles.drinkFav} onPress={() => toggleFavorite(item, 'drink')}>
                  <Ionicons name={item.isFavorite ? "heart" : "heart-outline"} size={16} color={item.isFavorite ? colors.delete : colors.textGray} />
                </TouchableOpacity>
                <Image source={item.image} style={dynamicStyles.drinkImg} />
                <View style={dynamicStyles.drinkInfo}>
                  <View style={dynamicStyles.drinkCat}><Text style={dynamicStyles.drinkCatText}>{item.category}</Text></View>
                  <Text style={dynamicStyles.drinkName}>{item.name}</Text>
                  <Text style={dynamicStyles.drinkDesc} numberOfLines={2}>{item.description}</Text>
                  <View style={dynamicStyles.drinkBottom}>
                    <Text style={dynamicStyles.drinkPrice}>{item.price.toLocaleString()} FCFA</Text>
                    <TouchableOpacity style={dynamicStyles.drinkAdd} onPress={() => addToCart(item)}>
                      <Ionicons name="add" size={18} color="#FFF" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )} keyExtractor={item => item.id} numColumns={2} scrollEnabled={false} columnWrapperStyle={{ justifyContent: 'space-between' }} contentContainerStyle={{ paddingBottom: 16 }} />
          )}
        </View>
      </ScrollView>

      {/* Floating Cart Button */}
      {cartItems.length > 0 && (
        <TouchableOpacity style={dynamicStyles.floatingCartBtn} onPress={() => setShowCartModal(true)} activeOpacity={0.8}>
          <View style={dynamicStyles.cartBadge}><Text style={dynamicStyles.cartBadgeText}>{cartItemCount()}</Text></View>
          <Ionicons name="cart" size={28} color="#FFF" />
          <View style={dynamicStyles.cartInfo}>
            <Text style={dynamicStyles.cartTotalText}>{cartTotal().toLocaleString()} FCFA</Text>
            <Text style={dynamicStyles.viewCartText}>{t('viewCart')}</Text>
          </View>
        </TouchableOpacity>
      )}

      {/* Floating Chat Button */}
      <TouchableOpacity style={dynamicStyles.fb} onPress={openChat}>
        <Ionicons name="chatbubble-ellipses" size={28} color="#FFF" />
      </TouchableOpacity>

      {/* Cart Modal */}
      <Modal visible={showCartModal} animationType="slide" onRequestClose={() => setShowCartModal(false)}>
        <View style={dynamicStyles.modalContainer}>
          <View style={dynamicStyles.modalHeader}>
            <TouchableOpacity onPress={() => setShowCartModal(false)}><Ionicons name="close" size={24} color={colors.textDark} /></TouchableOpacity>
            <Text style={dynamicStyles.modalTitle}>{t('yourCart')}</Text>
            <TouchableOpacity onPress={clearCart}><Ionicons name="trash-outline" size={22} color={colors.delete} /></TouchableOpacity>
          </View>
          <ScrollView style={dynamicStyles.modalContent}>
            {cartItems.map((item, index) => (
              <View key={index} style={dynamicStyles.cartItem}>
                {getImageSource(item) ? (<Image source={getImageSource(item)} style={dynamicStyles.cartItemImage} />) : (<View style={[dynamicStyles.cartItemImage, dynamicStyles.placeholder]}><Ionicons name="restaurant" size={20} color={colors.primary} /></View>)}
                <View style={dynamicStyles.cartItemInfo}>
                  <Text style={dynamicStyles.cartItemName}>{item.name}</Text>
                  {item.customized && item.customizations && (
                    <View style={dynamicStyles.customizationsContainer}>
                      {item.customizations.spiceLevel && <Text style={dynamicStyles.customizationText}>🌶️ {item.customizations.spiceLevel}</Text>}
                      {item.customizations.cookingPreference && <Text style={dynamicStyles.customizationText}>🔥 {item.customizations.cookingPreference}</Text>}
                      {item.customizations.extras && item.customizations.extras.length > 0 && <Text style={dynamicStyles.customizationText}>➕ {item.customizations.extras.join(', ')}</Text>}
                      {item.customizations.sides && item.customizations.sides.length > 0 && <Text style={dynamicStyles.customizationText}>🍟 {item.customizations.sides.join(', ')}</Text>}
                      {item.customizations.specialInstructions && <Text style={dynamicStyles.customizationText}>📝 {item.customizations.specialInstructions}</Text>}
                    </View>
                  )}
                  <Text style={dynamicStyles.cartItemPrice}>{(item.totalPrice || item.price).toLocaleString()} FCFA</Text>
                </View>
                <View style={dynamicStyles.cartItemActions}>
                  <View style={dynamicStyles.quantityControls}>
                    <TouchableOpacity style={dynamicStyles.quantityBtn} onPress={() => updateQuantity(index, -1)}><Ionicons name="remove" size={16} color={colors.primary} /></TouchableOpacity>
                    <Text style={dynamicStyles.quantityText}>{item.quantity || 1}</Text>
                    <TouchableOpacity style={dynamicStyles.quantityBtn} onPress={() => updateQuantity(index, 1)}><Ionicons name="add" size={16} color={colors.primary} /></TouchableOpacity>
                  </View>
                  <TouchableOpacity onPress={() => removeFromCart(index)}><Ionicons name="trash-outline" size={20} color={colors.delete} /></TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
          <View style={dynamicStyles.cartFooter}>
            <View style={dynamicStyles.cartTotalRow}>
              <Text style={dynamicStyles.cartTotalLabel}>{t('total')}</Text>
              <Text style={dynamicStyles.cartTotalAmount}>{cartTotal().toLocaleString()} FCFA</Text>
            </View>
            <TouchableOpacity style={dynamicStyles.checkoutBtn} onPress={handleCheckout}>
              <Text style={dynamicStyles.checkoutBtnText}>{t('proceedToCheckout')}</Text>
              <Ionicons name="arrow-forward" size={20} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Order Type Modal */}
      <Modal visible={orderStep === 'orderType'} animationType="slide" transparent>
        <View style={dynamicStyles.modalOverlay}>
          <View style={dynamicStyles.bs}>
            <View style={dynamicStyles.modalHeader}>
              <TouchableOpacity onPress={() => { setOrderStep('cart'); setShowCartModal(true); }}>
                <Ionicons name="arrow-back" size={24} color={colors.textDark} />
              </TouchableOpacity>
              <Text style={dynamicStyles.modalTitle}>{t('selectOrderType')}</Text>
              <View style={{ width: 24 }} />
            </View>
            <TouchableOpacity style={dynamicStyles.orderTypeOption} onPress={() => selectOrderType('delivery')}>
              <View style={[dynamicStyles.orderTypeIcon, { backgroundColor: colors.primary + '15' }]}>
                <Ionicons name="bicycle" size={32} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={dynamicStyles.orderTypeTitle}>{t('delivery')}</Text>
                <Text style={dynamicStyles.orderTypeDesc}>{t('deliveryDesc')}</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color={colors.textGray} />
            </TouchableOpacity>
            <TouchableOpacity style={dynamicStyles.orderTypeOption} onPress={() => selectOrderType('pickup')}>
              <View style={[dynamicStyles.orderTypeIcon, { backgroundColor: colors.success + '15' }]}>
                <Ionicons name="walk" size={32} color={colors.success} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={dynamicStyles.orderTypeTitle}>{t('pickup')}</Text>
                <Text style={dynamicStyles.orderTypeDesc}>{t('pickupDesc')}</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color={colors.textGray} />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Delivery Address Modal */}
      <Modal visible={orderStep === 'deliveryAddress'} animationType="slide">
        <View style={dynamicStyles.modalContainer}>
          <View style={dynamicStyles.modalHeader}>
            <TouchableOpacity onPress={() => setOrderStep('orderType')}>
              <Ionicons name="arrow-back" size={24} color={colors.textDark} />
            </TouchableOpacity>
            <Text style={dynamicStyles.modalTitle}>{t('deliveryAddress')}</Text>
            <View style={{ width: 24 }} />
          </View>
          <ScrollView style={dynamicStyles.modalContent}>
            <View style={dynamicStyles.inputGroup}>
              <Text style={dynamicStyles.label}>{t('recipientName')}</Text>
              <TextInput style={dynamicStyles.modalInput} placeholder={t('enterRecipientName')} placeholderTextColor={colors.placeholder} value={deliveryAddress.recipientName} onChangeText={(text) => setDeliveryAddress(prev => ({ ...prev, recipientName: text }))} />
            </View>
            <View style={dynamicStyles.inputGroup}>
              <Text style={dynamicStyles.label}>{t('phoneNumber')}</Text>
              <View style={dynamicStyles.phoneInputContainer}>
                <Text style={dynamicStyles.phonePrefixText}>+237</Text>
                <TextInput style={[dynamicStyles.modalInput, { flex: 1, borderWidth: 0 }]} placeholder="6XX XXX XXX" placeholderTextColor={colors.placeholder} keyboardType="phone-pad" maxLength={9} value={deliveryAddress.phone} onChangeText={(text) => setDeliveryAddress(prev => ({ ...prev, phone: text }))} />
              </View>
            </View>
            <View style={dynamicStyles.inputGroup}>
              <Text style={dynamicStyles.label}>{t('region')}</Text>
              <TextInput style={dynamicStyles.modalInput} placeholder={t('enterRegion')} placeholderTextColor={colors.placeholder} value={deliveryAddress.region} onChangeText={(text) => setDeliveryAddress(prev => ({ ...prev, region: text }))} />
            </View>
            <View style={dynamicStyles.inputGroup}>
              <Text style={dynamicStyles.label}>{t('townCity')}</Text>
              <TextInput style={dynamicStyles.modalInput} placeholder={t('enterTown')} placeholderTextColor={colors.placeholder} value={deliveryAddress.town} onChangeText={(text) => setDeliveryAddress(prev => ({ ...prev, town: text }))} />
            </View>
            <View style={dynamicStyles.inputGroup}>
              <Text style={dynamicStyles.label}>{t('quarterDistrict')}</Text>
              <TextInput style={dynamicStyles.modalInput} placeholder={t('enterQuarter')} placeholderTextColor={colors.placeholder} value={deliveryAddress.quarter} onChangeText={(text) => setDeliveryAddress(prev => ({ ...prev, quarter: text }))} />
            </View>
            <View style={dynamicStyles.inputGroup}>
              <Text style={dynamicStyles.label}>{t('additionalInfo')} ({t('optional')})</Text>
              <TextInput style={[dynamicStyles.modalInput, { minHeight: 80, textAlignVertical: 'top' }]} placeholder={t('enterAdditionalInfo')} placeholderTextColor={colors.placeholder} multiline numberOfLines={3} value={deliveryAddress.additionalInfo} onChangeText={(text) => setDeliveryAddress(prev => ({ ...prev, additionalInfo: text }))} />
            </View>

            {/* Fee Breakdown Card */}
            <View style={dynamicStyles.feeBreakdownCard}>
              <Text style={dynamicStyles.feeBreakdownTitle}>{t('deliveryFeeStructure')}</Text>
              <View style={dynamicStyles.feeBreakdownRow}>
                <Text style={dynamicStyles.feeBreakdownLabel}>0 - 10 km</Text>
                <Text style={dynamicStyles.feeBreakdownValue}>1,000 FCFA</Text>
              </View>
              <View style={dynamicStyles.feeBreakdownRow}>
                <Text style={dynamicStyles.feeBreakdownLabel}>10 - 15 km</Text>
                <Text style={dynamicStyles.feeBreakdownValue}>2,000 FCFA</Text>
              </View>
              <View style={dynamicStyles.feeBreakdownRow}>
                <Text style={dynamicStyles.feeBreakdownLabel}>15 - 25 km</Text>
                <Text style={dynamicStyles.feeBreakdownValue}>2,500 FCFA</Text>
              </View>
              <View style={dynamicStyles.feeBreakdownRow}>
                <Text style={dynamicStyles.feeBreakdownLabel}>25 - 35 km</Text>
                <Text style={dynamicStyles.feeBreakdownValue}>3,000 FCFA</Text>
              </View>
              <View style={dynamicStyles.feeBreakdownRow}>
                <Text style={dynamicStyles.feeBreakdownLabel}>35 - 45 km</Text>
                <Text style={dynamicStyles.feeBreakdownValue}>3,000 FCFA</Text>
              </View>
              <View style={dynamicStyles.feeBreakdownRow}>
                <Text style={dynamicStyles.feeBreakdownLabel}>45 - 50 km</Text>
                <Text style={dynamicStyles.feeBreakdownValue}>5,000 FCFA</Text>
              </View>
            </View>

            <View style={dynamicStyles.feeInfoCard}>
              <Ionicons name="information-circle" size={20} color={colors.primary} />
              <Text style={dynamicStyles.feeInfoText}>
                {t('deliveryFrom')} {RESTAURANT_LOCATION.address}
              </Text>
            </View>

            <TouchableOpacity style={[dynamicStyles.calculateBtn, isCalculatingDistance && { opacity: 0.6 }]} onPress={calculateDeliveryFee} disabled={isCalculatingDistance}>
              {isCalculatingDistance ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={dynamicStyles.calculateBtnText}>{t('calculateDeliveryFee')}</Text>
              )}
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>

      {/* Payment Modal */}
      <Modal visible={orderStep === 'payment'} animationType="slide">
        <View style={dynamicStyles.modalContainer}>
          <View style={dynamicStyles.modalHeader}>
            <TouchableOpacity onPress={() => setOrderStep(orderType === 'delivery' ? 'deliveryAddress' : 'orderType')}>
              <Ionicons name="arrow-back" size={24} color={colors.textDark} />
            </TouchableOpacity>
            <Text style={dynamicStyles.modalTitle}>{t('payment')}</Text>
            <View style={{ width: 24 }} />
          </View>
          <ScrollView style={dynamicStyles.modalContent}>
            <View style={dynamicStyles.summaryCard}>
              <Text style={dynamicStyles.summaryTitle}>{t('orderSummary')}</Text>
              <View style={dynamicStyles.summaryRow}>
                <Text style={dynamicStyles.summaryLabel}>{t('orderType')}</Text>
                <Text style={dynamicStyles.summaryValue}>{orderType === 'delivery' ? '🚚 ' + t('delivery') : '🏃 ' + t('pickup')}</Text>
              </View>
              {orderType === 'delivery' && (
                <>
                  <View style={dynamicStyles.summaryRow}>
                    <Text style={dynamicStyles.summaryLabel}>{t('deliveryTo')}</Text>
                    <Text style={dynamicStyles.summaryValue}>{deliveryAddress.quarter}, {deliveryAddress.town}</Text>
                  </View>
                  {deliveryDistance && (
                    <View style={dynamicStyles.summaryRow}>
                      <Text style={dynamicStyles.summaryLabel}>{t('distance')}</Text>
                      <Text style={dynamicStyles.summaryValue}>{deliveryDistance} km</Text>
                    </View>
                  )}
                </>
              )}
              <View style={dynamicStyles.summaryRow}>
                <Text style={dynamicStyles.summaryLabel}>{t('items')} ({cartItemCount()})</Text>
                <Text style={dynamicStyles.summaryValue}>{cartTotal().toLocaleString()} FCFA</Text>
              </View>
              {deliveryFee > 0 && (
                <View style={dynamicStyles.summaryRow}>
                  <Text style={dynamicStyles.summaryLabel}>{t('deliveryFee')}</Text>
                  <Text style={dynamicStyles.summaryValue}>{deliveryFee.toLocaleString()} FCFA</Text>
                </View>
              )}
              <View style={[dynamicStyles.summaryRow, { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 12, marginTop: 8 }]}>
                <Text style={dynamicStyles.summaryTotalLabel}>{t('total')}</Text>
                <Text style={dynamicStyles.summaryTotalValue}>{(cartTotal() + deliveryFee).toLocaleString()} FCFA</Text>
              </View>
              {orderConfirmed && (
                <View style={dynamicStyles.confirmedBadge}>
                  <Ionicons name="checkmark-circle" size={16} color={colors.success} />
                  <Text style={[dynamicStyles.confirmedText, { color: colors.success }]}>{t('orderConfirmedByRestaurant')}</Text>
                </View>
              )}
            </View>

            {orderConfirmed ? (
              <>
                <Text style={dynamicStyles.paymentLabel}>{t('selectPayment')}</Text>
                <TouchableOpacity style={[dynamicStyles.paymentOption, selectedPayment === 'orange' && dynamicStyles.paymentOptionActive]} onPress={() => setSelectedPayment('orange')}>
                  <View style={[dynamicStyles.paymentIcon, { backgroundColor: '#FF6600' }]}><Text style={dynamicStyles.paymentIconText}>OM</Text></View>
                  <View style={{ flex: 1 }}><Text style={dynamicStyles.paymentMethodName}>{t('orangeMoney')}</Text><Text style={dynamicStyles.paymentMethodDesc}>{t('payWithOrange')}</Text></View>
                  {selectedPayment === 'orange' && <Ionicons name="checkmark-circle" size={24} color="#FF6600" />}
                </TouchableOpacity>
                <TouchableOpacity style={[dynamicStyles.paymentOption, selectedPayment === 'mtn' && dynamicStyles.paymentOptionActive]} onPress={() => setSelectedPayment('mtn')}>
                  <View style={[dynamicStyles.paymentIcon, { backgroundColor: '#FFCC00' }]}><Text style={[dynamicStyles.paymentIconText, { color: '#000' }]}>MoMo</Text></View>
                  <View style={{ flex: 1 }}><Text style={dynamicStyles.paymentMethodName}>{t('mtnMoMo')}</Text><Text style={dynamicStyles.paymentMethodDesc}>{t('payWithMtn')}</Text></View>
                  {selectedPayment === 'mtn' && <Ionicons name="checkmark-circle" size={24} color="#FFCC00" />}
                </TouchableOpacity>
                <Text style={dynamicStyles.paymentLabel}>{t('phoneNumber')}</Text>
                <View style={dynamicStyles.phoneInput}>
                  <Text style={dynamicStyles.phonePrefix}>+237</Text>
                  <TextInput style={dynamicStyles.phoneField} placeholder="6XX XXX XXX" placeholderTextColor={colors.placeholder} keyboardType="phone-pad" maxLength={9} value={phoneNumber} onChangeText={setPhoneNumber} />
                </View>
                <TouchableOpacity style={[dynamicStyles.payBtn, isProcessing && { opacity: 0.6 }]} onPress={processPayment} disabled={isProcessing}>
                  {isProcessing ? <ActivityIndicator color="#FFF" /> : (
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                      <Ionicons name="lock-closed" size={18} color="#FFF" />
                      <Text style={dynamicStyles.payBtnText}>{t('pay')} {(cartTotal() + deliveryFee).toLocaleString()} FCFA</Text>
                    </View>
                  )}
                </TouchableOpacity>
              </>
            ) : (
              <View style={dynamicStyles.waitingCard}>
                <ActivityIndicator size="large" color={colors.primary} />
                <Text style={dynamicStyles.waitingText}>{t('waitingForRestaurant')}</Text>
                <Text style={dynamicStyles.waitingSubtext}>{t('restaurantWillConfirm')}</Text>
              </View>
            )}
          </ScrollView>
        </View>
      </Modal>

      {/* Chat Modal */}
      <Modal visible={showChatModal} animationType="slide" onRequestClose={() => setShowChatModal(false)}>
        <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.background }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={dynamicStyles.ch}>
            <TouchableOpacity onPress={() => { setShowChatModal(false); setEditingMessage(null); setNewMessage(''); }}>
              <Ionicons name="chevron-back" size={24} color={colors.textDark} />
            </TouchableOpacity>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={dynamicStyles.av}><Ionicons name="person" size={20} color="#FFF" /></View>
              <View>
                <Text style={{ fontWeight: '600', color: colors.textDark }}>E-Chicken Support</Text>
                <Text style={{ fontSize: 12, color: colors.success }}>🟢 Online</Text>
              </View>
            </View>
            <TouchableOpacity onPress={clearMsgs}><Ionicons name="trash-outline" size={22} color={colors.delete} /></TouchableOpacity>
          </View>
          <FlatList ref={chatListRef} data={chatMessages} keyExtractor={item => item.id} style={{ flex: 1, backgroundColor: colors.card }} contentContainerStyle={{ padding: 16 }} onContentSizeChange={() => chatListRef.current?.scrollToEnd({ animated: true })} renderItem={({ item }) => (
            <TouchableOpacity onLongPress={() => longPress(item)} style={[dynamicStyles.bb, item.sender === 'user' ? dynamicStyles.ub : dynamicStyles.sb]}>
              <Text style={[dynamicStyles.mt, item.sender === 'user' ? { color: '#FFF' } : { color: colors.textDark }]}>{item.text}</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 4, marginTop: 4 }}>
                {item.edited && <Text style={{ fontSize: 10, color: colors.textGray, fontStyle: 'italic' }}>(edited)</Text>}
                <Text style={[dynamicStyles.tt, item.sender === 'user' ? { color: 'rgba(255,255,255,0.7)' } : { color: colors.textGray }]}>{fmtTime(item.timestamp)}</Text>
              </View>
            </TouchableOpacity>
          )} ListFooterComponent={isTyping ? <View style={dynamicStyles.tyr}><View style={dynamicStyles.tyd} /><View style={dynamicStyles.tyd} /><View style={dynamicStyles.tyd} /></View> : null} />
          {editingMessage && (
            <View style={dynamicStyles.eb}>
              <Ionicons name="pencil" size={16} color={colors.primary} />
              <Text style={{ flex: 1, fontSize: 13, color: colors.textDark }}>Editing message</Text>
              <TouchableOpacity onPress={() => { setEditingMessage(null); setNewMessage(''); }}><Ionicons name="close-circle" size={20} color={colors.textGray} /></TouchableOpacity>
            </View>
          )}
          <View style={dynamicStyles.ir}>
            <TextInput style={dynamicStyles.inp} placeholder="Type a message..." placeholderTextColor={colors.placeholder} value={newMessage} onChangeText={setNewMessage} multiline maxLength={500} />
            <TouchableOpacity style={[dynamicStyles.sb2, !newMessage.trim() && { backgroundColor: colors.secondary }]} onPress={sendMsg} disabled={!newMessage.trim()}>
              <Ionicons name={editingMessage ? "checkmark" : "send"} size={20} color={newMessage.trim() ? '#FFF' : colors.textGray} />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* Customize Modal */}
      <Modal visible={showCustomizeModal} animationType="slide" onRequestClose={() => setShowCustomizeModal(false)}>
        {selectedItem && (
          <View style={dynamicStyles.modalContainer}>
            <View style={dynamicStyles.modalHeader}>
              <TouchableOpacity onPress={() => setShowCustomizeModal(false)}><Ionicons name="close" size={24} color={colors.textDark} /></TouchableOpacity>
              <Text style={dynamicStyles.modalTitle}>{t('customizeYourOrder')}</Text>
              <View style={{ width: 24 }} />
            </View>
            <ScrollView style={dynamicStyles.modalContent}>
              <View style={dynamicStyles.selectedCard}>
                <Image source={selectedItem.image} style={dynamicStyles.selectedImg} />
                <View style={{ flex: 1 }}><Text style={dynamicStyles.selectedName}>{selectedItem.name}</Text><Text style={dynamicStyles.selectedPrice}>{t('basePrice')} {selectedItem.price.toLocaleString()} FCFA</Text></View>
              </View>
              {['spiceLevel', 'cookingPreference', 'extras', 'sides'].map(group => (
                <View key={group} style={dynamicStyles.group}>
                  <Text style={dynamicStyles.groupTitle}>
                    {group === 'spiceLevel' ? t('spiceLevel') : group === 'cookingPreference' ? t('cookingPreference') : group === 'extras' ? `${t('extras')} (+500 FCFA ${t('each')})` : `${t('sides')} (+300 FCFA ${t('each')})`}
                  </Text>
                  <View style={dynamicStyles.chipGrid}>
                    {CUSTOMIZATION_OPTIONS[group].map(option => (
                      <TouchableOpacity key={option} style={[dynamicStyles.chip, (group === 'spiceLevel' || group === 'cookingPreference') ? (customizations[group as keyof Customizations] === option && dynamicStyles.chipActive) : ((customizations[group as keyof Customizations] as string[])?.includes(option) && dynamicStyles.chipActive)]} onPress={() => (group === 'spiceLevel' || group === 'cookingPreference') ? setCustomizations(prev => ({ ...prev, [group]: option })) : toggleCustomOption(group, option)}>
                        <Text style={[dynamicStyles.chipText, (group === 'spiceLevel' || group === 'cookingPreference') ? (customizations[group as keyof Customizations] === option && dynamicStyles.chipTextActive) : ((customizations[group as keyof Customizations] as string[])?.includes(option) && dynamicStyles.chipTextActive)]}>{option}</Text>
                        {(group === 'extras' || group === 'sides') && (customizations[group as keyof Customizations] as string[])?.includes(option) && <Ionicons name="checkmark" size={14} color="#FFF" style={{ marginLeft: 4 }} />}
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              ))}
              <View style={dynamicStyles.group}>
                <Text style={dynamicStyles.groupTitle}>{t('specialInstructions')}</Text>
                <TextInput style={dynamicStyles.instructionsInput} placeholder={t('anySpecialRequests')} placeholderTextColor={colors.placeholder} multiline numberOfLines={3} value={customizations.specialInstructions} onChangeText={(text) => setCustomizations(prev => ({ ...prev, specialInstructions: text }))} />
              </View>
              <View style={dynamicStyles.totalCard}>
                <Text style={dynamicStyles.totalLabel}>{t('totalPrice')}</Text>
                <Text style={dynamicStyles.totalValue}>{getTotalPrice().toLocaleString()} FCFA</Text>
              </View>
            </ScrollView>
            <View style={dynamicStyles.modalFooter}>
              <TouchableOpacity style={dynamicStyles.addToCartBtn} onPress={() => addToCart(selectedItem, true)}>
                <Text style={dynamicStyles.addToCartText}>{t('addToCart')}</Text>
                <Ionicons name="cart" size={20} color="#FFF" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Modal>
    </View>
  );
}