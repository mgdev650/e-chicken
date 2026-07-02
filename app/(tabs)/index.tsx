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
import { useTheme } from '../../context/ThemeContext';

// Import your screens
import History from "../screens/history";
import Home from "../screens/home";
import Favourite from "../screens/favourite";
import Orders from "../screens/orders";
import Settings from "../screens/settings";

// Define Tab Types
type TabName = "home" | "favourite" | "orders" | "history" | "settings";

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const TABS: { name: TabName; label: string; icon: string }[] = [
  { name: "home", label: "Home", icon: "home" },
  { name: "favourite", label: "Favourites", icon: "heart" },
  { name: "orders", label: "Orders", icon: "cart" },
  { name: "history", label: "History", icon: "time" },
  { name: "settings", label: "Settings", icon: "settings" },
];

export default function Index() {
  const { theme } = useTheme();
  const { colors, dark: isDark } = theme;
  
  const [activeTab, setActiveTab] = useState<TabName>("home");
  const insets = useSafeAreaInsets();
  
  // Animation values
  const slideAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnims = useRef(TABS.map(() => new Animated.Value(0))).current;
  const tabLabelOpacity = useRef(new Animated.Value(0)).current;
  const tabLabelSlideY = useRef(new Animated.Value(-10)).current;

  useEffect(() => {
    const activeIndex = TABS.findIndex(tab => tab.name === activeTab);
    scaleAnims.forEach((anim, index) => {
      Animated.spring(anim, {
        toValue: index === activeIndex ? 1 : 0,
        friction: 8,
        tension: 100,
        useNativeDriver: true,
      }).start();
    });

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

  const getTabIcon = (tab: TabName, focused: boolean) => {
    const color = focused ? colors.primary : colors.textGray;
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

  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    contentContainer: {
      flex: 1,
      paddingBottom: 100,
    },
    headerContainer: {
      paddingHorizontal: 16,
      paddingBottom: 12,
      backgroundColor: colors.background,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottomWidth: 0.5,
      borderBottomColor: colors.border,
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
      backgroundColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.04)',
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
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: colors.primary + '20',
    },
    logoEmoji: {
      top: 3,
      width: 30,
      height: 30
    },
    greetingText: {
      fontWeight: '700',
      fontSize: 16,
      color: colors.textDark,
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
      color: colors.textGray,
      fontWeight: '500',
    },
    tabLabelContainer: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: colors.background,
    },
    tabLabelContent: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    tabLabelIcon: {
      backgroundColor: colors.secondary,
      padding: 8,
      borderRadius: 12,
    },
    tabLabelText: {
      fontSize: 20,
      fontWeight: '700',
      color: colors.textDark,
      letterSpacing: -0.5,
    },
    screenContent: {
      flex: 1,
    },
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
      backgroundColor: isDark ? 'rgba(28, 28, 30, 0.94)' : 'rgba(246, 246, 246, 0.94)',
      borderRadius: 24,
      paddingVertical: 8,
      paddingHorizontal: 4,
      ...Platform.select({
        ios: {
          shadowColor: colors.shadow,
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: isDark ? 0.3 : 0.06,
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
      backgroundColor: colors.secondary + '80',
    },
    activeIndicator: {
      position: 'absolute',
      top: -4,
      left: '50%',
      marginLeft: -10,
      width: 20,
      height: 3,
      borderRadius: 1.5,
      backgroundColor: colors.primary + '40',
      alignItems: 'center',
      justifyContent: 'center',
    },
    activeIndicatorDot: {
      width: 8,
      height: 3,
      borderRadius: 1.5,
      backgroundColor: colors.primary,
    },
    tabLabel: {
      fontSize: 11,
      marginTop: 2,
      letterSpacing: -0.2,
    },
  });

  return (
    <View style={dynamicStyles.container}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={colors.background} />
      
      <View style={dynamicStyles.contentContainer}>
        <View style={[dynamicStyles.headerContainer, { paddingTop: insets.top + 8 }]}>
          <View style={dynamicStyles.headerLeft}>
            <View style={dynamicStyles.profileContainer}>
              <View style={dynamicStyles.logoWrapper}>
                <Image 
                  source={require('../../assets/images/chicken.png')}
                  style={dynamicStyles.logoEmoji}
                />
              </View>
              <View>
                <Text style={dynamicStyles.greetingText}>E-Chicken & Chills</Text>
                <View style={dynamicStyles.onlineStatus}>
                  <View style={dynamicStyles.onlineDot} />
                  <Text style={dynamicStyles.statusText}>Open Now</Text>
                </View>
              </View>
            </View>
          </View>
          <View style={dynamicStyles.headerRight}>
            <TouchableOpacity style={dynamicStyles.headerIcon}>
              <Ionicons name="search-outline" size={22} color={colors.textDark} />
            </TouchableOpacity>
            <TouchableOpacity style={dynamicStyles.headerIcon}>
              <Ionicons name="notifications-outline" size={22} color={colors.textDark} />
            </TouchableOpacity>
          </View>
        </View>

        <Animated.View 
          style={[
            dynamicStyles.tabLabelContainer,
            {
              opacity: tabLabelOpacity,
              transform: [{ translateY: tabLabelSlideY }]
            }
          ]}
        >
          <View style={dynamicStyles.tabLabelContent}>
            <View style={dynamicStyles.tabLabelIcon}>
              {getTabIcon(activeTab, true)}
            </View>
            <Text style={dynamicStyles.tabLabelText}>
              {getActiveTabInfo()?.label}
            </Text>
          </View>
        </Animated.View>

        <Animated.View 
          style={[
            dynamicStyles.screenContent,
            {
              opacity: fadeAnim,
              transform: [{ translateX: slideAnim }]
            }
          ]}
        >
          {renderScreen()}
        </Animated.View>
      </View>

      <View style={[dynamicStyles.tabBarContainer, { paddingBottom: insets.bottom || 8 }]}>
        <View style={dynamicStyles.tabBarBlur}>
          {TABS.map((tab, index) => {
            const isActive = activeTab === tab.name;
            const scale = scaleAnims[index].interpolate({
              inputRange: [0, 1],
              outputRange: [0.8, 1]
            });

            return (
              <TouchableOpacity
                key={tab.name}
                style={dynamicStyles.tabItem}
                activeOpacity={0.7}
                onPress={() => switchTab(tab.name)}
              >
                <Animated.View style={[
                  dynamicStyles.tabIconContainer,
                  isActive && dynamicStyles.tabIconContainerActive,
                  { transform: [{ scale: isActive ? scale : 1 }] }
                ]}>
                  {isActive && (
                    <View style={dynamicStyles.activeIndicator}>
                      <View style={dynamicStyles.activeIndicatorDot} />
                    </View>
                  )}
                  {getTabIcon(tab.name, isActive)}
                </Animated.View>
                <Animated.Text style={[
                  dynamicStyles.tabLabel,
                  { 
                    color: isActive ? colors.primary : colors.textGray,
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