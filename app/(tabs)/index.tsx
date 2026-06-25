import { Ionicons } from '@expo/vector-icons';
import React, { useState, useRef, useEffect } from 'react';
import {
  Animated,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  Image
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Import your screens
import History from "../screens/history";
import Home from "../screens/home";
import Favourite from "../screens/favourite";
import Orders from "../screens/orders";
import Settings from "../screens/settings";

// Define Tab Types
type TabName = "home" | "favourite" | "orders" | "history" | "settings";

// Custom Colors for E-Chicken & Grills (Cameroon)
const COLORS = {
  primary: '#FF4B00',
  secondary: '#f8f2ec',
  textDark: '#1A1A1A',
  textGray: '#8E8E93',
  telegramBlue: '#007AFF',
  background: '#F2F2F7',
  white: '#FFFFFF',
  tabBarBg: 'rgba(246, 246, 246, 0.94)',
};

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const TABS: { name: TabName; label: string; icon: string }[] = [
  { name: "home", label: "Home", icon: "home" },
  { name: "favourite", label: "Favourites", icon: "heart" },
  { name: "orders", label: "Orders", icon: "cart" },
  { name: "history", label: "History", icon: "time" },
  { name: "settings", label: "Settings", icon: "settings" },
];

export default function Index() {
  const [activeTab, setActiveTab] = useState<TabName>("home");
  const insets = useSafeAreaInsets();
  
  // Animation values for Telegram-style transitions
  const slideAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnims = useRef(TABS.map(() => new Animated.Value(0))).current;
  const tabLabelOpacity = useRef(new Animated.Value(0)).current;
  const tabLabelSlideY = useRef(new Animated.Value(-10)).current;

  useEffect(() => {
    // Animate scale for active tab
    const activeIndex = TABS.findIndex(tab => tab.name === activeTab);
    scaleAnims.forEach((anim, index) => {
      Animated.spring(anim, {
        toValue: index === activeIndex ? 1 : 0,
        friction: 8,
        tension: 100,
        useNativeDriver: true,
      }).start();
    });

    // Animate tab label
    Animated.parallel([
      Animated.timing(tabLabelOpacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.spring(tabLabelSlideY, {
        toValue: 0,
        friction: 8,
        tension: 100,
        useNativeDriver: true,
      }),
    ]).start();

    return () => {
      tabLabelOpacity.setValue(0);
      tabLabelSlideY.setValue(-10);
    };
  }, [activeTab]);

  const switchTab = (tab: TabName) => {
    // Animate out
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: SCREEN_WIDTH * 0.1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setActiveTab(tab);
      slideAnim.setValue(-SCREEN_WIDTH * 0.1);
      
      // Animate in
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          friction: 8,
          tension: 100,
          useNativeDriver: true,
        }),
      ]).start();

      // Reset tab label animation
      tabLabelOpacity.setValue(0);
      tabLabelSlideY.setValue(-10);
      Animated.parallel([
        Animated.timing(tabLabelOpacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(tabLabelSlideY, {
          toValue: 0,
          friction: 8,
          tension: 100,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  // Dynamic Icon Renderer with Telegram-style filled/outline
  const getTabIcon = (tab: TabName, focused: boolean) => {
    const color = focused ? COLORS.primary : COLORS.textGray;
    const size = 24;

    switch (tab) {
      case "home": 
        return <Ionicons name={focused ? "home" : "home-outline"} size={size} color={color} />;
      case "favourite": 
        return <Ionicons name={focused ? "heart" : "heart-outline"} size={size} color={color} />;
      case "orders": 
        return <Ionicons name={focused ? "cart" : "cart-outline"} size={size} color={color} />;
      case "history": 
        return <Ionicons name={focused ? "time" : "time-outline"} size={size} color={color} />;
      case "settings": 
        return <Ionicons name={focused ? "settings" : "settings-outline"} size={size} color={color} />;
      default: return null;
    }
  };

  const renderScreen = () => {
    switch (activeTab) {
      case "home": return <Home />;
      case "favourite": return <Favourite />;
      case "orders": return <Orders />;
      case "history": return <History />;
      case "settings": return <Settings />;
      default: return <Home />;
    }
  };

  const getActiveTabInfo = () => {
    return TABS.find(tab => tab.name === activeTab);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F2F2F7" />
      {/* Content Area */}
      <View style={styles.contentContainer}>
        {/* Telegram-style Header */}
        <View style={[styles.headerContainer, { paddingTop: insets.top + 8 }]}>
          <View style={styles.headerLeft}>
            <View style={styles.profileContainer}>
              <View style={styles.logoWrapper}>
                <Image 
                source={require('../../assets/images/chicken.png')}
                style={styles.logoEmoji}
                />
              </View>
              <View>
                <Text style={styles.greetingText}>E-Chicken & Chills</Text>
                <View style={styles.onlineStatus}>
                  <View style={styles.onlineDot} />
                  <Text style={styles.statusText}>Open Now</Text>
                </View>
              </View>
            </View>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.headerIcon}>
              <Ionicons name="search-outline" size={22} color={COLORS.textDark} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerIcon}>
              <Ionicons name="notifications-outline" size={22} color={COLORS.textDark} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Tab Label with Animation */}
        <Animated.View 
          style={[
            styles.tabLabelContainer,
            {
              opacity: tabLabelOpacity,
              transform: [{ translateY: tabLabelSlideY }]
            }
          ]}
        >
          <View style={styles.tabLabelContent}>
            <View style={styles.tabLabelIcon}>
              {getTabIcon(activeTab, true)}
            </View>
            <Text style={styles.tabLabelText}>
              {getActiveTabInfo()?.label}
            </Text>
          </View>
        </Animated.View>

        {/* Screen Content with Transition */}
        <Animated.View 
          style={[
            styles.screenContent,
            {
              opacity: fadeAnim,
              transform: [{ translateX: slideAnim }]
            }
          ]}
        >
          {renderScreen()}
        </Animated.View>
      </View>

      {/* Telegram-style Tab Bar */}
      <View style={[styles.tabBarContainer, { paddingBottom: insets.bottom || 8 }]}>
        <View style={styles.tabBarBlur}>
          {TABS.map((tab, index) => {
            const isActive = activeTab === tab.name;
            const scale = scaleAnims[index].interpolate({
              inputRange: [0, 1],
              outputRange: [0.8, 1]
            });

            return (
              <TouchableOpacity
                key={tab.name}
                style={styles.tabItem}
                activeOpacity={0.7}
                onPress={() => switchTab(tab.name)}
              >
                <Animated.View style={[
                  styles.tabIconContainer,
                  isActive && styles.tabIconContainerActive,
                  { transform: [{ scale: isActive ? scale : 1 }] }
                ]}>
                  {isActive && (
                    <View style={styles.activeIndicator}>
                      <View style={styles.activeIndicatorDot} />
                    </View>
                  )}
                  {getTabIcon(tab.name, isActive)}
                </Animated.View>
                <Animated.Text style={[
                  styles.tabLabel,
                  { 
                    color: isActive ? COLORS.primary : COLORS.textGray,
                    fontWeight: isActive ? '600' : '400',
                    transform: [{ scale: isActive ? scale : 1 }]
                  }
                ]}>
                  {tab.label}
                </Animated.Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  contentContainer: {
    flex: 1,
    paddingBottom: 100,
  },
  
  // Telegram-style Header
  headerContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: COLORS.background,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(0, 0, 0, 0.08)',
  },
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerIcon: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.04)',
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FF4B00',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.primary + '20',
  },
  logoEmoji: {
    top: 3,
    width: 30,
    height: 30
  },
  greetingText: {
    fontWeight: '700',
    fontSize: 16,
    color: COLORS.textDark,
    letterSpacing: -0.3,
  },
  onlineStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#34C759',
  },
  statusText: {
    fontSize: 11,
    color: COLORS.textGray,
    fontWeight: '500',
  },
  
  // Tab Label
  tabLabelContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.background,
  },
  tabLabelContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  tabLabelIcon: {
    backgroundColor: COLORS.secondary,
    padding: 8,
    borderRadius: 12,
  },
  tabLabelText: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textDark,
    letterSpacing: -0.5,
  },
  
  // Screen Content
  screenContent: {
    flex: 1,
    paddingHorizontal: 16,
  },

  // --- Telegram-style Tab Bar ---
  tabBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 8,
    paddingTop: 8,
  },
  tabBarBlur: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: COLORS.tabBarBg,
    borderRadius: 24,
    paddingVertical: 8,
    paddingHorizontal: 4,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      }
    }),
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  tabIconContainer: {
    position: 'relative',
    padding: 6,
    borderRadius: 16,
    marginBottom: 2,
  },
  tabIconContainerActive: {
    backgroundColor: COLORS.secondary + '80',
  },
  activeIndicator: {
    position: 'absolute',
    top: -4,
    left: '50%',
    marginLeft: -10,
    width: 20,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: COLORS.primary + '40',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIndicatorDot: {
    width: 8,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: COLORS.primary,
  },
  tabLabel: {
    fontSize: 11,
    marginTop: 2,
    letterSpacing: -0.2,
  },
});