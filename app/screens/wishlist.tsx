import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { GlobalStore, Product } from '@/constants/mockData';

const { width } = Dimensions.get('window');

export default function WishlistScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];
  
  const [wishlist, setWishlist] = useState<Product[]>(GlobalStore.getWishlist());

  useEffect(() => {
    return GlobalStore.subscribeWishlist(() => {
      setWishlist(GlobalStore.getWishlist());
    });
  }, []);

  const handleRemoveWishlist = (product: Product) => {
    GlobalStore.toggleWishlist(product);
  };

  if (wishlist.length === 0) {
    return (
      <SafeAreaView style={[styles.emptyContainer, { backgroundColor: themeColors.background }]}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color={themeColors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: themeColors.text }]}>My Wishlist</Text>
          <View style={{ width: 24 }} />
        </View>
        
        <View style={styles.emptyContent}>
          <Ionicons name="heart-dislike-outline" size={80} color={themeColors.icon} />
          <Text style={[styles.emptyTitleText, { color: themeColors.text }]}>Wishlist is empty</Text>
          <Text style={[styles.emptySubtitleText, { color: themeColors.icon }]}>
            Tap the heart icon on any products to save them for later.
          </Text>
          <TouchableOpacity
            onPress={() => router.replace('/(tabs)/catalog')}
            style={[styles.shopBtn, { backgroundColor: themeColors.tint }]}
          >
            <Text style={styles.shopBtnText}>Browse Collection</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>My Wishlist</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.grid}>
          {wishlist.map(product => (
            <TouchableOpacity
              key={product.id}
              onPress={() => router.push({ pathname: '/screens/detail', params: { id: product.id } })}
              style={[styles.card, { backgroundColor: themeColors.card }]}
            >
              <View style={styles.imageContainer}>
                <Image source={{ uri: product.image }} style={styles.image} />
                <TouchableOpacity 
                  onPress={() => handleRemoveWishlist(product)} 
                  style={[styles.heartBtn, { backgroundColor: themeColors.card }]}
                >
                  <Ionicons name="heart" size={16} color="#9E0A22" />
                </TouchableOpacity>
              </View>
              <View style={styles.cardInfo}>
                <Text numberOfLines={1} style={[styles.productName, { color: themeColors.text }]}>
                  {product.name}
                </Text>
                <Text style={[styles.price, { color: themeColors.tint }]}>
                  Rp {(product.price / 1000).toFixed(0)}k
                </Text>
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
  emptyContainer: {
    flex: 1,
  },
  emptyContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    marginTop: -40,
  },
  emptyTitleText: {
    fontSize: 18,
    fontWeight: '800',
    marginTop: 20,
  },
  emptySubtitleText: {
    fontSize: 13.5,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  shopBtn: {
    marginTop: 25,
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 25,
  },
  shopBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 13.5,
  },
  scrollContent: {
    paddingVertical: 20,
    paddingHorizontal: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  card: {
    width: (width - 28 - 12) / 2,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 190,
    resizeMode: 'cover',
  },
  heartBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  cardInfo: {
    padding: 10,
  },
  productName: {
    fontSize: 13,
    fontWeight: '600',
  },
  price: {
    fontSize: 13,
    fontWeight: '700',
    marginTop: 4,
  },
});
