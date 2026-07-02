import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView, Platform,
  ScrollView,
  StyleSheet,
  Text, TextInput, TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

export default function LoginScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { colors, dark: isDark } = theme;
  const [passwordVisible, setPasswordVisible] = useState(false);

  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.secondary,
    },
    headerSection: {
      backgroundColor: colors.primary,
      paddingBottom: 40,
      borderBottomLeftRadius: 50,
      borderBottomRightRadius: 50,
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: isDark ? 0.5 : 0.3,
      shadowRadius: 20
    },
    patternOverlay: {
      alignItems: 'center',
      paddingTop: 50,
    },
    logoElevatedContainer: {
      marginBottom: 20,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: isDark ? 0.5 : 0.3,
      shadowRadius: 12
    },
    logoOuterRing: {
      backgroundColor: 'rgba(255,255,255,0.3)',
      borderRadius: 150,
      padding: 6,
    },
    logoInnerRing: {
      backgroundColor: 'rgba(255,255,255,0.5)',
      borderRadius: 165,
      padding: 6,
    },
    logoEmbossed: {
      backgroundColor: colors.primary,
      borderRadius: 90,
      padding: 8,
      borderWidth: 3,
      borderColor: colors.primary + '80',
      shadowOpacity: isDark ? 0.4 : 0.2,
      shadowRadius: 6,
    },
    logo: {
      width: 120,
      height: 120,
      top: 10
    },
    restaurantName: {
      fontSize: 42,
      fontWeight: '900',
      color: '#FFFFFF',
      letterSpacing: 8,
      textShadowColor: 'rgba(0,0,0,0.3)',
      textShadowOffset: { width: 0, height: 3 },
      textShadowRadius: 6,
    },
    restaurantSubtitle: {
      fontSize: 18,
      fontWeight: '700',
      color: 'rgba(255,255,255,0.8)',
      letterSpacing: 2,
      marginTop: 5,
      textShadowColor: 'rgba(0,0,0,0.2)',
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 4,
    },
    taglineContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 15,
    },
    taglineLine: {
      width: 40,
      height: 1,
      backgroundColor: 'rgba(255,255,255,0.6)',
    },
    taglineText: {
      marginHorizontal: 15,
      color: 'rgba(255,255,255,0.8)',
      fontSize: 12,
      fontWeight: '600',
      letterSpacing: 3,
    },
    cardContainer: {
      flex: 1,
      marginTop: -30,
      marginHorizontal: 20,
      marginBottom: 20,
    },
    cardTopShadow: {
      height: 30,
      backgroundColor: 'transparent',
    },
    card: {
      backgroundColor: colors.card,
      borderRadius: 30,
      paddingHorizontal: 24,
      paddingTop: 30,
      paddingBottom: 30,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: isDark ? 0.3 : 0.15,
      shadowRadius: 20,
      elevation: 10,
    },
    welcomeSection: {
      marginBottom: 30,
    },
    welcomeText: {
      fontSize: 28,
      fontWeight: '800',
      color: colors.primary,
      marginBottom: 5,
      letterSpacing: 1,
    },
    welcomeSubtext: {
      fontSize: 14,
      color: colors.textGray,
      fontWeight: '500',
    },
    inputGroup: {
      marginBottom: 20,
    },
    label: {
      fontSize: 11,
      fontWeight: '700',
      color: colors.primary,
      marginBottom: 10,
      marginLeft: 5,
      letterSpacing: 2,
    },
    inputElevated: {
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: isDark ? 0.25 : 0.15,
      shadowRadius: 6,
      elevation: 4,
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.inputBg,
      borderWidth: 1.5,
      borderColor: colors.border,
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingVertical: 14,
    },
    iconContainer: {
      marginRight: 12,
      backgroundColor: colors.secondary,
      padding: 8,
      borderRadius: 10,
    },
    input: {
      flex: 1,
      fontSize: 15,
      color: colors.textDark,
      padding: 0,
      fontWeight: '500',
    },
    eyeButton: {
      padding: 4,
      backgroundColor: colors.secondary,
      borderRadius: 8,
    },
    forgotContainer: {
      alignItems: 'flex-end',
      marginTop: -10,
      marginBottom: 20,
    },
    forgotText: {
      color: colors.primary,
      fontWeight: '600',
      fontSize: 13,
    },
    termsText: {
      fontSize: 11,
      color: colors.placeholder,
      textAlign: 'center',
      lineHeight: 18,
      marginBottom: 24,
      paddingHorizontal: 20,
    },
    linkText: {
      color: colors.primary,
      fontWeight: '700',
    },
    buttonElevated: {
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: isDark ? 0.6 : 0.4,
      shadowRadius: 10,
      elevation: 8,
      marginBottom: 24,
    },
    signInButton: {
      backgroundColor: colors.primary,
      borderRadius: 16,
      overflow: 'hidden',
    },
    buttonInner: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 16,
      backgroundColor: colors.primary,
      borderWidth: 2,
      borderColor: colors.primary + '80',
      borderRadius: 16,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: isDark ? 0.4 : 0.2,
      shadowRadius: 4,
      elevation: 4,
    },
    signInText: {
      color: '#FFFFFF',
      fontWeight: '800',
      fontSize: 16,
      letterSpacing: 3,
      marginRight: 8,
      textShadowColor: 'rgba(0,0,0,0.3)',
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 3,
    },
    buttonIcon: {
      marginLeft: 4,
    },
    dividerSection: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 24,
    },
    dividerLine: {
      flex: 1,
      height: 1,
      backgroundColor: colors.border,
    },
    dividerText: {
      marginHorizontal: 16,
      color: colors.placeholder,
      fontSize: 10,
      fontWeight: '600',
      letterSpacing: 2,
    },
    socialSection: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 20,
      marginBottom: 10,
    },
    socialBtnElevated: {
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: isDark ? 0.3 : 0.2,
      shadowRadius: 6,
      elevation: 4,
    },
    socialBtn: {
      width: 56,
      height: 56,
      borderRadius: 16,
      backgroundColor: colors.card,
      borderWidth: 1.5,
      borderColor: colors.border,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.2 : 0.1,
      shadowRadius: 3,
      elevation: 3,
    },
    socialIcon: {
      color: colors.primary,
      fontSize: 24,
      fontWeight: '800',
    },
    footerSection: {
      flexDirection: 'row',
      justifyContent: 'center',
      paddingBottom: 30,
      paddingTop: 10,
    },
    footerText: {
      color: colors.textGray,
      fontSize: 14,
      fontWeight: '500',
    },
    signupLink: {
      color: colors.primary,
      fontWeight: '800',
      fontSize: 14,
      letterSpacing: 0.5,
    },
  });

  return (
    <SafeAreaView style={dynamicStyles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
          
          <View style={dynamicStyles.headerSection}>
            <View style={dynamicStyles.patternOverlay}>
              <View style={dynamicStyles.logoElevatedContainer}>
                <View style={dynamicStyles.logoOuterRing}>
                  <View style={dynamicStyles.logoInnerRing}>
                    <View style={dynamicStyles.logoEmbossed}>
                      <Image 
                        source={require("@/assets/images/chicken.png")}
                        style={dynamicStyles.logo}
                      />
                    </View>
                  </View>
                </View>
              </View>
              <Text style={dynamicStyles.restaurantName}>SIGN IN</Text>
              <Text style={dynamicStyles.restaurantSubtitle}>To E-Chicken and Chills</Text>
              <View style={dynamicStyles.taglineContainer}>
                <View style={dynamicStyles.taglineLine} />
                <Text style={dynamicStyles.taglineText}>Taste it, Feel it.</Text>
                <View style={dynamicStyles.taglineLine} />
              </View>
            </View>
          </View>

          <View style={dynamicStyles.cardContainer}>
            <View style={dynamicStyles.cardTopShadow} />
            <View style={dynamicStyles.card}>
              <View style={dynamicStyles.welcomeSection}>
                <Text style={dynamicStyles.welcomeText}>Welcome Back!</Text>
                <Text style={dynamicStyles.welcomeSubtext}>Sign in to order your favorites</Text>
              </View>

              <View style={dynamicStyles.inputGroup}>
                <Text style={dynamicStyles.label}>EMAIL ADDRESS</Text>
                <View style={dynamicStyles.inputElevated}>
                  <View style={dynamicStyles.inputWrapper}>
                    <View style={dynamicStyles.iconContainer}>
                      <Ionicons name="mail-outline" size={18} color={colors.primary} />
                    </View>
                    <TextInput 
                      style={dynamicStyles.input} 
                      placeholder="Enter your email address" 
                      placeholderTextColor={colors.placeholder}
                      keyboardType="email-address"
                    />
                  </View>
                </View>
              </View>

              <View style={dynamicStyles.inputGroup}>
                <Text style={dynamicStyles.label}>PASSWORD</Text>
                <View style={dynamicStyles.inputElevated}>
                  <View style={dynamicStyles.inputWrapper}>
                    <View style={dynamicStyles.iconContainer}>
                      <Ionicons name="lock-closed-outline" size={18} color={colors.primary} />
                    </View>
                    <TextInput 
                      style={[dynamicStyles.input, { flex: 1 }]} 
                      placeholder="Enter your password" 
                      placeholderTextColor={colors.placeholder}
                      secureTextEntry={!passwordVisible}
                    />
                    <TouchableOpacity 
                      onPress={() => setPasswordVisible(!passwordVisible)}
                      style={dynamicStyles.eyeButton}
                    >
                      <Ionicons 
                        name={passwordVisible ? "eye-outline" : "eye-off-outline"} 
                        size={20} 
                        color={colors.primary} 
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              <TouchableOpacity style={dynamicStyles.forgotContainer}>
                <Text style={dynamicStyles.forgotText}>Forgot password?</Text>
              </TouchableOpacity>

              <Text style={dynamicStyles.termsText}>
                By continuing, you agree to our{' '}
                <Text style={dynamicStyles.linkText}>Terms of Service</Text>
                {' '}and{' '}
                <Text style={dynamicStyles.linkText}>Privacy Policy</Text>
              </Text>

              <View style={dynamicStyles.buttonElevated}>
                <TouchableOpacity 
                  style={dynamicStyles.signInButton}
                  onPress={() => router.push('/(tabs)')}
                  activeOpacity={0.9}
                >
                  <View style={dynamicStyles.buttonInner}>
                    <Text style={dynamicStyles.signInText}>SIGN IN</Text>
                    <Ionicons name="arrow-forward" size={20} color="#FFF" style={dynamicStyles.buttonIcon} />
                  </View>
                </TouchableOpacity>
              </View>

              <View style={dynamicStyles.dividerSection}>
                <View style={dynamicStyles.dividerLine} />
                <Text style={dynamicStyles.dividerText}>OR CONTINUE WITH</Text>
                <View style={dynamicStyles.dividerLine} />
              </View>

              <View style={dynamicStyles.socialSection}>
                <View style={dynamicStyles.socialBtnElevated}>
                  <TouchableOpacity style={dynamicStyles.socialBtn}>
                    <Text style={dynamicStyles.socialIcon}>G</Text>
                  </TouchableOpacity>
                </View>
                <View style={dynamicStyles.socialBtnElevated}>
                  <TouchableOpacity style={dynamicStyles.socialBtn}>
                    <Text style={dynamicStyles.socialIcon}>f</Text>
                  </TouchableOpacity>
                </View>
                <View style={dynamicStyles.socialBtnElevated}>
                  <TouchableOpacity style={dynamicStyles.socialBtn}>
                    <Ionicons name="logo-apple" size={24} color={colors.primary} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          <View style={dynamicStyles.footerSection}>
            <Text style={dynamicStyles.footerText}>New to E-Chicken & Chills? </Text>
            <TouchableOpacity onPress={() => router.push('/signUp')}>
              <Text style={dynamicStyles.signupLink}>Create Account</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}