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

export default function LoginScreen() {
  const router = useRouter();
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
          
          {/* Brand Header with Embossed Logo */}
          <View style={styles.headerSection}>
            <View style={styles.patternOverlay}>
              <View style={styles.logoElevatedContainer}>
                <View style={styles.logoOuterRing}>
                  <View style={styles.logoInnerRing}>
                    <View style={styles.logoEmbossed}>
                      <Image 
                        source={require("@/assets/images/chicken.png")}
                        style={styles.logo}
                      />
                    </View>
                  </View>
                </View>
              </View>
              <Text style={styles.restaurantName}>SIGN IN</Text>
              <Text style={styles.restaurantSubtitle}>To E-Chicken and Chills</Text>
              <View style={styles.taglineContainer}>
                <View style={styles.taglineLine} />
                <Text style={styles.taglineText}>Taste it, Feel it.</Text>
                <View style={styles.taglineLine} />
              </View>
            </View>
          </View>

          {/* Embossed Card */}
          <View style={styles.cardContainer}>
            <View style={styles.cardTopShadow} />
            <View style={styles.card}>
              <View style={styles.welcomeSection}>
                <Text style={styles.welcomeText}>Welcome Back!</Text>
                <Text style={styles.welcomeSubtext}>Sign in to order your favorites</Text>
              </View>

              {/* Email Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>EMAIL ADDRESS</Text>
                <View style={styles.inputElevated}>
                  <View style={styles.inputWrapper}>
                    <View style={styles.iconContainer}>
                      <Ionicons name="mail-outline" size={18} color="#FF4B00" />
                    </View>
                    <TextInput 
                      style={styles.input} 
                      placeholder="Enter your email address" 
                      placeholderTextColor="#B0B0B0"
                      keyboardType="email-address"
                    />
                  </View>
                </View>
              </View>

              {/* Password Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>PASSWORD</Text>
                <View style={styles.inputElevated}>
                  <View style={styles.inputWrapper}>
                    <View style={styles.iconContainer}>
                      <Ionicons name="lock-closed-outline" size={18} color="#FF4B00" />
                    </View>
                    <TextInput 
                      style={[styles.input, { flex: 1 }]} 
                      placeholder="Enter your password" 
                      placeholderTextColor="#B0B0B0"
                      secureTextEntry={!passwordVisible}
                    />
                    <TouchableOpacity 
                      onPress={() => setPasswordVisible(!passwordVisible)}
                      style={styles.eyeButton}
                    >
                      <Ionicons 
                        name={passwordVisible ? "eye-outline" : "eye-off-outline"} 
                        size={20} 
                        color="#FF4B00" 
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              {/* Forgot Password */}
              <TouchableOpacity style={styles.forgotContainer}>
                <Text style={styles.forgotText}>Forgot password?</Text>
              </TouchableOpacity>

              {/* Terms */}
              <Text style={styles.termsText}>
                By continuing, you agree to our{' '}
                <Text style={styles.linkText}>Terms of Service</Text>
                {' '}and{' '}
                <Text style={styles.linkText}>Privacy Policy</Text>
              </Text>

              {/* Sign In Button */}
              <View style={styles.buttonElevated}>
                <TouchableOpacity 
                  style={styles.signInButton}
                  onPress={() => router.push('../(tabs)')}
                  activeOpacity={0.9}
                >
                  <View style={styles.buttonInner}>
                    <Text style={styles.signInText}>SIGN IN</Text>
                    <Ionicons name="arrow-forward" size={20} color="#FFF" style={styles.buttonIcon} />
                  </View>
                </TouchableOpacity>
              </View>

              {/* Divider */}
              <View style={styles.dividerSection}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR CONTINUE WITH</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Social Buttons */}
              <View style={styles.socialSection}>
                <View style={styles.socialBtnElevated}>
                  <TouchableOpacity style={styles.socialBtn}>
                    <Text style={styles.socialIcon}>G</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.socialBtnElevated}>
                  <TouchableOpacity style={styles.socialBtn}>
                    <Text style={styles.socialIcon}>f</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.socialBtnElevated}>
                  <TouchableOpacity style={styles.socialBtn}>
                    <Ionicons name="logo-apple" size={24} color="#FF4B00" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footerSection}>
            <Text style={styles.footerText}>New to E-Chicken & Chills? </Text>
            <TouchableOpacity onPress={() => router.push('/signUp')}>
              <Text style={styles.signupLink}>Create Account</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F0',
  },
  
  // Header Section
  headerSection: {
    backgroundColor: '#FF4B00',
    paddingBottom: 40,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    shadowColor: '#FF4B00',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  patternOverlay: {
    alignItems: 'center',
    paddingTop: 50,
  },
  
  // Logo Embossing
  logoElevatedContainer: {
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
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
    backgroundColor: '#FF4B00',
    borderRadius: 90,
    padding: 8,
    borderWidth: 3,
    borderColor: '#FF6B35',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  logo: {
    width: 120,
    height: 120,
    top: 10
  },
  
  // Brand Text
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
    color: '#FFD1C1',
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
    backgroundColor: '#FFD1C1',
  },
  taglineText: {
    marginHorizontal: 15,
    color: '#FFD1C1',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 3,
  },
  
  // Card Section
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
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 30,
    borderWidth: 1,
    borderColor: '#FFD1C1',
    shadowColor: '#FF4B00',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  
  // Welcome Section
  welcomeSection: {
    marginBottom: 30,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FF4B00',
    marginBottom: 5,
    letterSpacing: 1,
  },
  welcomeSubtext: {
    fontSize: 14,
    color: '#999',
    fontWeight: '500',
  },
  
  // Input Fields
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FF4B00',
    marginBottom: 10,
    marginLeft: 5,
    letterSpacing: 2,
  },
  inputElevated: {
    shadowColor: '#FF4B00',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBF9',
    borderWidth: 1.5,
    borderColor: '#FFD1C1',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  iconContainer: {
    marginRight: 12,
    backgroundColor: '#FFF5F0',
    padding: 8,
    borderRadius: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#1A1A1A',
    padding: 0,
    fontWeight: '500',
  },
  eyeButton: {
    padding: 4,
    backgroundColor: '#FFF5F0',
    borderRadius: 8,
  },
  
  // Forgot Password
  forgotContainer: {
    alignItems: 'flex-end',
    marginTop: -10,
    marginBottom: 20,
  },
  forgotText: {
    color: '#FF4B00',
    fontWeight: '600',
    fontSize: 13,
  },
  
  // Terms
  termsText: {
    fontSize: 11,
    color: '#B0B0B0',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  linkText: {
    color: '#FF4B00',
    fontWeight: '700',
  },
  
  // Sign In Button
  buttonElevated: {
    shadowColor: '#FF4B00',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
    marginBottom: 24,
  },
  signInButton: {
    backgroundColor: '#FF4B00',
    borderRadius: 16,
    overflow: 'hidden',
  },
  buttonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    backgroundColor: '#FF4B00',
    borderWidth: 2,
    borderColor: '#FF6B35',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.2,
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
  
  // Divider
  dividerSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#FFD1C1',
  },
  dividerText: {
    marginHorizontal: 16,
    color: '#B0B0B0',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 2,
  },
  
  // Social Buttons
  socialSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 10,
  },
  socialBtnElevated: {
    shadowColor: '#FF4B00',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  socialBtn: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#FFD1C1',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  socialIcon: {
    color: '#FF4B00',
    fontSize: 24,
    fontWeight: '800',
  },
  
  // Footer
  footerSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 30,
    paddingTop: 10,
  },
  footerText: {
    color: '#999',
    fontSize: 14,
    fontWeight: '500',
  },
  signupLink: {
    color: '#FF4B00',
    fontWeight: '800',
    fontSize: 14,
    letterSpacing: 0.5,
  },
});