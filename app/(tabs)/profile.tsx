import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { GlobalStore } from '@/constants/mockData';

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];
  
  const [wishlistCount, setWishlistCount] = useState(GlobalStore.getWishlist().length);
  const [cartCount, setCartCount] = useState(GlobalStore.getCart().length);

  useEffect(() => {
    const unsubWish = GlobalStore.subscribeWishlist(() => {
      setWishlistCount(GlobalStore.getWishlist().length);
    });
    const unsubCart = GlobalStore.subscribeCart(() => {
      setCartCount(GlobalStore.getCart().length);
    });
    return () => {
      unsubWish();
      unsubCart();
    };
  }, []);

  const menuItems = [
    { label: 'My Orders', icon: 'receipt-outline', route: '/screens/orders' },
    { label: 'My Wishlist', icon: 'heart-outline', route: '/screens/wishlist', badge: wishlistCount },
    { label: 'Promo Vouchers', icon: 'gift-outline', route: '/screens/vouchers', badge: 3 },
    { label: 'Shipping Addresses', icon: 'location-outline', route: '/screens/checkout-address' },
    { label: 'Size Guide', icon: 'resize-outline', route: '/screens/size-guide' },
    { label: 'Store Locator', icon: 'map-outline', route: '/screens/stores' },
    { label: 'Brand Story', icon: 'book-outline', route: '/screens/brand' },
    { label: 'Help Center & Chat', icon: 'chatbubbles-outline', route: '/screens/support' },
    { label: 'Settings', icon: 'settings-outline', route: '/screens/settings' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>My Profile</Text>
        <TouchableOpacity onPress={() => router.push('/screens/settings')}>
          <Ionicons name="settings-outline" size={22} color={themeColors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* User Card */}
        <View style={[styles.profileCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80' }}
            style={styles.avatar}
          />
          <View style={styles.userInfo}>
            <Text style={[styles.userName, { color: themeColors.text }]}>Ahmad Dasuki</Text>
            <Text style={[styles.userEmail, { color: themeColors.icon }]}>dasuki.ahmad@student.ac.id</Text>
            <View style={[styles.studentBadge, { backgroundColor: themeColors.tint }]}>
              <Text style={styles.studentBadgeText}>NIM: 23050945</Text>
            </View>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={[styles.statBox, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <Text style={[styles.statNumber, { color: themeColors.tint }]}>{cartCount}</Text>
            <Text style={[styles.statLabel, { color: themeColors.icon }]}>In Cart</Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <Text style={[styles.statNumber, { color: themeColors.tint }]}>{wishlistCount}</Text>
            <Text style={[styles.statLabel, { color: themeColors.icon }]}>Wishlist</Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <Text style={[styles.statNumber, { color: themeColors.tint }]}>2</Text>
            <Text style={[styles.statLabel, { color: themeColors.icon }]}>Orders</Text>
          </View>
        </View>

        {/* Menu Items */}
        <View style={[styles.menuContainer, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => router.push(item.route as any)}
              style={[
                styles.menuItem,
                index < menuItems.length - 1 && { borderBottomColor: themeColors.border, borderBottomWidth: 1 }
              ]}
            >
              <View style={styles.menuItemLeft}>
                <Ionicons name={item.icon as any} size={20} color={themeColors.tint} style={styles.menuIcon} />
                <Text style={[styles.menuItemLabel, { color: themeColors.text }]}>{item.label}</Text>
              </View>
              <View style={styles.menuItemRight}>
                {item.badge !== undefined && item.badge > 0 && (
                  <View style={[styles.menuBadge, { backgroundColor: themeColors.tint }]}>
                    <Text style={styles.menuBadgeText}>{item.badge}</Text>
                  </View>
                )}
                <Ionicons name="chevron-forward" size={16} color={themeColors.icon} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          onPress={() => router.push('/screens/auth')}
          style={[styles.logoutBtn, { borderColor: '#9E0A22' }]}
        >
          <Ionicons name="log-out-outline" size={18} color="#9E0A22" />
          <Text style={styles.logoutBtnText}>Log Out</Text>
        </TouchableOpacity>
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
  scrollContent: {
    paddingTop: 20,
    paddingBottom: 40,
  },
  profileCard: {
    flexDirection: 'row',
    marginHorizontal: 20,
    padding: 15,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  userInfo: {
    marginLeft: 15,
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: '800',
  },
  userEmail: {
    fontSize: 12,
    marginTop: 2,
  },
  studentBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    marginTop: 8,
  },
  studentBadgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 15,
    gap: 12,
  },
  statBox: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
  },
  statNumber: {
    fontSize: 16,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 11,
    marginTop: 4,
    fontWeight: '600',
  },
  menuContainer: {
    marginHorizontal: 20,
    marginTop: 25,
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    marginRight: 12,
  },
  menuItemLabel: {
    fontSize: 13.5,
    fontWeight: '600',
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  menuBadge: {
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  menuBadgeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: 'bold',
  },
  logoutBtn: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginTop: 25,
    borderWidth: 1,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  logoutBtnText: {
    color: '#9E0A22',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
