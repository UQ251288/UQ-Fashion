import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function CheckoutSuccessScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];

  const orderNum = 'ORD-' + Math.floor(1000000 + Math.random() * 9000000);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Progress bar */}
      <View style={styles.progressRow}>
        <View style={[styles.progressStep, { backgroundColor: themeColors.tint }]} />
        <View style={[styles.progressLine, { backgroundColor: themeColors.tint }]} />
        <View style={[styles.progressStep, { backgroundColor: themeColors.tint }]} />
        <View style={[styles.progressLine, { backgroundColor: themeColors.tint }]} />
        <View style={[styles.progressStep, { backgroundColor: themeColors.tint }]} />
      </View>

      <View style={styles.content}>
        {/* Success Icon */}
        <Ionicons name="checkmark-circle" size={100} color="#2E8B57" />
        
        <Text style={[styles.successTitle, { color: themeColors.text }]}>
          Order Placed Successfully!
        </Text>
        
        <Text style={[styles.successSubtitle, { color: themeColors.icon }]}>
          Thank you for shopping at UQ-Fashion. Your order is being processed and will be shipped shortly.
        </Text>

        {/* Invoice Info Card */}
        <View style={[styles.receiptCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <View style={styles.receiptRow}>
            <Text style={[styles.receiptLabel, { color: themeColors.icon }]}>Order Number</Text>
            <Text style={[styles.receiptValue, { color: themeColors.text }]}>{orderNum}</Text>
          </View>
          <View style={styles.receiptRow}>
            <Text style={[styles.receiptLabel, { color: themeColors.icon }]}>Estimated Delivery</Text>
            <Text style={[styles.receiptValue, { color: themeColors.text }]}>2-4 Business Days</Text>
          </View>
        </View>

        {/* Navigation Buttons */}
        <TouchableOpacity
          onPress={() => router.replace({ pathname: '/screens/tracking', params: { orderId: orderNum } })}
          style={[styles.trackBtn, { backgroundColor: themeColors.tint }]}
        >
          <Text style={styles.trackBtnText}>Track My Order</Text>
          <Ionicons name="navigate-outline" size={18} color="#FFF" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.replace('/(tabs)')}
          style={[styles.homeBtn, { borderColor: themeColors.border, backgroundColor: themeColors.card }]}
        >
          <Text style={[styles.homeBtnText, { color: themeColors.text }]}>Continue Shopping</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    gap: 8,
  },
  progressStep: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  progressLine: {
    width: 60,
    height: 3,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    marginTop: -20,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: '900',
    marginTop: 25,
    textAlign: 'center',
  },
  successSubtitle: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
  },
  receiptCard: {
    width: '100%',
    borderRadius: 12,
    borderWidth: 1,
    padding: 18,
    marginTop: 30,
    gap: 12,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  receiptLabel: {
    fontSize: 13,
  },
  receiptValue: {
    fontSize: 13,
    fontWeight: '700',
  },
  trackBtn: {
    flexDirection: 'row',
    width: '100%',
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 40,
  },
  trackBtnText: {
    color: '#FFF',
    fontSize: 14.5,
    fontWeight: 'bold',
  },
  homeBtn: {
    width: '100%',
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  homeBtnText: {
    fontSize: 14.5,
    fontWeight: '700',
  },
});
