import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { PRODUCTS } from '@/constants/mockData';

const { width } = Dimensions.get('window');

export default function CategoryWomenScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];

  const womenProducts = PRODUCTS.filter(p => p.category === 'women');

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>Women's Collection</Text>
        <TouchableOpacity onPress={() => router.push('/screens/search')}>
          <Ionicons name="search-outline" size={20} color={themeColors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Banner */}
        <View style={styles.banner}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80' }} style={styles.bannerImage} />
          <View style={styles.bannerOverlay}>
            <Text style={styles.bannerTitle}>CHIC & GRACEFUL</Text>
            <Text style={styles.bannerSubtitle}>Ethereal designs crafted from natural linen and silk</Text>
          </View>
        </View>

        {/* Products Grid */}
        <View style={styles.grid}>
          {womenProducts.map(product => (
            <TouchableOpacity
              key={product.id}
              onPress={() => router.push({ pathname: '/screens/detail', params: { id: product.id } })}
              style={[styles.card, { backgroundColor: themeColors.card }]}
            >
              <Image source={{ uri: product.image }} style={styles.image} />
              <View style={styles.cardInfo}>
                <Text numberOfLines={1} style={[styles.productName, { color: themeColors.text }]}>{product.name}</Text>
                <Text style={[styles.price, { color: themeColors.tint }]}>Rp {product.price.toLocaleString('id-ID')}</Text>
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
  scrollContent: {
    paddingBottom: 30,
  },
  banner: {
    height: 140,
    position: 'relative',
    overflow: 'hidden',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  bannerTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1,
  },
  bannerSubtitle: {
    color: '#EAE6DF',
    fontSize: 11,
    marginTop: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 14,
    paddingTop: 20,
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
  image: {
    width: '100%',
    height: 195,
    resizeMode: 'cover',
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
