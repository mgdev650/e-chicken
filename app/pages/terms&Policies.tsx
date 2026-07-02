import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

const TABS = ['Terms of Service', 'Privacy Policy', 'Refund Policy'];

export default function TermsPoliciesScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { colors, dark: isDark } = theme;
  const [activeTab, setActiveTab] = useState(0);

  const termsContent = {
    title: 'Terms of Service',
    lastUpdated: 'Last updated: January 1, 2024',
    sections: [
      {
        title: '1. Acceptance of Terms',
        content: 'By accessing and using E-Chicken & Chills services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not use our services.',
      },
      {
        title: '2. Account Registration',
        content: 'To use certain features of our service, you must register for an account. You agree to provide accurate and complete information during registration and to keep your account information updated.',
      },
      {
        title: '3. Ordering and Payment',
        content: 'All orders placed through our platform are subject to acceptance and availability. Prices are listed in FCFA and may be subject to change. Payment must be made through approved payment methods including Orange Money and MTN Mobile Money.',
      },
      {
        title: '4. Delivery',
        content: 'We strive to deliver your orders within the estimated time frame. Delivery times may vary based on location, order volume, and other factors. We are not responsible for delays caused by circumstances beyond our control.',
      },
      {
        title: '5. Cancellation and Refunds',
        content: 'Orders may be cancelled before they are prepared. Once preparation has begun, cancellations may not be possible. Refunds will be processed according to our Refund Policy.',
      },
    ],
  };

  const privacyContent = {
    title: 'Privacy Policy',
    lastUpdated: 'Last updated: January 1, 2024',
    sections: [
      {
        title: '1. Information Collection',
        content: 'We collect personal information that you provide to us, including your name, phone number, email address, and delivery location. We also collect information about your orders and usage patterns.',
      },
      {
        title: '2. Use of Information',
        content: 'Your information is used to process orders, improve our services, and communicate with you about promotions and updates. We do not sell or share your personal information with third parties for marketing purposes.',
      },
      {
        title: '3. Data Security',
        content: 'We implement appropriate security measures to protect your personal information. However, no method of transmission over the internet is 100% secure.',
      },
      {
        title: '4. Cookies',
        content: 'We use cookies and similar technologies to enhance your experience and analyze usage patterns. You can control cookie settings through your browser.',
      },
      {
        title: '5. Your Rights',
        content: 'You have the right to access, correct, or delete your personal information. Contact us to exercise these rights.',
      },
    ],
  };

  const refundContent = {
    title: 'Refund Policy',
    lastUpdated: 'Last updated: January 1, 2024',
    sections: [
      {
        title: '1. Eligibility for Refunds',
        content: 'Refunds are available for orders that were not delivered, were significantly delayed, or contained incorrect items. Refund requests must be submitted within 24 hours of delivery.',
      },
      {
        title: '2. Refund Process',
        content: 'To request a refund, contact our customer support team with your order number and details of the issue. Approved refunds will be processed within 3-5 business days.',
      },
      {
        title: '3. Non-Refundable Items',
        content: 'Customized orders that were prepared as specified cannot be refunded. Delivery fees are non-refundable unless the delay was caused by our service.',
      },
      {
        title: '4. Payment Method',
        content: 'Refunds will be issued to the original payment method used for the order (Orange Money or MTN MoMo).',
      },
    ],
  };

  const getActiveContent = () => {
    switch (activeTab) {
      case 0: return termsContent;
      case 1: return privacyContent;
      case 2: return refundContent;
      default: return termsContent;
    }
  };

  const content = getActiveContent();

  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: colors.card,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    backButton: {
      padding: 4,
    },
    headerTitle: {
      fontSize: 17,
      fontWeight: '600',
      color: colors.textDark,
    },
    tabsContainer: {
      backgroundColor: colors.card,
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    tab: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
      marginRight: 8,
      backgroundColor: colors.background,
    },
    tabActive: {
      backgroundColor: colors.primary,
    },
    tabText: {
      fontSize: 13,
      fontWeight: '500',
      color: colors.textGray,
    },
    tabTextActive: {
      color: '#FFFFFF',
      fontWeight: '600',
    },
    content: {
      padding: 16,
      paddingBottom: 40,
    },
    title: {
      fontSize: 24,
      fontWeight: '800',
      color: colors.textDark,
      marginBottom: 4,
    },
    lastUpdated: {
      fontSize: 13,
      color: colors.textGray,
      marginBottom: 24,
    },
    section: {
      marginBottom: 20,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: colors.textDark,
      marginBottom: 8,
    },
    sectionContent: {
      fontSize: 14,
      color: colors.textGray,
      lineHeight: 22,
    },
    contactSection: {
      marginTop: 20,
      paddingTop: 20,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    contactTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.textDark,
      marginBottom: 8,
    },
    contactText: {
      fontSize: 14,
      color: colors.textGray,
      marginBottom: 12,
    },
    contactInfo: {
      gap: 8,
    },
    contactItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    contactDetail: {
      fontSize: 14,
      color: colors.primary,
      fontWeight: '500',
    },
  });

  return (
    <SafeAreaView style={dynamicStyles.container}>
      <View style={dynamicStyles.header}>
        <TouchableOpacity onPress={() => router.back()} style={dynamicStyles.backButton}>
          <Ionicons name="chevron-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={dynamicStyles.headerTitle}>Terms & Policies</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Tabs */}
      <View style={dynamicStyles.tabsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {TABS.map((tab, index) => (
            <TouchableOpacity
              key={index}
              style={[dynamicStyles.tab, activeTab === index && dynamicStyles.tabActive]}
              onPress={() => setActiveTab(index)}
            >
              <Text style={[dynamicStyles.tabText, activeTab === index && dynamicStyles.tabTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={dynamicStyles.content}>
        <Text style={dynamicStyles.title}>{content.title}</Text>
        <Text style={dynamicStyles.lastUpdated}>{content.lastUpdated}</Text>

        {content.sections.map((section, index) => (
          <View key={index} style={dynamicStyles.section}>
            <Text style={dynamicStyles.sectionTitle}>{section.title}</Text>
            <Text style={dynamicStyles.sectionContent}>{section.content}</Text>
          </View>
        ))}

        <View style={dynamicStyles.contactSection}>
          <Text style={dynamicStyles.contactTitle}>Questions?</Text>
          <Text style={dynamicStyles.contactText}>
            If you have any questions about our policies, please contact us at:
          </Text>
          <View style={dynamicStyles.contactInfo}>
            <View style={dynamicStyles.contactItem}>
              <Ionicons name="mail-outline" size={16} color={colors.primary} />
              <Text style={dynamicStyles.contactDetail}>support@echicken.cm</Text>
            </View>
            <View style={dynamicStyles.contactItem}>
              <Ionicons name="call-outline" size={16} color={colors.primary} />
              <Text style={dynamicStyles.contactDetail}>+237 678 000 000</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}