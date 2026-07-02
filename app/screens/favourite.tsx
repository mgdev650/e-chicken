import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, FlatList, Image, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

interface FavoriteItem {
  id: string;
  type: string;
  name: string;
  description: string;
  price: number;
  spiceLevel?: string;
  prepTime?: string;
  category: string;
  addedAt?: string;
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
  const { theme } = useTheme();
  const { colors, dark: isDark } = theme;
  
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [activeTab, setActiveTab] = useState<string>('all');
  
  const removeFavorite = (id: string, type: string) => { 
    const updated = favorites.filter(f => !(f.id === id && f.type === type)); 
    setFavorites(updated); 
    Alert.alert('Removed', 'Item removed from favorites');
  };
  
  const clearAll = () => { 
    Alert.alert('Clear All', 'Remove all favorites?', [
      { text: 'Cancel', style: 'cancel' }, 
      { text: 'Clear', style: 'destructive', onPress: () => { 
        setFavorites([]); 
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

  const dynamicStyles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
    headerTitle: { fontSize: 28, fontWeight: '800', color: colors.textDark, marginBottom: 4 },
    headerSubtitle: { fontSize: 14, color: colors.textGray },
    filters: { flexDirection: 'row', paddingHorizontal: 20, gap: 8, marginBottom: 16, marginTop: 12 },
    chip: { 
      flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, 
      backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border 
    },
    chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
    chipText: { fontSize: 13, color: colors.textGray, fontWeight: '600' },
    chipTextActive: { color: '#FFFFFF' },
    list: { paddingHorizontal: 14, paddingBottom: 100 },
    card: { 
      flex: 1, backgroundColor: colors.card, borderRadius: 16, overflow: 'hidden', margin: 5, maxWidth: '48%',
      ...Platform.select({ 
        ios: { shadowColor: colors.shadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: isDark ? 0.3 : 0.1, shadowRadius: 8 }, 
        android: { elevation: isDark ? 4 : 2 } 
      }) 
    },
    heartBtn: { 
      position: 'absolute', top: 8, right: 8, zIndex: 10, backgroundColor: colors.card, borderRadius: 20, padding: 6,
      ...Platform.select({
        ios: { shadowColor: colors.shadow, shadowOffset: { width: 0, height: 1 }, shadowOpacity: isDark ? 0.4 : 0.2, shadowRadius: 4 },
        android: { elevation: 3 }
      })
    },
    cardImage: { width: '100%', height: 120, resizeMode: 'cover', backgroundColor: colors.secondary },
    placeholder: { justifyContent: 'center', alignItems: 'center' },
    typeTag: { position: 'absolute', top: 8, left: 8, backgroundColor: colors.primary, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
    typeTagText: { fontSize: 10, color: '#FFF', fontWeight: '700' },
    cardBody: { padding: 12 },
    name: { fontSize: 14, fontWeight: '700', color: colors.textDark, marginBottom: 4 },
    desc: { fontSize: 11, color: colors.textGray, lineHeight: 15, marginBottom: 8 },
    spice: { backgroundColor: colors.secondary, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, alignSelf: 'flex-start', marginBottom: 8 },
    spiceLabel: { fontSize: 10, color: colors.primary, fontWeight: '600' },
    price: { fontSize: 16, fontWeight: '800', color: colors.primary },
    empty: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 100, paddingHorizontal: 40 },
    emptyTitle: { fontSize: 20, fontWeight: '700', color: colors.textDark, marginTop: 20, marginBottom: 8 },
    emptyText: { fontSize: 14, color: colors.textGray, textAlign: 'center', lineHeight: 20 },
    clearBtn: { 
      position: 'absolute', bottom: 30, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', 
      backgroundColor: colors.card, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 16, gap: 8, 
      ...Platform.select({ 
        ios: { shadowColor: colors.shadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: isDark ? 0.3 : 0.15, shadowRadius: 12 }, 
        android: { elevation: 6 } 
      }) 
    },
    clearText: { fontSize: 14, color: colors.delete, fontWeight: '700' },
  });

  const renderItem = ({ item }: { item: FavoriteItem }) => {
    const img = getImageSource(item);
    return (
      <View style={dynamicStyles.card}>
        <TouchableOpacity 
          style={dynamicStyles.heartBtn} 
          onPress={() => removeFavorite(item.id, item.type)}
        >
          <Ionicons name="heart" size={18} color={colors.delete} />
        </TouchableOpacity>
        {img ? (
          <Image source={img} style={dynamicStyles.cardImage} />
        ) : (
          <View style={[dynamicStyles.cardImage, dynamicStyles.placeholder]}>
            <Ionicons 
              name={item.type === 'drink' ? 'cafe' : 'restaurant'} 
              size={35} 
              color={colors.primary} 
            />
          </View>
        )}
        <View style={dynamicStyles.typeTag}>
          <Text style={dynamicStyles.typeTagText}>
            {item.type === 'drink' ? 'Drink' : 'Grill'}
          </Text>
        </View>
        <View style={dynamicStyles.cardBody}>
          <Text style={dynamicStyles.name} numberOfLines={1}>{item.name}</Text>
          <Text style={dynamicStyles.desc} numberOfLines={2}>{item.description}</Text>
          {item.spiceLevel && (
            <View style={dynamicStyles.spice}>
              <Text style={dynamicStyles.spiceLabel}>🌶️ {item.spiceLevel}</Text>
            </View>
          )}
          <Text style={dynamicStyles.price}>{item.price?.toLocaleString()} FCFA</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={dynamicStyles.container}>
      <View style={dynamicStyles.header}>
        <Text style={dynamicStyles.headerTitle}>My Favorites</Text>
        <Text style={dynamicStyles.headerSubtitle}>{favorites.length} items saved</Text>
      </View>
      
      <View style={dynamicStyles.filters}>
        <TouchableOpacity 
          style={[dynamicStyles.chip, activeTab === 'all' && dynamicStyles.chipActive]} 
          onPress={() => setActiveTab('all')}
        >
          <Text style={[dynamicStyles.chipText, activeTab === 'all' && dynamicStyles.chipTextActive]}>
            All ({favorites.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[dynamicStyles.chip, activeTab === 'grills' && dynamicStyles.chipActive]} 
          onPress={() => setActiveTab('grills')}
        >
          <Ionicons name="flame" size={12} color={activeTab === 'grills' ? '#FFFFFF' : colors.primary} />
          <Text style={[dynamicStyles.chipText, activeTab === 'grills' && dynamicStyles.chipTextActive]}>
            Grills ({grillCount})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[dynamicStyles.chip, activeTab === 'drinks' && dynamicStyles.chipActive]} 
          onPress={() => setActiveTab('drinks')}
        >
          <Ionicons name="cafe" size={12} color={activeTab === 'drinks' ? '#FFFFFF' : colors.primary} />
          <Text style={[dynamicStyles.chipText, activeTab === 'drinks' && dynamicStyles.chipTextActive]}>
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
          contentContainerStyle={dynamicStyles.list} 
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
        />
      ) : (
        <View style={dynamicStyles.empty}>
          <Ionicons name="heart-outline" size={70} color={colors.placeholder} />
          <Text style={dynamicStyles.emptyTitle}>No Favorites Yet</Text>
          <Text style={dynamicStyles.emptyText}>Tap the heart icon on any item{'\n'}to save it here</Text>
        </View>
      )}
      
      {favorites.length > 0 && (
        <TouchableOpacity style={dynamicStyles.clearBtn} onPress={clearAll}>
          <Ionicons name="trash-outline" size={16} color={colors.delete} />
          <Text style={dynamicStyles.clearText}>Clear All Favorites</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}