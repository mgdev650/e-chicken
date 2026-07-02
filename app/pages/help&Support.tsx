import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

export default function HelpSupportScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { colors, dark: isDark } = theme;
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const faqs = [
    {
      id: 1,
      question: 'How do I place an order?',
      answer: 'Browse our menu, select your items, customize them to your liking, add to cart, and proceed to checkout. Choose your payment method and confirm your order.',
    },
    {
      id: 2,
      question: 'What payment methods are accepted?',
      answer: 'We accept Orange Money and MTN Mobile Money. You can pay securely using your mobile money account.',
    },
    {
      id: 3,
      question: 'How long does delivery take?',
      answer: 'Delivery typically takes 25-45 minutes depending on your location and order volume. You can track your order status in real-time.',
    },
    {
      id: 4,
      question: 'Can I customize my order?',
      answer: 'Yes! You can customize spice levels, cooking preferences, add extras, and choose sides for your grilled chicken orders.',
    },
    {
      id: 5,
      question: 'How do I contact customer support?',
      answer: 'You can reach us through the in-app chat, call us, or send an email. We\'re available 24/7 to assist you.',
    },
  ];

  const handleCall = () => {
    Linking.openURL('tel:+237678000000');
  };

  const handleEmail = () => {
    Linking.openURL('mailto:support@echicken.cm');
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
    content: {
      padding: 16,
      paddingBottom: 40,
    },
    contactSection: {
      marginBottom: 24,
      gap: 10,
    },
    contactCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
    },
    contactIcon: {
      width: 48,
      height: 48,
      borderRadius: 14,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 14,
    },
    contactInfo: {
      flex: 1,
    },
    contactTitle: {
      fontSize: 15,
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: 2,
    },
    contactDesc: {
      fontSize: 13,
      color: colors.textGray,
    },
    faqSection: {
      marginTop: 8,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: colors.textDark,
      marginBottom: 12,
    },
    faqCard: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
      marginBottom: 10,
    },
    faqHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    faqQuestion: {
      fontSize: 15,
      fontWeight: '600',
      color: colors.textDark,
      flex: 1,
      marginRight: 10,
    },
    faqAnswer: {
      fontSize: 14,
      color: colors.textGray,
      lineHeight: 20,
      marginTop: 12,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
  });

  return (
    <SafeAreaView style={dynamicStyles.container}>
      <View style={dynamicStyles.header}>
        <TouchableOpacity onPress={() => router.back()} style={dynamicStyles.backButton}>
          <Ionicons name="chevron-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={dynamicStyles.headerTitle}>Help & Support</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={dynamicStyles.content}>
        {/* Contact Cards */}
        <View style={dynamicStyles.contactSection}>
          <TouchableOpacity style={dynamicStyles.contactCard} onPress={handleCall}>
            <View style={[dynamicStyles.contactIcon, { backgroundColor: isDark ? '#1B3D1F' : '#E8F5E9' }]}>
              <Ionicons name="call" size={24} color={colors.success} />
            </View>
            <View style={dynamicStyles.contactInfo}>
              <Text style={dynamicStyles.contactTitle}>Call Us</Text>
              <Text style={dynamicStyles.contactDesc}>+237 678 000 000</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textGray} />
          </TouchableOpacity>

          <TouchableOpacity style={dynamicStyles.contactCard} onPress={handleEmail}>
            <View style={[dynamicStyles.contactIcon, { backgroundColor: isDark ? '#3D2E1A' : '#FFF3E0' }]}>
              <Ionicons name="mail" size={24} color={colors.primary} />
            </View>
            <View style={dynamicStyles.contactInfo}>
              <Text style={dynamicStyles.contactTitle}>Email Us</Text>
              <Text style={dynamicStyles.contactDesc}>support@echicken.cm</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textGray} />
          </TouchableOpacity>

          <TouchableOpacity style={dynamicStyles.contactCard}>
            <View style={[dynamicStyles.contactIcon, { backgroundColor: isDark ? '#1A2D3D' : '#E3F2FD' }]}>
              <Ionicons name="chatbubble-ellipses" size={24} color="#0277BD" />
            </View>
            <View style={dynamicStyles.contactInfo}>
              <Text style={dynamicStyles.contactTitle}>Live Chat</Text>
              <Text style={dynamicStyles.contactDesc}>Chat with us in real-time</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textGray} />
          </TouchableOpacity>
        </View>

        {/* FAQs */}
        <View style={dynamicStyles.faqSection}>
          <Text style={dynamicStyles.sectionTitle}>Frequently Asked Questions</Text>
          {faqs.map((faq) => (
            <TouchableOpacity
              key={faq.id}
              style={dynamicStyles.faqCard}
              onPress={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
            >
              <View style={dynamicStyles.faqHeader}>
                <Text style={dynamicStyles.faqQuestion}>{faq.question}</Text>
                <Ionicons
                  name={expandedFaq === faq.id ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color={colors.primary}
                />
              </View>
              {expandedFaq === faq.id && (
                <Text style={dynamicStyles.faqAnswer}>{faq.answer}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}