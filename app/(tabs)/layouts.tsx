import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const { width } = Dimensions.get('window');

interface LayoutItem {
  number: number;
  title: string;
  description: string;
  route: string;
  icon: string;
  category: 'core' | 'checkout' | 'utility' | 'editorial' | 'catalog';
}

export default function LayoutsDirectoryScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];

  const layouts: LayoutItem[] = [
    { number: 1, title: 'Home Dashboard', description: 'UQ-Fashion landing screen with campaigns, categories, and new arrivals.', route: '/(tabs)', icon: 'home-outline', category: 'core' },
    { number: 2, title: 'Product Catalog', description: 'Search-capable catalog featuring category filtering and sorting options.', route: '/(tabs)/catalog', icon: 'shirt-outline', category: 'core' },
    { number: 3, title: 'Shopping Cart', description: 'Item editing, quantity modifiers, promo voucher integration, and price summary.', route: '/(tabs)/cart', icon: 'cart-outline', category: 'core' },
    { number: 4, title: 'User Profile', description: 'Personal information, assignment identifiers, statistics, and menu items.', route: '/(tabs)/profile', icon: 'person-outline', category: 'core' },
    { number: 5, title: 'Layouts Directory', description: 'Master menu (this screen) listing and cataloging all 25 UI layouts.', route: '/(tabs)/layouts', icon: 'grid-outline', category: 'core' },
    
    { number: 6, title: 'Onboarding Slider', description: 'Beautiful welcoming slide carousel introducing UQ-Fashion.', route: '/screens/onboarding', icon: 'images-outline', category: 'utility' },
    { number: 7, title: 'Auth (Login/Signup)', description: 'Glassmorphism login form, signup input, and password resetting.', route: '/screens/auth', icon: 'lock-closed-outline', category: 'utility' },
    { number: 8, title: 'Product Detail', description: 'Full-featured details showing multi-image slider, color/size chips, and reviews.', route: '/screens/detail', icon: 'information-circle-outline', category: 'catalog' },
    { number: 9, title: 'Shipping Address Form', description: 'Details form for entering recipient name, address, and instructions.', route: '/screens/checkout-address', icon: 'location-outline', category: 'checkout' },
    { number: 10, title: 'Payment Selector', description: 'Billing overview and choice of payment options (Bank, E-Wallet, Card, COD).', route: '/screens/checkout-payment', icon: 'card-outline', category: 'checkout' },
    { number: 11, title: 'Order Success Splash', description: 'Success confirmation card, order number, and delivery estimation.', route: '/screens/checkout-success', icon: 'checkmark-done-circle-outline', category: 'checkout' },
    { number: 12, title: 'Order History List', description: 'Active, completed, and cancelled orders categorizations.', route: '/screens/orders', icon: 'receipt-outline', category: 'checkout' },
    { number: 13, title: 'Shipment Live Tracker', description: 'Visual status timeline tracking order packing, shipping, and delivery.', route: '/screens/tracking', icon: 'navigate-outline', category: 'checkout' },
    { number: 14, title: 'Favorites / Wishlist', description: 'Curated gallery of user-liked fashion items with quick actions.', route: '/screens/wishlist', icon: 'heart-outline', category: 'catalog' },
    { number: 15, title: 'Promos & Vouchers', description: 'Copyable voucher coupons with terms and expiry listings.', route: '/screens/vouchers', icon: 'gift-outline', category: 'utility' },
    { number: 16, title: 'Advanced Search Bar', description: 'Dynamic search input with recent searches, keywords, and toggles.', route: '/screens/search', icon: 'search-outline', category: 'catalog' },
    { number: 17, title: 'Customer Support Chat', description: 'Interactive messaging layout with preset help topics.', route: '/screens/support', icon: 'chatbubbles-outline', category: 'utility' },
    { number: 18, title: 'App Settings Panel', description: 'Account safety, notification toggles, and UI color scheme controls.', route: '/screens/settings', icon: 'options-outline', category: 'utility' },
    { number: 19, title: 'Reviews & Ratings Grid', description: 'Detailed feedback lists, stars breakdown, and comment reviews.', route: '/screens/reviews', icon: 'star-outline', category: 'catalog' },
    
    { number: 20, title: "Category: Men's", description: "Focused boutique collection catering to Men's fashion trends.", route: '/screens/category-men', icon: 'man-outline', category: 'catalog' },
    { number: 21, title: "Category: Women's", description: "Focused boutique collection catering to Women's clothing.", route: '/screens/category-women', icon: 'woman-outline', category: 'catalog' },
    { number: 22, title: "Category: Kids'", description: "Playful boutique collections showing kids rompers, hoodies, and jackets.", route: '/screens/category-kids', icon: 'happy-outline', category: 'catalog' },
    { number: 23, title: 'Outlet Store Locator', description: 'List of physical retail stores with operating hours and coordinates.', route: '/screens/stores', icon: 'business-outline', category: 'editorial' },
    { number: 24, title: 'Brand Story', description: 'Company history, mission statements, and sustainability achievements.', route: '/screens/brand', icon: 'bookmark-outline', category: 'editorial' },
    { number: 25, title: 'Sizing & Fitment Guide', description: 'Measurements and size guide matrices for tops, bottoms, and shoes.', route: '/screens/size-guide', icon: 'text-outline', category: 'editorial' },
  ];

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'core': return '#8C7150';
      case 'checkout': return '#2E8B57';
      case 'catalog': return '#4682B4';
      case 'utility': return '#D35400';
      case 'editorial': return '#8E44AD';
      default: return '#7F8C8D';
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <View>
          <Text style={[styles.headerTitle, { color: themeColors.text }]}>UQ-Fashion Index</Text>
          <Text style={[styles.headerSubtitle, { color: themeColors.icon }]}>NIM: 23050945  |  Ahmad Dasuki</Text>
        </View>
        <View style={styles.badgeCount}>
          <Text style={styles.badgeText}>25 Layouts</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.introBox}>
          <Text style={[styles.introText, { color: themeColors.text }]}>
            Below are the **25 interactive layout designs** implemented for this mobile programming assignment. Tap any card below to launch and preview that specific layout.
          </Text>
        </View>

        <View style={styles.list}>
          {layouts.map((item) => (
            <TouchableOpacity
              key={item.number}
              activeOpacity={0.8}
              onPress={() => router.push(item.route as any)}
              style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
            >
              <View style={[styles.numberBadge, { backgroundColor: getCategoryColor(item.category) }]}>
                <Text style={styles.numberText}>{item.number}</Text>
              </View>
              
              <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                  <Text style={[styles.cardTitle, { color: themeColors.text }]}>{item.title}</Text>
                  <Ionicons name={item.icon as any} size={18} color={getCategoryColor(item.category)} />
                </View>
                <Text style={[styles.cardDesc, { color: themeColors.icon }]}>{item.description}</Text>
                
                <View style={styles.cardFooter}>
                  <Text style={[styles.categoryTagText, { color: getCategoryColor(item.category) }]}>
                    {item.category.toUpperCase()} LAYOUT
                  </Text>
                  <View style={styles.launchBtn}>
                    <Text style={[styles.launchText, { color: themeColors.tint }]}>Open Screen</Text>
                    <Ionicons name="arrow-forward" size={14} color={themeColors.tint} />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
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
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  headerSubtitle: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  badgeCount: {
    backgroundColor: '#8C7150',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  scrollContent: {
    paddingBottom: 45,
  },
  introBox: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  introText: {
    fontSize: 12.5,
    lineHeight: 18,
  },
  list: {
    paddingHorizontal: 20,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 2,
  },
  numberBadge: {
    width: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  numberText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '900',
  },
  cardContent: {
    flex: 1,
    padding: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 14.5,
    fontWeight: '700',
  },
  cardDesc: {
    fontSize: 12,
    marginTop: 4,
    lineHeight: 16,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 0.5,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  categoryTagText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  launchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  launchText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
});
