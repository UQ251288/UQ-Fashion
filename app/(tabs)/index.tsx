import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Image, Dimensions, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { PRODUCTS, Product, GlobalStore } from '@/constants/mockData';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];
  
  // Timer for Flash Sale
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 48, seconds: 51 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          clearInterval(timer);
          return prev;
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => {
    return num < 10 ? `0${num}` : num;
  };

  const flashSaleProducts = PRODUCTS.filter(p => p.isSale);
  const newArrivals = PRODUCTS.filter(p => p.isNew);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <View>
          <Text style={[styles.brandName, { color: themeColors.tint }]}>UQ-FASHION</Text>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity onPress={() => router.push('/screens/wishlist')}>
            <Ionicons name="heart-outline" size={24} color={themeColors.text} style={styles.iconButton} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/screens/support')}>
            <Ionicons name="chatbubble-ellipses-outline" size={24} color={themeColors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Search Bar */}
        <TouchableOpacity 
          activeOpacity={0.9} 
          onPress={() => router.push('/screens/search')}
          style={[styles.searchBar, { backgroundColor: colorScheme === 'dark' ? '#1E1E1E' : '#F2EDE4' }]}
        >
          <Ionicons name="search-outline" size={20} color={themeColors.icon} />
          <Text style={[styles.searchText, { color: themeColors.icon }]}>Search for clothes, bags, accessories...</Text>
          <Ionicons name="options-outline" size={20} color={themeColors.tint} />
        </TouchableOpacity>

        {/* Hero Promo Banner */}
        <TouchableOpacity 
          activeOpacity={0.9}
          onPress={() => router.push('/screens/flash-sale')}
          style={styles.heroBanner}
        >
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80' }} 
            style={styles.heroImage} 
          />
          <View style={styles.heroOverlay}>
            <Text style={styles.heroSubtitle}>SUMMER ESSENTIALS</Text>
            <Text style={styles.heroTitle}>UP TO 50% OFF</Text>
            <View style={styles.heroButton}>
              <Text style={styles.heroButtonText}>Shop Now</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: themeColors.text }]}>Categories</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesScroll}>
          <TouchableOpacity onPress={() => router.push('/screens/category-women')} style={styles.categoryCard}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&auto=format&fit=crop&q=80' }} style={styles.categoryImage} />
            <Text style={[styles.categoryLabel, { color: themeColors.text }]}>Women</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/screens/category-men')} style={styles.categoryCard}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=200&auto=format&fit=crop&q=80' }} style={styles.categoryImage} />
            <Text style={[styles.categoryLabel, { color: themeColors.text }]}>Men</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/screens/category-kids')} style={styles.categoryCard}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=200&auto=format&fit=crop&q=80' }} style={styles.categoryImage} />
            <Text style={[styles.categoryLabel, { color: themeColors.text }]}>Kids</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/(tabs)/catalog')} style={styles.categoryCard}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=200&auto=format&fit=crop&q=80' }} style={styles.categoryImage} />
            <Text style={[styles.categoryLabel, { color: themeColors.text }]}>Accessories</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Flash Sale Section */}
        <View style={[styles.flashSaleContainer, { backgroundColor: colorScheme === 'dark' ? '#1E1E1E' : '#F9F5EE', borderColor: themeColors.border }]}>
          <View style={styles.flashHeader}>
            <View style={styles.flashTitleRow}>
              <Ionicons name="flash" size={20} color="#D4AF37" />
              <Text style={[styles.flashTitle, { color: themeColors.text }]}>Flash Sale</Text>
            </View>
            <View style={styles.timerRow}>
              <View style={[styles.timeBox, { backgroundColor: themeColors.text }]}>
                <Text style={[styles.timeText, { color: themeColors.background }]}>{formatNumber(timeLeft.hours)}</Text>
              </View>
              <Text style={[styles.timerColon, { color: themeColors.text }]}>:</Text>
              <View style={[styles.timeBox, { backgroundColor: themeColors.text }]}>
                <Text style={[styles.timeText, { color: themeColors.background }]}>{formatNumber(timeLeft.minutes)}</Text>
              </View>
              <Text style={[styles.timerColon, { color: themeColors.text }]}>:</Text>
              <View style={[styles.timeBox, { backgroundColor: themeColors.text }]}>
                <Text style={[styles.timeText, { color: themeColors.background }]}>{formatNumber(timeLeft.seconds)}</Text>
              </View>
            </View>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalProducts}>
            {flashSaleProducts.map(product => (
              <TouchableOpacity 
                key={product.id} 
                onPress={() => router.push({ pathname: '/screens/detail', params: { id: product.id } })}
                style={[styles.productCard, { backgroundColor: themeColors.card }]}
              >
                <Image source={{ uri: product.image }} style={styles.productImage} />
                <View style={styles.saleBadge}>
                  <Text style={styles.saleBadgeText}>SALE</Text>
                </View>
                <Text numberOfLines={1} style={[styles.productName, { color: themeColors.text }]}>{product.name}</Text>
                <View style={styles.priceRow}>
                  <Text style={[styles.price, { color: themeColors.tint }]}>Rp {(product.price / 1000).toFixed(0)}k</Text>
                  {product.originalPrice && (
                    <Text style={styles.originalPrice}>Rp {(product.originalPrice / 1000).toFixed(0)}k</Text>
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* New Arrivals */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: themeColors.text }]}>New Arrivals</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/catalog')}>
            <Text style={[styles.seeAllText, { color: themeColors.tint }]}>See All</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.arrivalsGrid}>
          {newArrivals.slice(0, 4).map(product => (
            <TouchableOpacity 
              key={product.id} 
              onPress={() => router.push({ pathname: '/screens/detail', params: { id: product.id } })}
              style={[styles.gridCard, { backgroundColor: themeColors.card }]}
            >
              <Image source={{ uri: product.image }} style={styles.gridImage} />
              <View style={styles.newBadge}>
                <Text style={styles.newBadgeText}>NEW</Text>
              </View>
              <View style={styles.gridCardInfo}>
                <Text numberOfLines={1} style={[styles.productName, { color: themeColors.text }]}>{product.name}</Text>
                <Text style={[styles.price, { color: themeColors.tint }]}>Rp {(product.price / 1000).toFixed(0)}k</Text>
                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={12} color="#D4AF37" />
                  <Text style={[styles.ratingText, { color: themeColors.icon }]}>{product.rating} ({product.reviewsCount})</Text>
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
  brandName: {
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 2,
  },
  studentInfo: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 2,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    marginRight: 15,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 15,
    paddingHorizontal: 15,
    height: 48,
    borderRadius: 24,
  },
  searchText: {
    flex: 1,
    fontSize: 13,
    marginLeft: 10,
  },
  heroBanner: {
    marginHorizontal: 20,
    marginTop: 20,
    height: 180,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  heroSubtitle: {
    color: '#EAE6DF',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  heroTitle: {
    color: '#FFF',
    fontSize: 26,
    fontWeight: '900',
    marginTop: 5,
    letterSpacing: 1,
  },
  heroButton: {
    backgroundColor: '#FFF',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginTop: 15,
  },
  heroButtonText: {
    color: '#1A1A1A',
    fontWeight: 'bold',
    fontSize: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '600',
  },
  categoriesScroll: {
    paddingLeft: 20,
    paddingRight: 10,
  },
  categoryCard: {
    alignItems: 'center',
    marginRight: 15,
  },
  categoryImage: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    borderWidth: 1.5,
    borderColor: '#EAE6DF',
  },
  categoryLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 8,
  },
  flashSaleContainer: {
    marginTop: 25,
    marginHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 16,
    borderWidth: 1,
  },
  flashHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 12,
  },
  flashTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  flashTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  timerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeBox: {
    borderRadius: 4,
    width: 22,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  timerColon: {
    fontWeight: 'bold',
    marginHorizontal: 4,
    fontSize: 12,
  },
  horizontalProducts: {
    paddingHorizontal: 15,
    gap: 12,
  },
  productCard: {
    width: 130,
    borderRadius: 12,
    padding: 8,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  productImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  saleBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: '#9E0A22',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  saleBadgeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: 'bold',
  },
  newBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#8C7150',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  newBadgeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: 'bold',
  },
  productName: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 8,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 6,
  },
  price: {
    fontSize: 12,
    fontWeight: '700',
  },
  originalPrice: {
    fontSize: 10,
    color: '#888',
    textDecorationLine: 'line-through',
  },
  arrivalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 14,
    gap: 12,
  },
  gridCard: {
    width: (width - 40 - 12) / 2,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
    position: 'relative',
  },
  gridImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  gridCardInfo: {
    padding: 10,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  ratingText: {
    fontSize: 10.5,
  },
});
