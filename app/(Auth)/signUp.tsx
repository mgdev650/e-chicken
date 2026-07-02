import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState, useRef } from 'react';
import {
  Image,
  KeyboardAvoidingView, Platform,
  ScrollView,
  StyleSheet,
  Text, TextInput, TouchableOpacity,
  View,
  Alert,
  Modal,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

const CAMEROON_REGIONS = [
  'Adamawa',
  'Centre',
  'East',
  'Far North',
  'Littoral',
  'North',
  'Northwest',
  'South',
  'Southwest',
  'West',
];

export default function SignUpScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { colors, dark: isDark } = theme;
  
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [step, setStep] = useState(1);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const otpInputs = useRef([]);

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [town, setTown] = useState('');
  const [quarter, setQuarter] = useState('');
  
  const [showRegionPicker, setShowRegionPicker] = useState(false);

  const handleOtpChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 5) {
      otpInputs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputs.current[index - 1]?.focus();
    }
  };

  const handleCreateAccount = () => {
    if (!fullName.trim()) {
      Alert.alert('Required', 'Please enter your full name');
      return;
    }
    if (!phoneNumber.trim()) {
      Alert.alert('Required', 'Please enter your phone number');
      return;
    }
    if (!selectedRegion) {
      Alert.alert('Required', 'Please select your region');
      return;
    }
    if (!town.trim()) {
      Alert.alert('Required', 'Please enter your town');
      return;
    }
    if (!quarter.trim()) {
      Alert.alert('Required', 'Please enter your quarter');
      return;
    }
    if (!termsAccepted) {
      Alert.alert('Terms & Conditions', 'Please accept the Terms of Service and Privacy Policy to continue.');
      return;
    }
    setStep(2);
  };

  const handleVerifyOtp = () => {
    const otpCode = otp.join('');
    if (otpCode.length < 6) {
      Alert.alert('Invalid OTP', 'Please enter the complete 6-digit code.');
      return;
    }
    Alert.alert('Success', 'Your account has been created successfully!');
    router.push('/(tabs)');
  };

  const handleResendOtp = () => {
    Alert.alert('OTP Sent', 'A new verification code has been sent to your phone.');
  };

  const dynamicStyles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.secondary },
    headerSection: {
      backgroundColor: colors.primary,
      paddingBottom: 40,
      borderBottomLeftRadius: 50,
      borderBottomRightRadius: 50,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: isDark ? 0.5 : 0.3,
      shadowRadius: 20,
      elevation: 15,
    },
    patternOverlay: { alignItems: 'center', paddingTop: 50 },
    logoElevatedContainer: {
      marginBottom: 20,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: isDark ? 0.5 : 0.3,
      shadowRadius: 12,
      elevation: 12,
    },
    logoOuterRing: { backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 150, padding: 6 },
    logoInnerRing: { backgroundColor: 'rgba(255,255,255,0.5)', borderRadius: 165, padding: 6 },
    logoEmbossed: {
      backgroundColor: colors.primary,
      borderRadius: 90,
      padding: 8,
      borderWidth: 3,
      borderColor: colors.primary + '80',
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: isDark ? 0.4 : 0.2,
      shadowRadius: 6,
      elevation: 6,
    },
    logo: { width: 120, height: 120, top: 10 },
    restaurantName: {
      fontSize: 42, fontWeight: '900', color: '#FFFFFF', letterSpacing: 8,
      textShadowColor: 'rgba(0,0,0,0.3)', textShadowOffset: { width: 0, height: 3 }, textShadowRadius: 6,
    },
    restaurantSubtitle: {
      fontSize: 18, fontWeight: '700', color: 'rgba(255,255,255,0.8)', letterSpacing: 2, marginTop: 5,
      textShadowColor: 'rgba(0,0,0,0.2)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 4,
    },
    taglineContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 15 },
    taglineLine: { width: 40, height: 1, backgroundColor: 'rgba(255,255,255,0.6)' },
    taglineText: { marginHorizontal: 15, color: 'rgba(255,255,255,0.8)', fontSize: 12, fontWeight: '600', letterSpacing: 3 },
    cardContainer: { flex: 1, marginTop: -30, marginHorizontal: 20, marginBottom: 20 },
    cardTopShadow: { height: 30, backgroundColor: 'transparent' },
    card: {
      backgroundColor: colors.card, borderRadius: 30, paddingHorizontal: 24, paddingTop: 30, paddingBottom: 30,
      borderWidth: 1, borderColor: colors.border,
      shadowColor: colors.primary, shadowOffset: { width: 0, height: 8 },
      shadowOpacity: isDark ? 0.3 : 0.15, shadowRadius: 20, elevation: 10,
    },
    welcomeSection: { marginBottom: 30 },
    welcomeText: { fontSize: 28, fontWeight: '800', color: colors.primary, marginBottom: 5, letterSpacing: 1 },
    welcomeSubtext: { fontSize: 14, color: colors.textGray, fontWeight: '500' },
    inputGroup: { marginBottom: 18 },
    label: { fontSize: 11, fontWeight: '700', color: colors.primary, marginBottom: 10, marginLeft: 5, letterSpacing: 2 },
    inputElevated: {
      shadowColor: colors.primary, shadowOffset: { width: 0, height: 3 },
      shadowOpacity: isDark ? 0.25 : 0.15, shadowRadius: 6, elevation: 4,
    },
    inputWrapper: {
      flexDirection: 'row', alignItems: 'center', backgroundColor: colors.inputBg,
      borderWidth: 1.5, borderColor: colors.border, borderRadius: 16, paddingHorizontal: 16, paddingVertical: 14,
    },
    iconContainer: { marginRight: 12, backgroundColor: colors.secondary, padding: 8, borderRadius: 10 },
    input: { flex: 1, fontSize: 15, color: colors.textDark, padding: 0, fontWeight: '500' },
    placeholderText: { color: colors.placeholder },
    phonePrefix: {
      fontSize: 15, fontWeight: '600', color: colors.primary, marginRight: 8, paddingRight: 8,
      borderRightWidth: 1, borderRightColor: colors.border,
    },
    eyeButton: { padding: 4, backgroundColor: colors.secondary, borderRadius: 8 },
    termsCheckContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 24, paddingHorizontal: 5 },
    checkbox: {
      width: 24, height: 24, borderRadius: 8, borderWidth: 2, borderColor: colors.border,
      backgroundColor: colors.inputBg, justifyContent: 'center', alignItems: 'center', marginRight: 12,
      shadowColor: colors.primary, shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.25 : 0.15, shadowRadius: 3, elevation: 3,
    },
    checkboxActive: { backgroundColor: colors.primary, borderColor: colors.primary },
    termsCheckText: { flex: 1, fontSize: 12, color: colors.placeholder, lineHeight: 18 },
    linkText: { color: colors.primary, fontWeight: '700' },
    buttonElevated: {
      shadowColor: colors.primary, shadowOffset: { width: 0, height: 6 },
      shadowOpacity: isDark ? 0.6 : 0.4, shadowRadius: 10, elevation: 8, marginBottom: 24,
    },
    signInButton: { backgroundColor: colors.primary, borderRadius: 16, overflow: 'hidden' },
    buttonInner: {
      flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16,
      backgroundColor: colors.primary, borderWidth: 2, borderColor: colors.primary + '80', borderRadius: 16,
      shadowColor: colors.shadow, shadowOffset: { width: 0, height: -2 },
      shadowOpacity: isDark ? 0.4 : 0.2, shadowRadius: 4, elevation: 4,
    },
    signInText: {
      color: '#FFFFFF', fontWeight: '800', fontSize: 14, letterSpacing: 3, marginRight: 8,
      textShadowColor: 'rgba(0,0,0,0.3)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 3,
    },
    buttonIcon: { marginLeft: 4 },
    dividerSection: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
    dividerLine: { flex: 1, height: 1, backgroundColor: colors.border },
    dividerText: { marginHorizontal: 16, color: colors.placeholder, fontSize: 10, fontWeight: '600', letterSpacing: 2 },
    socialSection: { flexDirection: 'row', justifyContent: 'center', gap: 20, marginBottom: 10 },
    socialBtnElevated: {
      shadowColor: colors.primary, shadowOffset: { width: 0, height: 3 },
      shadowOpacity: isDark ? 0.3 : 0.2, shadowRadius: 6, elevation: 4,
    },
    socialBtn: {
      width: 56, height: 56, borderRadius: 16, backgroundColor: colors.card, borderWidth: 1.5,
      borderColor: colors.border, justifyContent: 'center', alignItems: 'center',
      shadowColor: colors.shadow, shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.2 : 0.1, shadowRadius: 3, elevation: 3,
    },
    socialIcon: { color: colors.primary, fontSize: 24, fontWeight: '800' },
    modalOverlay: { flex: 1, backgroundColor: colors.overlay, justifyContent: 'flex-end' },
    modalContent: {
      backgroundColor: colors.card, borderTopLeftRadius: 30, borderTopRightRadius: 30,
      maxHeight: '70%', paddingBottom: Platform.OS === 'ios' ? 40 : 20,
    },
    modalHeader: {
      flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
      paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: colors.border,
    },
    modalTitle: { fontSize: 18, fontWeight: '700', color: colors.primary },
    regionItem: {
      flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
      paddingVertical: 16, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: colors.border,
    },
    regionItemActive: { backgroundColor: colors.secondary },
    regionItemText: { fontSize: 16, color: colors.textDark, fontWeight: '500' },
    regionItemTextActive: { color: colors.primary, fontWeight: '700' },
    otpSection: { alignItems: 'center', paddingVertical: 10 },
    otpIconContainer: {
      backgroundColor: colors.secondary, padding: 20, borderRadius: 40, marginBottom: 20,
      borderWidth: 2, borderColor: colors.border,
      shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 },
      shadowOpacity: isDark ? 0.25 : 0.15, shadowRadius: 8, elevation: 5,
    },
    otpTitle: { fontSize: 24, fontWeight: '800', color: colors.primary, marginBottom: 8, letterSpacing: 1 },
    otpSubtext: { fontSize: 14, color: colors.textGray, textAlign: 'center', marginBottom: 30, paddingHorizontal: 20, lineHeight: 20 },
    otpContainer: { flexDirection: 'row', justifyContent: 'center', gap: 10, marginBottom: 30 },
    otpInputElevated: {
      shadowColor: colors.primary, shadowOffset: { width: 0, height: 3 },
      shadowOpacity: isDark ? 0.3 : 0.2, shadowRadius: 6, elevation: 4,
    },
    otpInput: {
      width: 45, height: 55, borderWidth: 2, borderColor: colors.border, borderRadius: 12,
      backgroundColor: colors.inputBg, textAlign: 'center', fontSize: 22, fontWeight: '700', color: colors.primary,
    },
    resendContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 16 },
    resendText: { color: colors.textGray, fontSize: 14 },
    resendLink: { color: colors.primary, fontWeight: '700', fontSize: 14 },
    backButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 20, paddingVertical: 10 },
    backText: { color: colors.primary, fontWeight: '600', fontSize: 14, marginLeft: 8 },
    footerSection: { flexDirection: 'row', justifyContent: 'center', paddingBottom: 30, paddingTop: 10 },
    footerText: { color: colors.textGray, fontSize: 14, fontWeight: '500' },
    signupLink: { color: colors.primary, fontWeight: '800', fontSize: 14, letterSpacing: 0.5 },
  });

  if (step === 2) {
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
                        <Image source={require("@/assets/images/chicken.png")} style={dynamicStyles.logo} />
                      </View>
                    </View>
                  </View>
                </View>
                <Text style={dynamicStyles.restaurantName}>VERIFY</Text>
                <Text style={dynamicStyles.restaurantSubtitle}>Enter OTP Code</Text>
              </View>
            </View>

            <View style={dynamicStyles.cardContainer}>
              <View style={dynamicStyles.cardTopShadow} />
              <View style={dynamicStyles.card}>
                <View style={dynamicStyles.otpSection}>
                  <View style={dynamicStyles.otpIconContainer}>
                    <Ionicons name="shield-checkmark-outline" size={40} color={colors.primary} />
                  </View>
                  <Text style={dynamicStyles.otpTitle}>Verification Code</Text>
                  <Text style={dynamicStyles.otpSubtext}>We've sent a 6-digit code to your phone number</Text>
                  
                  <View style={dynamicStyles.otpContainer}>
                    {otp.map((digit, index) => (
                      <View key={index} style={dynamicStyles.otpInputElevated}>
                        <TextInput
                          ref={ref => otpInputs.current[index] = ref}
                          style={dynamicStyles.otpInput}
                          value={digit}
                          onChangeText={(text) => handleOtpChange(text, index)}
                          onKeyPress={(e) => handleOtpKeyPress(e, index)}
                          keyboardType="number-pad"
                          maxLength={1}
                          selectionColor={colors.primary}
                        />
                      </View>
                    ))}
                  </View>

                  <View style={dynamicStyles.buttonElevated}>
                    <TouchableOpacity style={dynamicStyles.signInButton} onPress={handleVerifyOtp} activeOpacity={0.9}>
                      <View style={dynamicStyles.buttonInner}>
                        <Text style={dynamicStyles.signInText}>VERIFY & CONTINUE</Text>
                        <Ionicons name="checkmark-circle" size={20} color="#FFF" style={dynamicStyles.buttonIcon} />
                      </View>
                    </TouchableOpacity>
                  </View>

                  <View style={dynamicStyles.resendContainer}>
                    <Text style={dynamicStyles.resendText}>Didn't receive the code? </Text>
                    <TouchableOpacity onPress={handleResendOtp}>
                      <Text style={dynamicStyles.resendLink}>Resend</Text>
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity style={dynamicStyles.backButton} onPress={() => setStep(1)}>
                    <Ionicons name="arrow-back" size={18} color={colors.primary} />
                    <Text style={dynamicStyles.backText}>Back to Sign Up</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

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
                      <Image source={require("@/assets/images/chicken.png")} style={dynamicStyles.logo} />
                    </View>
                  </View>
                </View>
              </View>
              <Text style={dynamicStyles.restaurantName}>SIGN UP</Text>
              <Text style={dynamicStyles.restaurantSubtitle}>Join E-Chicken and Chills</Text>
              <View style={dynamicStyles.taglineContainer}>
                <View style={dynamicStyles.taglineLine} />
                <Text style={dynamicStyles.taglineText}>CREATE ACCOUNT</Text>
                <View style={dynamicStyles.taglineLine} />
              </View>
            </View>
          </View>

          <View style={dynamicStyles.cardContainer}>
            <View style={dynamicStyles.cardTopShadow} />
            <View style={dynamicStyles.card}>
              <View style={dynamicStyles.welcomeSection}>
                <Text style={dynamicStyles.welcomeText}>Get Started!</Text>
                <Text style={dynamicStyles.welcomeSubtext}>Create your account to order</Text>
              </View>

              <View style={dynamicStyles.inputGroup}>
                <Text style={dynamicStyles.label}>FULL NAME</Text>
                <View style={dynamicStyles.inputElevated}>
                  <View style={dynamicStyles.inputWrapper}>
                    <View style={dynamicStyles.iconContainer}>
                      <Ionicons name="person-outline" size={18} color={colors.primary} />
                    </View>
                    <TextInput style={dynamicStyles.input} placeholder="Enter your full name" placeholderTextColor={colors.placeholder} value={fullName} onChangeText={setFullName} />
                  </View>
                </View>
              </View>

              <View style={dynamicStyles.inputGroup}>
                <Text style={dynamicStyles.label}>PHONE NUMBER</Text>
                <View style={dynamicStyles.inputElevated}>
                  <View style={dynamicStyles.inputWrapper}>
                    <View style={dynamicStyles.iconContainer}>
                      <Ionicons name="call-outline" size={18} color={colors.primary} />
                    </View>
                    <Text style={dynamicStyles.phonePrefix}>+237</Text>
                    <TextInput style={dynamicStyles.input} placeholder="6XX XXX XXX" placeholderTextColor={colors.placeholder} keyboardType="phone-pad" maxLength={9} value={phoneNumber} onChangeText={setPhoneNumber} />
                  </View>
                </View>
              </View>

              <View style={dynamicStyles.inputGroup}>
                <Text style={dynamicStyles.label}>EMAIL ADDRESS (OPTIONAL)</Text>
                <View style={dynamicStyles.inputElevated}>
                  <View style={dynamicStyles.inputWrapper}>
                    <View style={dynamicStyles.iconContainer}>
                      <Ionicons name="mail-outline" size={18} color={colors.primary} />
                    </View>
                    <TextInput style={dynamicStyles.input} placeholder="Enter your email address" placeholderTextColor={colors.placeholder} keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
                  </View>
                </View>
              </View>

              <View style={dynamicStyles.inputGroup}>
                <Text style={dynamicStyles.label}>REGION</Text>
                <View style={dynamicStyles.inputElevated}>
                  <TouchableOpacity style={dynamicStyles.inputWrapper} onPress={() => setShowRegionPicker(true)} activeOpacity={0.7}>
                    <View style={dynamicStyles.iconContainer}>
                      <Ionicons name="map-outline" size={18} color={colors.primary} />
                    </View>
                    <Text style={[dynamicStyles.input, !selectedRegion && dynamicStyles.placeholderText]}>
                      {selectedRegion || 'Select your region'}
                    </Text>
                    <Ionicons name="chevron-down" size={20} color={colors.primary} />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={dynamicStyles.inputGroup}>
                <Text style={dynamicStyles.label}>TOWN/CITY</Text>
                <View style={dynamicStyles.inputElevated}>
                  <View style={dynamicStyles.inputWrapper}>
                    <View style={dynamicStyles.iconContainer}>
                      <Ionicons name="business-outline" size={18} color={colors.primary} />
                    </View>
                    <TextInput style={dynamicStyles.input} placeholder="Enter your town or city" placeholderTextColor={colors.placeholder} value={town} onChangeText={setTown} />
                  </View>
                </View>
              </View>

              <View style={dynamicStyles.inputGroup}>
                <Text style={dynamicStyles.label}>QUARTER/DISTRICT</Text>
                <View style={dynamicStyles.inputElevated}>
                  <View style={dynamicStyles.inputWrapper}>
                    <View style={dynamicStyles.iconContainer}>
                      <Ionicons name="location-outline" size={18} color={colors.primary} />
                    </View>
                    <TextInput style={dynamicStyles.input} placeholder="Enter your quarter or district" placeholderTextColor={colors.placeholder} value={quarter} onChangeText={setQuarter} />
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
                    <TextInput style={[dynamicStyles.input, { flex: 1 }]} placeholder="Create a password" placeholderTextColor={colors.placeholder} secureTextEntry={!passwordVisible} value={password} onChangeText={setPassword} />
                    <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)} style={dynamicStyles.eyeButton}>
                      <Ionicons name={passwordVisible ? "eye-outline" : "eye-off-outline"} size={20} color={colors.primary} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              <TouchableOpacity style={dynamicStyles.termsCheckContainer} onPress={() => setTermsAccepted(!termsAccepted)} activeOpacity={0.7}>
                <View style={[dynamicStyles.checkbox, termsAccepted && dynamicStyles.checkboxActive]}>
                  {termsAccepted && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
                </View>
                <Text style={dynamicStyles.termsCheckText}>
                  I agree to the{' '}<Text style={dynamicStyles.linkText}>Terms of Service</Text>{' '}and{' '}<Text style={dynamicStyles.linkText}>Privacy Policy</Text>
                </Text>
              </TouchableOpacity>

              <View style={dynamicStyles.buttonElevated}>
                <TouchableOpacity style={dynamicStyles.signInButton} onPress={handleCreateAccount} activeOpacity={0.9}>
                  <View style={dynamicStyles.buttonInner}>
                    <Text style={dynamicStyles.signInText}>CREATE ACCOUNT</Text>
                    <Ionicons name="arrow-forward" size={20} color="#FFF" style={dynamicStyles.buttonIcon} />
                  </View>
                </TouchableOpacity>
              </View>

              <View style={dynamicStyles.dividerSection}>
                <View style={dynamicStyles.dividerLine} />
                <Text style={dynamicStyles.dividerText}>OR SIGN UP WITH</Text>
                <View style={dynamicStyles.dividerLine} />
              </View>

              <View style={dynamicStyles.socialSection}>
                <View style={dynamicStyles.socialBtnElevated}>
                  <TouchableOpacity style={dynamicStyles.socialBtn}><Text style={dynamicStyles.socialIcon}>G</Text></TouchableOpacity>
                </View>
                <View style={dynamicStyles.socialBtnElevated}>
                  <TouchableOpacity style={dynamicStyles.socialBtn}><Text style={dynamicStyles.socialIcon}>f</Text></TouchableOpacity>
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
            <Text style={dynamicStyles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/signIn')}>
              <Text style={dynamicStyles.signupLink}>Log in</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal visible={showRegionPicker} transparent animationType="slide" onRequestClose={() => setShowRegionPicker(false)}>
        <View style={dynamicStyles.modalOverlay}>
          <View style={dynamicStyles.modalContent}>
            <View style={dynamicStyles.modalHeader}>
              <Text style={dynamicStyles.modalTitle}>Select Region</Text>
              <TouchableOpacity onPress={() => setShowRegionPicker(false)}>
                <Ionicons name="close" size={24} color={colors.primary} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={CAMEROON_REGIONS}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[dynamicStyles.regionItem, selectedRegion === item && dynamicStyles.regionItemActive]}
                  onPress={() => { setSelectedRegion(item); setShowRegionPicker(false); }}
                >
                  <Text style={[dynamicStyles.regionItemText, selectedRegion === item && dynamicStyles.regionItemTextActive]}>{item}</Text>
                  {selectedRegion === item && <Ionicons name="checkmark-circle" size={22} color={colors.primary} />}
                </TouchableOpacity>
              )}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}