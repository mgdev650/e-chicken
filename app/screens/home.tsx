import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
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
  Alert
} from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_MARGIN = 8;
const CONTAINER_PADDING = 16;
const TOTAL_HORIZONTAL_SPACING = (CONTAINER_PADDING * 2) + (CARD_MARGIN * 2);
const CARD_WIDTH = (SCREEN_WIDTH - TOTAL_HORIZONTAL_SPACING) / 2;

const COLORS = {
  primary: '#E36E2B',
  secondary: '#F8F3EC',
  textDark: '#1A1A1A',
  textGray: '#8E8E93',
  background: '#F2F2F7',
  white: '#FFFFFF',
};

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

export default function Home() {
  const [activeMenuTab, setActiveMenuTab] = useState<string>('meals');
  const [meals, setMeals] = useState<GrillItem[]>(CAMEROON_GRILLS);
  const [drinks, setDrinks] = useState<DrinkItem[]>(CAMEROON_DRINKS);
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [showCustomizeModal, setShowCustomizeModal] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<GrillItem | null>(null);
  const [customizations, setCustomizations] = useState<Customizations>({ 
    spiceLevel: 'Medium', 
    extras: [], 
    cookingPreference: 'Well Done', 
    sides: [], 
    specialInstructions: '' 
  });
  const flatListRef = useRef<FlatList>(null);
  const carouselTimerRef = useRef<NodeJS.Timeout | null>(null);

  const carouselData: CarouselItem[] = [
    { id: '1', title: 'Poulet DG Special', subtitle: 'Premium Chicken Experience', discount: '20% OFF', image: require('../../assets/images/grill/poulet-DG.jpg'), color: '#E36E2B' },
    { id: '2', title: 'Weekend Grill Party', subtitle: 'Family Combo Deals', discount: 'Buy 2 Get 1', image: require('../../assets/images/grill/grill-party.jpg'), color: '#2E7D32' },
    { id: '3', title: 'New: Poulet Fumé', subtitle: 'Traditional Smoked Flavor', discount: 'Try Now', image: require('../../assets/images/grill/poulet-braisse.jpg'), color: '#6D4C41' },
    { id: '4', title: 'Chills & Drinks', subtitle: 'Refreshing Combos', discount: '30% OFF', image: require('../../assets/images/grill/drinks/drinks-party.jpeg'), color: '#0277BD' },
  ];

  useFocusEffect(
    useCallback(() => { 
      loadFavorites(); 
    }, [])
  );

  useEffect(() => {
    startCarouselTimer();
    return () => { 
      if (carouselTimerRef.current) {
        clearInterval(carouselTimerRef.current);
      }
    };
  }, []);

  const loadFavorites = async () => {
    try {
      const favorites = await AsyncStorage.getItem('favorites');
      if (favorites) {
        const favList = JSON.parse(favorites);
        setMeals(prev => prev.map(g => ({ 
          ...g, 
          isFavorite: favList.some((f: any) => f.id === g.id && f.type === 'grill') 
        })));
        setDrinks(prev => prev.map(d => ({ 
          ...d, 
          isFavorite: favList.some((f: any) => f.id === d.id && f.type === 'drink') 
        })));
      }
    } catch (e) {
      console.error('Error loading favorites:', e);
    }
  };

  const startCarouselTimer = useCallback(() => {
    if (carouselTimerRef.current) {
      clearInterval(carouselTimerRef.current);
    }
    carouselTimerRef.current = setInterval(() => {
      setCurrentSlide(prev => {
        const nextSlide = (prev + 1) % carouselData.length;
        if (flatListRef.current) {
          flatListRef.current.scrollToIndex({ index: nextSlide, animated: true });
        }
        return nextSlide;
      });
    }, 4000);
  }, []);

  const handleCarouselScroll = useCallback((index: number) => {
    setCurrentSlide(index);
    startCarouselTimer();
  }, [startCarouselTimer]);

  const toggleFavorite = async (item: GrillItem | DrinkItem, type: string) => {
    try {
      const favorites = await AsyncStorage.getItem('favorites');
      let favoritesList = favorites ? JSON.parse(favorites) : [];
      
      // Remove image property before saving to AsyncStorage
      const { image, ...itemWithoutImage } = item;
      const itemWithType = { ...itemWithoutImage, type, addedAt: new Date().toISOString() };
      
      const existingIndex = favoritesList.findIndex((fav: any) => fav.id === item.id && fav.type === type);
      
      if (existingIndex > -1) { 
        favoritesList.splice(existingIndex, 1); 
      } else { 
        favoritesList.push(itemWithType); 
      }
      
      await AsyncStorage.setItem('favorites', JSON.stringify(favoritesList));
      
      if (type === 'grill') {
        setMeals(prev => prev.map(g => g.id === item.id ? { ...g, isFavorite: !g.isFavorite } : g));
      } else {
        setDrinks(prev => prev.map(d => d.id === item.id ? { ...d, isFavorite: !d.isFavorite } : d));
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      Alert.alert('Error', 'Failed to update favorites');
    }
  };

  const openCustomizeModal = (item: GrillItem) => {
    setSelectedItem(item);
    setCustomizations({ 
      spiceLevel: item.spiceLevel || 'Medium', 
      extras: [], 
      cookingPreference: 'Well Done', 
      sides: [], 
      specialInstructions: '' 
    });
    setShowCustomizeModal(true);
  };

  const toggleCustomOption = (category: string, option: string) => {
    setCustomizations(prev => {
      const current = [...(prev[category as keyof Customizations] as string[] || [])];
      const index = current.indexOf(option);
      if (index > -1) { 
        current.splice(index, 1); 
      } else { 
        current.push(option); 
      }
      return { ...prev, [category]: current };
    });
  };

  const addToCart = async (item: GrillItem | DrinkItem, customized: boolean = false) => {
    try {
      const cart = await AsyncStorage.getItem('cart');
      let cartList = cart ? JSON.parse(cart) : [];
      const extrasCount = customizations.extras ? customizations.extras.length : 0;
      const sidesCount = customizations.sides ? customizations.sides.length : 0;
      
      // Remove image property before saving to AsyncStorage
      const { image, ...itemWithoutImage } = item;
      const cartItem = {
        ...itemWithoutImage,
        customized,
        customizations: customized ? customizations : null,
        quantity: 1,
        totalPrice: customized ? item.price + extrasCount * 500 + sidesCount * 300 : item.price,
        addedAt: new Date().toISOString(),
      };
      
      cartList.push(cartItem);
      await AsyncStorage.setItem('cart', JSON.stringify(cartList));
      setShowCustomizeModal(false);
      Alert.alert('Added to Cart', `${item.name} added to orders!`);
    } catch (error) {
      console.error('Error adding to cart:', error);
      Alert.alert('Error', 'Failed to add item to cart');
    }
  };

  const getTotalPrice = (): number => {
    if (!selectedItem) return 0;
    const extrasCount = customizations.extras ? customizations.extras.length : 0;
    const sidesCount = customizations.sides ? customizations.sides.length : 0;
    return selectedItem.price + extrasCount * 500 + sidesCount * 300;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.carouselSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitleSmall}>🔥 Special Offers</Text>
            <TouchableOpacity><Text style={styles.seeAllText}>See All</Text></TouchableOpacity>
          </View>
          <FlatList 
            ref={flatListRef} 
            data={carouselData} 
            renderItem={({ item }) => (
            <View style={[styles.carouselItem, { backgroundColor: item.color }]}>
              <Image source={item.image} style={styles.carouselBg} />
              <View style={styles.carouselOverlay}>
                <View style={styles.carouselContent}>
                  <View style={styles.discountBadge}><Text style={styles.discountText}>{item.discount}</Text></View>
                  <Text style={styles.carouselTitle}>{item.title}</Text>
                  <Text style={styles.carouselSubtitle}>{item.subtitle}</Text>
                  <TouchableOpacity style={styles.carouselBtn}><Text style={styles.carouselBtnText}>Order Now</Text><Ionicons name="arrow-forward" size={16} color="#FFF" /></TouchableOpacity>
                </View>
              </View>
            </View>
          )} 
            keyExtractor={item => item.id} 
            horizontal 
            pagingEnabled 
            showsHorizontalScrollIndicator={false} 
            onMomentumScrollEnd={(e) => { 
              const i = Math.round(e.nativeEvent.contentOffset.x / (SCREEN_WIDTH - 32)); 
              handleCarouselScroll(i); 
            }} 
            style={styles.carouselList} 
            getItemLayout={(_, index) => ({ 
              length: SCREEN_WIDTH - 32, 
              offset: (SCREEN_WIDTH - 32) * index, 
              index 
            })} 
          />
          <View style={styles.indicators}>{carouselData.map((_, i) => (
            <TouchableOpacity key={i} onPress={() => { handleCarouselScroll(i); flatListRef.current?.scrollToIndex({ index: i, animated: true }); }}>
              <View style={[styles.dot, currentSlide === i && styles.dotActive]} />
            </TouchableOpacity>
          ))}</View>
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.menuTitle}>🍽️ Our Menu</Text>
          <View style={styles.tabs}>
            {['meals', 'customized', 'chills'].map(tab => (
              <TouchableOpacity key={tab} style={[styles.tab, activeMenuTab === tab && styles.tabActive]} onPress={() => setActiveMenuTab(tab)}>
                <Ionicons name={tab === 'meals' ? 'flame' : tab === 'customized' ? 'create' : 'cafe'} size={18} color={activeMenuTab === tab ? COLORS.white : COLORS.textGray} />
                <Text style={[styles.tabText, activeMenuTab === tab && styles.tabTextActive]}>{tab.charAt(0).toUpperCase() + tab.slice(1)}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {activeMenuTab === 'meals' && meals.map(item => (
            <View key={item.id} style={styles.menuItem}>
              <TouchableOpacity style={styles.favBtn} onPress={() => toggleFavorite(item, 'grill')}>
                <Ionicons name={item.isFavorite ? "heart" : "heart-outline"} size={20} color={item.isFavorite ? "#FF3B30" : COLORS.textGray} />
              </TouchableOpacity>
              <Image source={item.image} style={styles.menuImg} />
              <View style={styles.menuInfo}>
                <View style={styles.catBadge}><Text style={styles.catText}>{item.category}</Text></View>
                <Text style={styles.menuName}>{item.name}</Text>
                <Text style={styles.menuDesc} numberOfLines={2}>{item.description}</Text>
                <View style={styles.metaRow}>
                  <View style={styles.meta}><Ionicons name="flame-outline" size={14} color={COLORS.primary} /><Text style={styles.metaText}>{item.spiceLevel}</Text></View>
                  <View style={styles.meta}><Ionicons name="time-outline" size={14} color={COLORS.primary} /><Text style={styles.metaText}>{item.prepTime}</Text></View>
                </View>
                <View style={styles.bottomRow}>
                  <Text style={styles.price}>{item.price.toLocaleString()} FCFA</Text>
                  <View style={styles.actions}>
                    <TouchableOpacity style={styles.customBtn} onPress={() => openCustomizeModal(item)}>
                      <Ionicons name="create-outline" size={16} color={COLORS.primary} /><Text style={styles.customText}>Customize</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.addBtn} onPress={() => addToCart(item)}>
                      <Ionicons name="add" size={20} color="#FFF" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          ))}

          {activeMenuTab === 'customized' && (
            <View style={styles.customSection}>
              <Text style={styles.customTitle}>Create Your Own Chicken</Text>
              <Text style={styles.customSub}>Choose your preferred chicken and customize it your way</Text>
              <View style={styles.customCard}>
                <Text style={styles.customLabel}>Select Base Chicken</Text>
                {meals.slice(0, 4).map(grill => (
                  <TouchableOpacity key={grill.id} style={styles.baseOption} onPress={() => openCustomizeModal(grill)}>
                    <View style={styles.baseInfo}>
                      <Image source={grill.image} style={styles.baseImg} />
                      <View style={{ flex: 1 }}><Text style={styles.baseName}>{grill.name}</Text><Text style={styles.basePrice}>From {grill.price.toLocaleString()} FCFA</Text></View>
                    </View>
                    <Ionicons name="create-outline" size={20} color={COLORS.primary} />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {activeMenuTab === 'chills' && (
            <FlatList 
              data={drinks} 
              renderItem={({ item, index }) => (
              <View style={[styles.drinkItem, index % 2 === 0 ? { marginRight: CARD_MARGIN } : { marginLeft: CARD_MARGIN }]}>
                <TouchableOpacity style={styles.drinkFav} onPress={() => toggleFavorite(item, 'drink')}>
                  <Ionicons name={item.isFavorite ? "heart" : "heart-outline"} size={16} color={item.isFavorite ? "#FF3B30" : COLORS.textGray} />
                </TouchableOpacity>
                <Image source={item.image} style={styles.drinkImg} />
                <View style={styles.drinkInfo}>
                  <View style={styles.drinkCat}><Text style={styles.drinkCatText}>{item.category}</Text></View>
                  <Text style={styles.drinkName}>{item.name}</Text>
                  <Text style={styles.drinkDesc} numberOfLines={2}>{item.description}</Text>
                  <View style={styles.drinkBottom}>
                    <Text style={styles.drinkPrice}>{item.price.toLocaleString()} FCFA</Text>
                    <TouchableOpacity style={styles.drinkAdd} onPress={() => addToCart(item)}>
                      <Ionicons name="add" size={18} color="#FFF" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )} 
              keyExtractor={item => item.id} 
              numColumns={2} 
              scrollEnabled={false} 
              columnWrapperStyle={{ justifyContent: 'space-between' }} 
              contentContainerStyle={{ paddingBottom: 16 }} 
            />
          )}
        </View>
      </ScrollView>

      <Modal visible={showCustomizeModal} animationType="slide" onRequestClose={() => setShowCustomizeModal(false)}>
        {selectedItem && (
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setShowCustomizeModal(false)}><Ionicons name="close" size={24} color={COLORS.textDark} /></TouchableOpacity>
              <Text style={styles.modalTitle}>Customize Your Order</Text>
              <View style={{ width: 24 }} />
            </View>
            <ScrollView style={styles.modalContent}>
              <View style={styles.selectedCard}>
                <Image source={selectedItem.image} style={styles.selectedImg} />
                <View style={{ flex: 1 }}><Text style={styles.selectedName}>{selectedItem.name}</Text><Text style={styles.selectedPrice}>Base Price: {selectedItem.price.toLocaleString()} FCFA</Text></View>
              </View>
              {['spiceLevel', 'cookingPreference', 'extras', 'sides'].map(group => (
                <View key={group} style={styles.group}>
                  <Text style={styles.groupTitle}>
                    {group === 'spiceLevel' ? 'Spice Level' : 
                     group === 'cookingPreference' ? 'Cooking Preference' : 
                     group === 'extras' ? 'Extras (+500 FCFA each)' : 
                     'Sides (+300 FCFA each)'}
                  </Text>
                  <View style={styles.chipGrid}>
                    {CUSTOMIZATION_OPTIONS[group].map(option => (
                      <TouchableOpacity 
                        key={option} 
                        style={[
                          styles.chip, 
                          (group === 'spiceLevel' || group === 'cookingPreference') 
                            ? (customizations[group as keyof Customizations] === option && styles.chipActive)
                            : ((customizations[group as keyof Customizations] as string[])?.includes(option) && styles.chipActive)
                        ]} 
                        onPress={() => 
                          (group === 'spiceLevel' || group === 'cookingPreference') 
                            ? setCustomizations(prev => ({ ...prev, [group]: option })) 
                            : toggleCustomOption(group, option)
                        }
                      >
                        <Text style={[
                          styles.chipText, 
                          (group === 'spiceLevel' || group === 'cookingPreference') 
                            ? (customizations[group as keyof Customizations] === option && styles.chipTextActive)
                            : ((customizations[group as keyof Customizations] as string[])?.includes(option) && styles.chipTextActive)
                        ]}>{option}</Text>
                        {(group === 'extras' || group === 'sides') && 
                          (customizations[group as keyof Customizations] as string[])?.includes(option) && 
                          <Ionicons name="checkmark" size={14} color="#FFF" style={{ marginLeft: 4 }} />
                        }
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              ))}
              <View style={styles.group}>
                <Text style={styles.groupTitle}>Special Instructions</Text>
                <TextInput 
                  style={styles.instructionsInput} 
                  placeholder="Any special requests?" 
                  placeholderTextColor={COLORS.textGray} 
                  multiline 
                  numberOfLines={3} 
                  value={customizations.specialInstructions} 
                  onChangeText={(text) => setCustomizations(prev => ({ ...prev, specialInstructions: text }))} 
                />
              </View>
              <View style={styles.totalCard}>
                <Text style={styles.totalLabel}>Total Price:</Text>
                <Text style={styles.totalValue}>{getTotalPrice().toLocaleString()} FCFA</Text>
              </View>
            </ScrollView>
            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.addToCartBtn} onPress={() => addToCart(selectedItem, true)}>
                <Text style={styles.addToCartText}>Add to Cart</Text>
                <Ionicons name="cart" size={20} color="#FFF" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollView: { flex: 1 },
  carouselSection: { marginTop: 16, marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginBottom: 12 },
  sectionTitleSmall: { fontSize: 16, fontWeight: '700', color: COLORS.textDark },
  seeAllText: { fontSize: 14, color: COLORS.primary, fontWeight: '600' },
  carouselList: { marginBottom: 12 },
  carouselItem: { width: SCREEN_WIDTH - 32, height: 200, marginHorizontal: 16, borderRadius: 20, overflow: 'hidden' },
  carouselBg: { position: 'absolute', width: '100%', height: '100%', resizeMode: 'cover' },
  carouselOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center' },
  carouselContent: { padding: 24 },
  discountBadge: { backgroundColor: 'rgba(255,255,255,0.3)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12, alignSelf: 'flex-start', marginBottom: 8 },
  discountText: { color: '#FFF', fontSize: 12, fontWeight: '700' },
  carouselTitle: { fontSize: 28, fontWeight: '800', color: '#FFF', marginBottom: 4 },
  carouselSubtitle: { fontSize: 15, color: 'rgba(255,255,255,0.95)', marginBottom: 16 },
  carouselBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primary, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, alignSelf: 'flex-start', gap: 6 },
  carouselBtnText: { color: '#FFF', fontSize: 14, fontWeight: '600' },
  indicators: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 8 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#D1D1D6' },
  dotActive: { backgroundColor: COLORS.primary, width: 20 },
  menuSection: { paddingHorizontal: 16 },
  menuTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textDark, marginBottom: 16 },
  tabs: { flexDirection: 'row', backgroundColor: COLORS.white, borderRadius: 16, padding: 4, marginBottom: 20, ...Platform.select({ ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8 }, android: { elevation: 3 } }) },
  tab: { flex: 1, flexDirection: 'row', paddingVertical: 10, alignItems: 'center', justifyContent: 'center', borderRadius: 14, gap: 6 },
  tabActive: { backgroundColor: COLORS.primary },
  tabText: { fontSize: 13, fontWeight: '500', color: COLORS.textGray },
  tabTextActive: { color: COLORS.white, fontWeight: '600' },
  menuItem: { backgroundColor: COLORS.white, borderRadius: 16, overflow: 'hidden', marginBottom: 16, ...Platform.select({ ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8 }, android: { elevation: 3 } }) },
  favBtn: { position: 'absolute', top: 12, right: 12, zIndex: 10, backgroundColor: COLORS.white, borderRadius: 20, padding: 6 },
  menuImg: { width: '100%', height: 200, resizeMode: 'cover' },
  menuInfo: { padding: 16 },
  catBadge: { marginBottom: 6 },
  catText: { fontSize: 11, color: COLORS.primary, fontWeight: '600', backgroundColor: COLORS.secondary, paddingHorizontal: 10, paddingVertical: 3, borderRadius: 8, overflow: 'hidden' },
  menuName: { fontSize: 18, fontWeight: '700', color: COLORS.textDark, marginBottom: 4 },
  menuDesc: { fontSize: 13, color: COLORS.textGray, lineHeight: 18, marginBottom: 12 },
  metaRow: { flexDirection: 'row', gap: 16, marginBottom: 12 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 12, color: COLORS.primary, fontWeight: '500' },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 18, fontWeight: '800', color: COLORS.primary },
  actions: { flexDirection: 'row', gap: 8 },
  customBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: COLORS.secondary, borderWidth: 1, borderColor: COLORS.primary + '30' },
  customText: { fontSize: 12, color: COLORS.primary, fontWeight: '600' },
  addBtn: { backgroundColor: COLORS.primary, width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  customSection: { marginBottom: 20 },
  customTitle: { fontSize: 20, fontWeight: '700', color: COLORS.textDark, marginBottom: 4 },
  customSub: { fontSize: 14, color: COLORS.textGray, marginBottom: 20 },
  customCard: { backgroundColor: COLORS.white, borderRadius: 16, padding: 16 },
  customLabel: { fontSize: 16, fontWeight: '600', color: COLORS.textDark, marginBottom: 12 },
  baseOption: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 8, borderRadius: 12, marginBottom: 8, backgroundColor: COLORS.secondary },
  baseInfo: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  baseImg: { width: 60, height: 60, borderRadius: 12, resizeMode: 'cover' },
  baseName: { fontSize: 15, fontWeight: '600', color: COLORS.textDark },
  basePrice: { fontSize: 13, color: COLORS.primary, fontWeight: '500' },
  drinkItem: { width: CARD_WIDTH, backgroundColor: COLORS.white, borderRadius: 16, overflow: 'hidden', marginBottom: 16 },
  drinkFav: { position: 'absolute', top: 8, right: 8, zIndex: 10, backgroundColor: COLORS.white, borderRadius: 16, padding: 4 },
  drinkImg: { width: '100%', height: 120, resizeMode: 'cover' },
  drinkInfo: { padding: 12 },
  drinkCat: { marginBottom: 4 },
  drinkCatText: { fontSize: 10, color: COLORS.primary, fontWeight: '600', backgroundColor: COLORS.secondary, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, overflow: 'hidden' },
  drinkName: { fontSize: 14, fontWeight: '600', color: COLORS.textDark, marginBottom: 4 },
  drinkDesc: { fontSize: 11, color: COLORS.textGray, lineHeight: 16, marginBottom: 10 },
  drinkBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  drinkPrice: { fontSize: 15, fontWeight: '700', color: COLORS.primary },
  drinkAdd: { backgroundColor: COLORS.primary, width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  modalContainer: { flex: 1, backgroundColor: COLORS.background },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12, backgroundColor: COLORS.white, borderBottomWidth: 0.5, borderBottomColor: 'rgba(0,0,0,0.1)' },
  modalTitle: { fontSize: 17, fontWeight: '600', color: COLORS.textDark },
  modalContent: { flex: 1, padding: 16 },
  selectedCard: { backgroundColor: COLORS.white, borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 20 },
  selectedImg: { width: 80, height: 80, borderRadius: 12, resizeMode: 'cover' },
  selectedName: { fontSize: 18, fontWeight: '700', color: COLORS.textDark, marginBottom: 4 },
  selectedPrice: { fontSize: 14, color: COLORS.primary, fontWeight: '600' },
  group: { marginBottom: 20 },
  groupTitle: { fontSize: 15, fontWeight: '600', color: COLORS.textDark, marginBottom: 12 },
  chipGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: COLORS.white, borderWidth: 1, borderColor: '#E5E5EA' },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: 13, color: COLORS.textDark, fontWeight: '500' },
  chipTextActive: { color: COLORS.white },
  instructionsInput: { backgroundColor: COLORS.white, borderRadius: 12, padding: 12, fontSize: 14, color: COLORS.textDark, minHeight: 80, textAlignVertical: 'top', borderWidth: 1, borderColor: '#E5E5EA' },
  totalCard: { backgroundColor: COLORS.primary, borderRadius: 16, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  totalLabel: { fontSize: 16, fontWeight: '600', color: COLORS.white },
  totalValue: { fontSize: 20, fontWeight: '800', color: COLORS.white },
  modalFooter: { padding: 16, backgroundColor: COLORS.white, borderTopWidth: 0.5, borderTopColor: 'rgba(0,0,0,0.1)' },
  addToCartBtn: { backgroundColor: COLORS.primary, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, paddingVertical: 16, borderRadius: 16 },
  addToCartText: { color: COLORS.white, fontSize: 16, fontWeight: '700' },
});