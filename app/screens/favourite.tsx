import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { Alert, FlatList, Image, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const COLORS = { 
  primary: '#E36E2B', 
  secondary: '#F8F3EC', 
  textDark: '#1A1A1A', 
  textGray: '#8E8E93', 
  background: '#F2F2F7', 
  white: '#FFFFFF', 
  favoriteRed: '#FF3B30' 
};

interface FavoriteItem {
  id: string;
  type: string;
  name: string;
  description: string;
  price: number;
  spiceLevel?: string;
  prepTime?: string;
  category: string;
  addedAt: string;
}

const getImageSource = (item: FavoriteItem) => {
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

export default function Favourite() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [activeTab, setActiveTab] = useState<string>('all');

  useFocusEffect(useCallback(() => { 
    loadFavorites(); 
  }, []));

  const loadFavorites = async () => { 
    try { 
      const s = await AsyncStorage.getItem('favorites');
      console.log('Loaded favorites:', s);
      if (s) {
        const parsed = JSON.parse(s);
        console.log('Parsed favorites:', parsed);
        setFavorites(parsed); 
      } else {
        setFavorites([]);
      }
    } catch (e) {
      console.error('Error loading favorites:', e);
      setFavorites([]);
    }
  };
  
  const removeFavorite = async (id: string, type: string) => { 
    const u = favorites.filter(f => !(f.id === id && f.type === type)); 
    setFavorites(u); 
    await AsyncStorage.setItem('favorites', JSON.stringify(u)); 
    Alert.alert('Removed', 'Item removed from favorites');
  };
  
  const clearAll = () => { 
    Alert.alert('Clear All', 'Remove all favorites?', [
      { text: 'Cancel', style: 'cancel' }, 
      { text: 'Clear', style: 'destructive', onPress: async () => { 
        setFavorites([]); 
        await AsyncStorage.removeItem('favorites'); 
        Alert.alert('Cleared', 'All favorites have been removed');
      }}
    ]); 
  };
  
  const filtered = favorites.filter(f => { 
    if (activeTab === 'grills') return f.type === 'grill'; 
    if (activeTab === 'drinks') return f.type === 'drink'; 
    return true; 
  });
  
  const grillCount = favorites.filter(f => f.type === 'grill').length;
  const drinkCount = favorites.filter(f => f.type === 'drink').length;

  const renderItem = ({ item }: { item: FavoriteItem }) => {
    const img = getImageSource(item);
    return (
      <View style={styles.card}>
        <TouchableOpacity 
          style={styles.heartBtn} 
          onPress={() => removeFavorite(item.id, item.type)}
        >
          <Ionicons name="heart" size={18} color={COLORS.favoriteRed} />
        </TouchableOpacity>
        {img ? (
          <Image source={img} style={styles.cardImage} />
        ) : (
          <View style={[styles.cardImage, styles.placeholder]}>
            <Ionicons 
              name={item.type === 'drink' ? 'cafe' : 'restaurant'} 
              size={35} 
              color={COLORS.primary} 
            />
          </View>
        )}
        <View style={styles.typeTag}>
          <Text style={styles.typeTagText}>
            {item.type === 'drink' ? 'Drink' : 'Grill'}
          </Text>
        </View>
        <View style={styles.cardBody}>
          <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
          {item.spiceLevel && (
            <View style={styles.spice}>
              <Text style={styles.spiceLabel}>🌶️ {item.spiceLevel}</Text>
            </View>
          )}
          <Text style={styles.price}>{item.price?.toLocaleString()} FCFA</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Favorites</Text>
        <Text style={styles.headerSubtitle}>{favorites.length} items saved</Text>
      </View>
      
      <View style={styles.filters}>
        <TouchableOpacity 
          style={[styles.chip, activeTab === 'all' && styles.chipActive]} 
          onPress={() => setActiveTab('all')}
        >
          <Text style={[styles.chipText, activeTab === 'all' && styles.chipTextActive]}>
            All ({favorites.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.chip, activeTab === 'grills' && styles.chipActive]} 
          onPress={() => setActiveTab('grills')}
        >
          <Ionicons name="flame" size={12} color={activeTab === 'grills' ? COLORS.white : COLORS.primary} />
          <Text style={[styles.chipText, activeTab === 'grills' && styles.chipTextActive]}>
            Grills ({grillCount})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.chip, activeTab === 'drinks' && styles.chipActive]} 
          onPress={() => setActiveTab('drinks')}
        >
          <Ionicons name="cafe" size={12} color={activeTab === 'drinks' ? COLORS.white : COLORS.primary} />
          <Text style={[styles.chipText, activeTab === 'drinks' && styles.chipTextActive]}>
            Drinks ({drinkCount})
          </Text>
        </TouchableOpacity>
      </View>
      
      {filtered.length > 0 ? (
        <FlatList 
          data={filtered} 
          renderItem={renderItem} 
          keyExtractor={(item, index) => `${item.id}-${item.type}-${index}`} 
          numColumns={2} 
          contentContainerStyle={styles.list} 
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
        />
      ) : (
        <View style={styles.empty}>
          <Ionicons name="heart-outline" size={70} color="#D1D1D6" />
          <Text style={styles.emptyTitle}>No Favorites Yet</Text>
          <Text style={styles.emptyText}>Tap the heart icon on any item{'\n'}to save it here</Text>
        </View>
      )}
      
      {favorites.length > 0 && (
        <TouchableOpacity style={styles.clearBtn} onPress={clearAll}>
          <Ionicons name="trash-outline" size={16} color={COLORS.favoriteRed} />
          <Text style={styles.clearText}>Clear All Favorites</Text>
        </TouchableOpacity>
      )}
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
  headerSubtitle: {
    fontSize: 14,
    color: COLORS.textGray,
  },
  filters: { 
    flexDirection: 'row', 
    paddingHorizontal: 20, 
    gap: 8, 
    marginBottom: 16,
    marginTop: 12,
  },
  chip: { 
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 14, 
    paddingVertical: 8, 
    borderRadius: 20, 
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  chipActive: { 
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: { 
    fontSize: 13, 
    color: COLORS.textGray, 
    fontWeight: '600' 
  },
  chipTextActive: { 
    color: COLORS.white 
  },
  list: { 
    paddingHorizontal: 14, 
    paddingBottom: 100 
  },
  card: { 
    flex: 1, 
    backgroundColor: COLORS.white, 
    borderRadius: 16, 
    overflow: 'hidden', 
    margin: 5,
    maxWidth: '48%',
    ...Platform.select({ 
      ios: { 
        shadowColor: '#000', 
        shadowOffset: { width: 0, height: 2 }, 
        shadowOpacity: 0.1, 
        shadowRadius: 8 
      }, 
      android: { 
        elevation: 4 
      } 
    }) 
  },
  heartBtn: { 
    position: 'absolute', 
    top: 8, 
    right: 8, 
    zIndex: 10, 
    backgroundColor: COLORS.white, 
    borderRadius: 20, 
    padding: 6,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      }
    })
  },
  cardImage: { 
    width: '100%', 
    height: 120, 
    resizeMode: 'cover', 
    backgroundColor: COLORS.secondary 
  },
  placeholder: { 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  typeTag: { 
    position: 'absolute', 
    top: 8, 
    left: 8, 
    backgroundColor: COLORS.primary, 
    paddingHorizontal: 8, 
    paddingVertical: 3, 
    borderRadius: 8 
  },
  typeTagText: { 
    fontSize: 10, 
    color: '#FFF', 
    fontWeight: '700' 
  },
  cardBody: { 
    padding: 12 
  },
  name: { 
    fontSize: 14, 
    fontWeight: '700', 
    color: COLORS.textDark, 
    marginBottom: 4 
  },
  desc: { 
    fontSize: 11, 
    color: COLORS.textGray, 
    lineHeight: 15, 
    marginBottom: 8 
  },
  spice: { 
    backgroundColor: COLORS.secondary, 
    paddingHorizontal: 8, 
    paddingVertical: 2, 
    borderRadius: 6, 
    alignSelf: 'flex-start', 
    marginBottom: 8 
  },
  spiceLabel: { 
    fontSize: 10, 
    color: COLORS.primary, 
    fontWeight: '600' 
  },
  price: { 
    fontSize: 16, 
    fontWeight: '800', 
    color: COLORS.primary 
  },
  empty: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    paddingBottom: 100,
    paddingHorizontal: 40,
  },
  emptyTitle: { 
    fontSize: 20, 
    fontWeight: '700', 
    color: COLORS.textDark, 
    marginTop: 20, 
    marginBottom: 8 
  },
  emptyText: { 
    fontSize: 14, 
    color: COLORS.textGray, 
    textAlign: 'center',
    lineHeight: 20,
  },
  clearBtn: { 
    position: 'absolute', 
    bottom: 30, 
    alignSelf: 'center', 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: COLORS.white, 
    paddingHorizontal: 20, 
    paddingVertical: 12, 
    borderRadius: 16, 
    gap: 8, 
    ...Platform.select({ 
      ios: { 
        shadowColor: '#000', 
        shadowOffset: { width: 0, height: 4 }, 
        shadowOpacity: 0.15, 
        shadowRadius: 12 
      }, 
      android: { 
        elevation: 6 
      } 
    }) 
  },
  clearText: { 
    fontSize: 14, 
    color: COLORS.favoriteRed, 
    fontWeight: '700' 
  },
});