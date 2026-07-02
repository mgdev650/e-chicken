import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  PixelRatio,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Responsive size calculations
const scale = SCREEN_WIDTH / 375;
const normalize = (size: number) => {
  const newSize = size * scale;
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  } else {
    return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
  }
};

interface OnboardingSlide {
  id: string;
  image: any;
  title: string;
  subtitle: string;
}

const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    id: '1',
    image: require('../../assets/images/onboard1.png'),
    title: 'Welcome to E-Chicken',
    subtitle: 'Experience the finest Cameroonian grilled chicken, prepared with authentic spices and traditional recipes.',
  },
  {
    id: '2',
    image: require('../../assets/images/onboard2.png'),
    title: 'Premium Quality Grills',
    subtitle: 'From Poulet DG to Poulet Braisé, enjoy premium chicken dishes made with fresh ingredients and bold flavors.',
  },
  {
    id: '3',
    image: require('../../assets/images/onboard3.png'),
    title: 'Customize Your Order',
    subtitle: 'Choose your spice level, cooking preference, sides, and extras. Make every meal exactly how you like it.',
  },
  {
    id: '4',
    image: require('../../assets/images/onboard4.png'),
    title: 'Fast Delivery & Easy Pay',
    subtitle: 'Order with Orange Money or MTN MoMo. Get your food delivered hot and fresh right to your doorstep.',
  },
];

interface OnboardingProps {
  onFinish?: () => void;
}

export default function Onboarding({ onFinish }: OnboardingProps) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { colors, dark: isDark } = theme;
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const isLastSlide = currentIndex === ONBOARDING_SLIDES.length - 1;

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / SCREEN_WIDTH);
    setCurrentIndex(index);
  };

  const goToNextSlide = () => {
    if (isLastSlide) {
      handleGetStarted();
    } else {
      const nextIndex = currentIndex + 1;
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setCurrentIndex(nextIndex);
    }
  };

  const skipOnboarding = () => {
    if (onFinish) {
      onFinish();
    } else {
      router.push('/(tabs)');
    }
  };

  const handleGetStarted = () => {
    if (onFinish) {
      onFinish();
    } else {
      router.push('/(tabs)');
    }
  };

  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingTop: Platform.OS === 'ios' ? 10 : 20,
      paddingBottom: 10,
      backgroundColor: colors.background,
      zIndex: 10,
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    logoContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    logoWrapper: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: colors.primary + '30',
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.3 : 0.15,
      shadowRadius: 6,
      elevation: 4,
    },
    logo: {
      width: 30,
      height: 30,
      top: 2,
    },
    brandName: {
      fontSize: 18,
      fontWeight: '800',
      color: colors.textDark,
      letterSpacing: 0.5,
    },
    brandTagline: {
      fontSize: 12,
      fontWeight: '600',
      color: colors.primary,
      letterSpacing: 1,
      marginTop: -2,
    },
    headerRight: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    themeToggleBtn: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.secondary,
      borderWidth: 1,
      borderColor: colors.border,
      justifyContent: 'center',
      alignItems: 'center',
    },
    skipButton: {
      paddingHorizontal: 20,
      paddingVertical: 10,
      borderRadius: 25,
      backgroundColor: colors.secondary,
      borderWidth: 1,
      borderColor: colors.border,
    },
    skipText: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.primary,
    },
    slidesContainer: {
      flex: 1,
    },
    slide: {
      width: SCREEN_WIDTH,
      height: '100%',
    },
    imageContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 20,
    },
    slideImage: {
      width: '100%',
      height: '100%',
      borderRadius: 30,
      maxHeight: SCREEN_HEIGHT * 0.5,
    },
    textSection: {
      paddingHorizontal: 24,
      paddingVertical: 20,
      minHeight: SCREEN_HEIGHT * 0.2,
      justifyContent: 'center',
    },
    slideTitle: {
      fontSize: 24,
      fontWeight: '800',
      color: colors.textDark,
      textAlign: 'center',
      marginBottom: 12,
      letterSpacing: 0.5,
    },
    slideSubtitle: {
      fontSize: 15,
      fontWeight: '400',
      color: colors.textGray,
      textAlign: 'center',
      lineHeight: 22,
      paddingHorizontal: 10,
    },
    bottomSection: {
      paddingHorizontal: 24,
      paddingBottom: Platform.OS === 'ios' ? 40 : 24,
      paddingTop: 16,
      backgroundColor: colors.background,
    },
    paginationRow: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 8,
      marginBottom: 24,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: colors.border,
    },
    dotActive: {
      backgroundColor: colors.primary,
      width: 24,
      borderRadius: 4,
    },
    buttonsRow: {
      flexDirection: 'row',
      gap: 12,
      marginBottom: 20,
    },
    prevButton: {
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: colors.secondary,
      borderWidth: 1.5,
      borderColor: colors.border,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: isDark ? 0.2 : 0.1,
      shadowRadius: 6,
      elevation: 4,
    },
    nextButton: {
      flex: 1,
      height: 56,
      borderRadius: 28,
      backgroundColor: colors.primary,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 8,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: isDark ? 0.5 : 0.3,
      shadowRadius: 12,
      elevation: 8,
      borderWidth: 2,
      borderColor: colors.primary + '50',
    },
    nextButtonFull: {
      flex: 1,
    },
    nextButtonText: {
      fontSize: 17,
      fontWeight: '700',
      color: '#FFFFFF',
      letterSpacing: 0.5,
    },
    progressContainer: {
      flexDirection: 'row',
      gap: 4,
    },
    progressSegment: {
      flex: 1,
      height: 4,
      backgroundColor: colors.border,
    },
    progressSegmentActive: {
      backgroundColor: colors.primary,
    },
    progressSegmentFirst: {
      borderTopLeftRadius: 2,
      borderBottomLeftRadius: 2,
    },
    progressSegmentLast: {
      borderTopRightRadius: 2,
      borderBottomRightRadius: 2,
    },
  });

  const renderItem = ({ item }: { item: OnboardingSlide }) => (
    <View style={dynamicStyles.slide}>
      <View style={dynamicStyles.imageContainer}>
        <Image source={item.image} style={dynamicStyles.slideImage} resizeMode="cover" />
      </View>
      <View style={dynamicStyles.textSection}>
        <Text style={dynamicStyles.slideTitle} adjustsFontSizeToFit numberOfLines={2}>{item.title}</Text>
        <Text style={dynamicStyles.slideSubtitle} adjustsFontSizeToFit numberOfLines={4}>{item.subtitle}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={dynamicStyles.container}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} translucent backgroundColor="transparent" />
      
      <View style={dynamicStyles.header}>
        <View style={dynamicStyles.headerLeft}>
          <View style={dynamicStyles.logoContainer}>
            <View style={dynamicStyles.logoWrapper}>
              <Image 
                source={require('../../assets/images/chicken.png')}
                style={dynamicStyles.logo}
                resizeMode="contain"
              />
            </View>
            <View>
              <Text style={dynamicStyles.brandName}>E-Chicken</Text>
              <Text style={dynamicStyles.brandTagline}>& Chills</Text>
            </View>
          </View>
        </View>
        
        <View style={dynamicStyles.headerRight}>
          {/* Theme Toggle Button */}
          <TouchableOpacity 
            style={dynamicStyles.themeToggleBtn} 
            onPress={toggleTheme}
            activeOpacity={0.7}
          >
            <Ionicons 
              name={isDark ? "sunny-outline" : "moon-outline"} 
              size={20} 
              color={colors.primary} 
            />
          </TouchableOpacity>
          
          {/* Skip Button */}
          {!isLastSlide && (
            <TouchableOpacity 
              style={dynamicStyles.skipButton} 
              onPress={skipOnboarding}
              activeOpacity={0.7}
            >
              <Text style={dynamicStyles.skipText}>Skip</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={dynamicStyles.slidesContainer}>
        <FlatList
          ref={flatListRef}
          data={ONBOARDING_SLIDES}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleScroll}
          bounces={false}
          scrollEventThrottle={16}
          decelerationRate="fast"
          snapToInterval={SCREEN_WIDTH}
          snapToAlignment="center"
          getItemLayout={(_, index) => ({
            length: SCREEN_WIDTH,
            offset: SCREEN_WIDTH * index,
            index,
          })}
        />
      </View>

      <View style={dynamicStyles.bottomSection}>
        <View style={dynamicStyles.paginationRow}>
          {ONBOARDING_SLIDES.map((_, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => {
                flatListRef.current?.scrollToIndex({ index, animated: true });
                setCurrentIndex(index);
              }}
              activeOpacity={0.7}
            >
              <View
                style={[
                  dynamicStyles.dot,
                  currentIndex === index && dynamicStyles.dotActive,
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>

        <View style={dynamicStyles.buttonsRow}>
          {currentIndex > 0 && (
            <TouchableOpacity
              style={dynamicStyles.prevButton}
              onPress={() => {
                const prevIndex = currentIndex - 1;
                flatListRef.current?.scrollToIndex({ index: prevIndex, animated: true });
                setCurrentIndex(prevIndex);
              }}
              activeOpacity={0.7}
            >
              <Ionicons name="chevron-back" size={22} color={colors.primary} />
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={[
              dynamicStyles.nextButton,
              currentIndex === 0 && dynamicStyles.nextButtonFull,
            ]}
            onPress={goToNextSlide}
            activeOpacity={0.7}
          >
            <Text style={dynamicStyles.nextButtonText}>
              {isLastSlide ? 'Get Started' : 'Next'}
            </Text>
            <Ionicons 
              name={isLastSlide ? "checkmark-circle" : "arrow-forward"} 
              size={22} 
              color="#FFF" 
            />
          </TouchableOpacity>
        </View>

        <View style={dynamicStyles.progressContainer}>
          {ONBOARDING_SLIDES.map((_, index) => (
            <View
              key={index}
              style={[
                dynamicStyles.progressSegment,
                index <= currentIndex && dynamicStyles.progressSegmentActive,
                index === 0 && dynamicStyles.progressSegmentFirst,
                index === ONBOARDING_SLIDES.length - 1 && dynamicStyles.progressSegmentLast,
              ]}
            />
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}