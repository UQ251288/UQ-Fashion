import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { GlobalStore } from '@/constants/mockData';

export default function CheckoutPaymentScreen() {
  const { discount, name, phone, address, shipType } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];
  
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'ewallet' | 'va' | 'cod'>('va');

  const subtotal = GlobalStore.getCartTotal();
  const shipping = shipType === 'express' ? 50000 : 25000;
  const discountVal = parseFloat(discount as string) || 0;
  const total = subtotal + shipping - discountVal;

  const handlePlaceOrder = () => {
    // Clear cart and push to success screen
    GlobalStore.clearCart();
    router.replace('/screens/checkout-success');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>Payment Method</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Progress bar */}
        <View style={styles.progressRow}>
          <View style={[styles.progressStep, { backgroundColor: themeColors.tint }]} />
          <View style={[styles.progressLine, { backgroundColor: themeColors.tint }]} />
          <View style={[styles.progressStep, { backgroundColor: themeColors.tint }]} />
          <View style={[styles.progressLine, { backgroundColor: themeColors.border }]} />
          <View style={[styles.progressStep, { backgroundColor: themeColors.border }]} />
        </View>

        <View style={styles.content}>
          {/* Order Summary Billing */}
          <Text style={[styles.sectionTitle, { color: themeColors.text }]}>Billing Summary</Text>
          <View style={[styles.invoiceCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: themeColors.icon }]}>Subtotal</Text>
              <Text style={[styles.summaryValue, { color: themeColors.text }]}>Rp {subtotal.toLocaleString('id-ID')}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: themeColors.icon }]}>Shipping Fee</Text>
              <Text style={[styles.summaryValue, { color: themeColors.text }]}>Rp {shipping.toLocaleString('id-ID')}</Text>
            </View>
            {discountVal > 0 && (
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: 'green' }]}>Promo Discount</Text>
                <Text style={[styles.summaryValue, { color: 'green' }]}>- Rp {discountVal.toLocaleString('id-ID')}</Text>
              </View>
            )}
            <View style={[styles.divider, { backgroundColor: themeColors.border }]} />
            <View style={styles.totalRow}>
              <Text style={[styles.totalLabel, { color: themeColors.text }]}>Grand Total</Text>
              <Text style={[styles.totalValue, { color: themeColors.tint }]}>Rp {total.toLocaleString('id-ID')}</Text>
            </View>
          </View>

          {/* Delivery Details */}
          <Text style={[styles.sectionTitle, { color: themeColors.text, marginTop: 25 }]}>Shipping to</Text>
          <View style={[styles.shippingInfoCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <Text style={[styles.recipientName, { color: themeColors.text }]}>{name}</Text>
            <Text style={[styles.recipientPhone, { color: themeColors.icon }]}>{phone}</Text>
            <Text style={[styles.recipientAddress, { color: themeColors.text }]}>{address}</Text>
          </View>

          {/* Payment Methods Options */}
          <Text style={[styles.sectionTitle, { color: themeColors.text, marginTop: 25 }]}>Choose Payment Method</Text>

          <TouchableOpacity
            onPress={() => setPaymentMethod('va')}
            style={[styles.paymentCard, { borderColor: paymentMethod === 'va' ? themeColors.tint : themeColors.border, backgroundColor: themeColors.card }]}
          >
            <Ionicons name="business-outline" size={20} color={paymentMethod === 'va' ? themeColors.tint : themeColors.icon} />
            <View style={styles.paymentTextCol}>
              <Text style={[styles.paymentTitle, { color: themeColors.text }]}>Virtual Account (VA)</Text>
              <Text style={[styles.paymentDesc, { color: themeColors.icon }]}>Transfer via BCA, Mandiri, BNI, BRI</Text>
            </View>
            <Ionicons name={paymentMethod === 'va' ? 'checkbox' : 'square-outline'} size={18} color={paymentMethod === 'va' ? themeColors.tint : themeColors.icon} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setPaymentMethod('ewallet')}
            style={[styles.paymentCard, { borderColor: paymentMethod === 'ewallet' ? themeColors.tint : themeColors.border, backgroundColor: themeColors.card, marginTop: 10 }]}
          >
            <Ionicons name="phone-portrait-outline" size={20} color={paymentMethod === 'ewallet' ? themeColors.tint : themeColors.icon} />
            <View style={styles.paymentTextCol}>
              <Text style={[styles.paymentTitle, { color: themeColors.text }]}>E-Wallet / Qris</Text>
              <Text style={[styles.paymentDesc, { color: themeColors.icon }]}>GoPay, OVO, ShopeePay, Dana</Text>
            </View>
            <Ionicons name={paymentMethod === 'ewallet' ? 'checkbox' : 'square-outline'} size={18} color={paymentMethod === 'ewallet' ? themeColors.tint : themeColors.icon} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setPaymentMethod('card')}
            style={[styles.paymentCard, { borderColor: paymentMethod === 'card' ? themeColors.tint : themeColors.border, backgroundColor: themeColors.card, marginTop: 10 }]}
          >
            <Ionicons name="card-outline" size={20} color={paymentMethod === 'card' ? themeColors.tint : themeColors.icon} />
            <View style={styles.paymentTextCol}>
              <Text style={[styles.paymentTitle, { color: themeColors.text }]}>Credit / Debit Card</Text>
              <Text style={[styles.paymentDesc, { color: themeColors.icon }]}>Visa, Mastercard, JCB, Amex</Text>
            </View>
            <Ionicons name={paymentMethod === 'card' ? 'checkbox' : 'square-outline'} size={18} color={paymentMethod === 'card' ? themeColors.tint : themeColors.icon} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setPaymentMethod('cod')}
            style={[styles.paymentCard, { borderColor: paymentMethod === 'cod' ? themeColors.tint : themeColors.border, backgroundColor: themeColors.card, marginTop: 10 }]}
          >
            <Ionicons name="cash-outline" size={20} color={paymentMethod === 'cod' ? themeColors.tint : themeColors.icon} />
            <View style={styles.paymentTextCol}>
              <Text style={[styles.paymentTitle, { color: themeColors.text }]}>Cash On Delivery (COD)</Text>
              <Text style={[styles.paymentDesc, { color: themeColors.icon }]}>Pay in cash when order is delivered</Text>
            </View>
            <Ionicons name={paymentMethod === 'cod' ? 'checkbox' : 'square-outline'} size={18} color={paymentMethod === 'cod' ? themeColors.tint : themeColors.icon} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer Place Order */}
      <View style={[styles.footer, { backgroundColor: themeColors.card, borderTopColor: themeColors.border }]}>
        <TouchableOpacity
          onPress={handlePlaceOrder}
          style={[styles.placeOrderBtn, { backgroundColor: themeColors.tint }]}
        >
          <Text style={styles.placeOrderBtnText}>Place Order (Rp {total.toLocaleString('id-ID')})</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderBottomWidth: 1,
  },
  backBtn: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  scrollContent: {
    paddingBottom: 95,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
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
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    marginBottom: 12,
  },
  invoiceCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 15,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  summaryLabel: {
    fontSize: 13,
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    marginVertical: 10,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '800',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '900',
  },
  shippingInfoCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 15,
  },
  recipientName: {
    fontSize: 14,
    fontWeight: '700',
  },
  recipientPhone: {
    fontSize: 12.5,
    marginVertical: 4,
  },
  recipientAddress: {
    fontSize: 13,
    lineHeight: 18,
  },
  paymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1.5,
    padding: 14,
    gap: 12,
  },
  paymentTextCol: {
    flex: 1,
  },
  paymentTitle: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  paymentDesc: {
    fontSize: 11.5,
    marginTop: 2,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
  },
  placeOrderBtn: {
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeOrderBtnText: {
    color: '#FFF',
    fontSize: 14.5,
    fontWeight: 'bold',
  },
});
