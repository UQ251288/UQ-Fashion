import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, TextInput, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { GlobalStore, CartItem } from '@/constants/mockData';

export default function CartScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];
  
  const [cartItems, setCartItems] = useState<CartItem[]>(GlobalStore.getCart());
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [appliedCode, setAppliedCode] = useState('');

  useEffect(() => {
    return GlobalStore.subscribeCart(() => {
      setCartItems(GlobalStore.getCart());
    });
  }, []);

  const handleQuantityChange = (item: CartItem, delta: number) => {
    GlobalStore.updateCartQuantity(
      item.product.id,
      item.selectedSize,
      item.selectedColor.name,
      item.quantity + delta
    );
  };

  const handleRemoveItem = (item: CartItem) => {
    GlobalStore.removeFromCart(
      item.product.id,
      item.selectedSize,
      item.selectedColor.name
    );
  };

  const applyPromo = () => {
    if (promoCode.toUpperCase() === 'UQFASHION200') {
      if (subtotal >= 1500000) {
        setAppliedDiscount(200000);
        setAppliedCode('UQFASHION200');
      } else {
        alert('Minimum spend for UQFASHION200 is Rp1.500.000');
      }
    } else if (promoCode.toUpperCase() === 'UQWELCOME100') {
      if (subtotal >= 500000) {
        setAppliedDiscount(100000);
        setAppliedCode('UQWELCOME100');
      } else {
        alert('Minimum spend for UQWELCOME100 is Rp500.000');
      }
    } else {
      alert('Invalid Promo Code. Try "UQFASHION200" or "UQWELCOME100"');
    }
  };

  const subtotal = GlobalStore.getCartTotal();
  const shipping = subtotal > 0 ? 25000 : 0;
  const total = subtotal + shipping - appliedDiscount;

  if (cartItems.length === 0) {
    return (
      <SafeAreaView style={[styles.emptyContainer, { backgroundColor: themeColors.background }]}>
        <Ionicons name="cart-outline" size={80} color={themeColors.icon} />
        <Text style={[styles.emptyTitle, { color: themeColors.text }]}>Your Cart is Empty</Text>
        <Text style={[styles.emptySubtitle, { color: themeColors.icon }]}>
          Looks like you haven't added anything to your cart yet.
        </Text>
        <TouchableOpacity
          onPress={() => router.push('/(tabs)/catalog')}
          style={[styles.shopButton, { backgroundColor: themeColors.tint }]}
        >
          <Text style={styles.shopButtonText}>Start Shopping</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>My Cart</Text>
        <TouchableOpacity onPress={() => GlobalStore.clearCart()} style={styles.clearButton}>
          <Text style={[styles.clearText, { color: themeColors.icon }]}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Cart Items List */}
        <View style={styles.itemsList}>
          {cartItems.map((item, index) => (
            <View 
              key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.name}-${index}`}
              style={[styles.itemCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
            >
              <Image source={{ uri: item.product.image }} style={styles.itemImage} />
              <View style={styles.itemInfo}>
                <View style={styles.itemHeader}>
                  <Text numberOfLines={1} style={[styles.itemName, { color: themeColors.text }]}>{item.product.name}</Text>
                  <TouchableOpacity onPress={() => handleRemoveItem(item)}>
                    <Ionicons name="trash-outline" size={18} color="#9E0A22" />
                  </TouchableOpacity>
                </View>
                
                <Text style={[styles.itemMeta, { color: themeColors.icon }]}>
                  Size: {item.selectedSize}  |  Color: {item.selectedColor.name}
                </Text>

                <View style={styles.priceQtyRow}>
                  <Text style={[styles.itemPrice, { color: themeColors.tint }]}>
                    Rp {(item.product.price / 1000).toFixed(0)}k
                  </Text>
                  
                  <View style={[styles.qtyControl, { borderColor: themeColors.border }]}>
                    <TouchableOpacity 
                      onPress={() => handleQuantityChange(item, -1)} 
                      style={styles.qtyBtn}
                    >
                      <Ionicons name="remove" size={16} color={themeColors.text} />
                    </TouchableOpacity>
                    <Text style={[styles.qtyText, { color: themeColors.text }]}>{item.quantity}</Text>
                    <TouchableOpacity 
                      onPress={() => handleQuantityChange(item, 1)} 
                      style={styles.qtyBtn}
                    >
                      <Ionicons name="add" size={16} color={themeColors.text} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Promo Voucher Section */}
        <View style={[styles.promoSection, { borderColor: themeColors.border }]}>
          <Text style={[styles.sectionLabel, { color: themeColors.text }]}>Apply Promo Code</Text>
          <View style={styles.promoInputRow}>
            <TextInput
              style={[styles.promoInput, { borderColor: themeColors.border, color: themeColors.text, backgroundColor: themeColors.card }]}
              placeholder="e.g. UQFASHION200"
              placeholderTextColor={themeColors.icon}
              value={promoCode}
              onChangeText={setPromoCode}
              autoCapitalize="characters"
            />
            <TouchableOpacity 
              onPress={applyPromo}
              style={[styles.promoBtn, { backgroundColor: themeColors.tint }]}
            >
              <Text style={styles.promoBtnText}>Apply</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={() => router.push('/screens/vouchers')} style={styles.viewCoupons}>
            <Text style={[styles.viewCouponsText, { color: themeColors.tint }]}>View Available Vouchers</Text>
          </TouchableOpacity>
          {appliedCode !== '' && (
            <View style={styles.appliedCodeRow}>
              <Ionicons name="checkmark-circle" size={16} color="green" />
              <Text style={styles.appliedCodeText}>Voucher "{appliedCode}" Applied successfully!</Text>
            </View>
          )}
        </View>

        {/* Order Summary */}
        <View style={[styles.summaryContainer, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <Text style={[styles.summaryTitle, { color: themeColors.text }]}>Order Summary</Text>
          
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: themeColors.icon }]}>Subtotal</Text>
            <Text style={[styles.summaryValue, { color: themeColors.text }]}>Rp {subtotal.toLocaleString('id-ID')}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: themeColors.icon }]}>Estimated Shipping</Text>
            <Text style={[styles.summaryValue, { color: themeColors.text }]}>Rp {shipping.toLocaleString('id-ID')}</Text>
          </View>
          {appliedDiscount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: 'green' }]}>Promo Discount</Text>
              <Text style={[styles.summaryValue, { color: 'green' }]}>- Rp {appliedDiscount.toLocaleString('id-ID')}</Text>
            </View>
          )}
          
          <View style={[styles.divider, { backgroundColor: themeColors.border }]} />
          
          <View style={styles.totalRow}>
            <Text style={[styles.totalLabel, { color: themeColors.text }]}>Total</Text>
            <Text style={[styles.totalValue, { color: themeColors.tint }]}>Rp {total.toLocaleString('id-ID')}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Checkout Button */}
      <View style={[styles.footer, { backgroundColor: themeColors.card, borderTopColor: themeColors.border }]}>
        <TouchableOpacity
          onPress={() => router.push({ pathname: '/screens/checkout-address', params: { discount: appliedDiscount.toString() } })}
          style={[styles.checkoutBtn, { backgroundColor: themeColors.tint }]}
        >
          <Text style={styles.checkoutBtnText}>Proceed to Checkout</Text>
          <Ionicons name="arrow-forward" size={18} color="#FFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginTop: 20,
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  shopButton: {
    marginTop: 25,
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 25,
  },
  shopButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  clearButton: {
    paddingVertical: 4,
  },
  clearText: {
    fontSize: 13,
    fontWeight: '600',
  },
  scrollContent: {
    paddingTop: 15,
    paddingBottom: 100,
  },
  itemsList: {
    paddingHorizontal: 20,
    gap: 12,
  },
  itemCard: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    padding: 10,
    alignItems: 'center',
  },
  itemImage: {
    width: 75,
    height: 90,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
    height: 90,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  itemName: {
    fontSize: 14,
    fontWeight: '700',
    flex: 0.9,
  },
  itemMeta: {
    fontSize: 11.5,
    marginVertical: 4,
  },
  priceQtyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '800',
  },
  qtyControl: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 15,
    borderWidth: 1,
  },
  qtyBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  qtyText: {
    fontSize: 13,
    fontWeight: 'bold',
    minWidth: 16,
    textAlign: 'center',
  },
  promoSection: {
    marginHorizontal: 20,
    marginTop: 25,
    paddingBottom: 20,
    borderBottomWidth: 1,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 10,
  },
  promoInputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  promoInput: {
    flex: 1,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 13,
  },
  promoBtn: {
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  promoBtnText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  viewCoupons: {
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  viewCouponsText: {
    fontSize: 12,
    fontWeight: '600',
  },
  appliedCodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 6,
  },
  appliedCodeText: {
    color: 'green',
    fontSize: 12,
    fontWeight: '500',
  },
  summaryContainer: {
    marginHorizontal: 20,
    marginTop: 25,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
  },
  summaryTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  summaryLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '800',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '900',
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
  checkoutBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    height: 48,
    borderRadius: 24,
  },
  checkoutBtnText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
