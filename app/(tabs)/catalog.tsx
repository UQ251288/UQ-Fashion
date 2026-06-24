import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { PRODUCTS, Product } from '@/constants/mockData';

const { width } = Dimensions.get('window');

export default function CatalogScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];
  
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'men' | 'women' | 'kids' | 'accessories'>('all');
  const [sortBy, setSortBy] = useState<'default' | 'priceAsc' | 'priceDesc' | 'rating'>('default');
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  const categories: { label: string; value: typeof selectedCategory }[] = [
    { label: 'All Collection', value: 'all' },
    { label: 'Men', value: 'men' },
    { label: 'Women', value: 'women' },
    { label: 'Kids', value: 'kids' },
    { label: 'Accessories', value: 'accessories' },
  ];

  // Filtering products
  let filteredProducts = PRODUCTS;
  if (selectedCategory !== 'all') {
    filteredProducts = PRODUCTS.filter(p => p.category === selectedCategory);
  }

  // Sorting products
  if (sortBy === 'priceAsc') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'priceDesc') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  }

  const handleSortSelect = (option: typeof sortBy) => {
    setSortBy(option);
    setShowSortDropdown(false);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>Catalog</Text>
        <TouchableOpacity onPress={() => router.push('/screens/search')}>
          <Ionicons name="search-outline" size={24} color={themeColors.text} />
        </TouchableOpacity>
      </View>

      {/* Categories Scroller */}
      <View style={styles.categoryContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.value;
            return (
              <TouchableOpacity
                key={cat.value}
                onPress={() => setSelectedCategory(cat.value)}
                style={[
                  styles.categoryTag,
                  isSelected 
                    ? { backgroundColor: themeColors.tint } 
                    : { backgroundColor: colorScheme === 'dark' ? '#1E1E1E' : '#F2EDE4' }
                ]}
              >
                <Text 
                  style={[
                    styles.categoryTagText, 
                    { color: isSelected ? '#FFF' : themeColors.text }
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Filter and Sort bar */}
      <View style={[styles.filterBar, { borderBottomColor: themeColors.border }]}>
        <Text style={[styles.itemCount, { color: themeColors.icon }]}>
          {filteredProducts.length} items found
        </Text>
        <TouchableOpacity 
          onPress={() => setShowSortDropdown(!showSortDropdown)} 
          style={styles.sortButton}
        >
          <Ionicons name="swap-vertical-outline" size={16} color={themeColors.tint} />
          <Text style={[styles.sortButtonText, { color: themeColors.tint }]}>
            {sortBy === 'default' && 'Sort'}
            {sortBy === 'priceAsc' && 'Price: Low to High'}
            {sortBy === 'priceDesc' && 'Price: High to Low'}
            {sortBy === 'rating' && 'Popularity'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Sort Dropdown */}
      {showSortDropdown && (
        <View style={[styles.dropdown, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <TouchableOpacity onPress={() => handleSortSelect('default')} style={styles.dropdownItem}>
            <Text style={[styles.dropdownItemText, sortBy === 'default' && { color: themeColors.tint, fontWeight: '700' }, { color: themeColors.text }]}>Default</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleSortSelect('priceAsc')} style={styles.dropdownItem}>
            <Text style={[styles.dropdownItemText, sortBy === 'priceAsc' && { color: themeColors.tint, fontWeight: '700' }, { color: themeColors.text }]}>Price: Low to High</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleSortSelect('priceDesc')} style={styles.dropdownItem}>
            <Text style={[styles.dropdownItemText, sortBy === 'priceDesc' && { color: themeColors.tint, fontWeight: '700' }, { color: themeColors.text }]}>Price: High to Low</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleSortSelect('rating')} style={styles.dropdownItem}>
            <Text style={[styles.dropdownItemText, sortBy === 'rating' && { color: themeColors.tint, fontWeight: '700' }, { color: themeColors.text }]}>Popularity</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Product Grid */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.gridContainer}>
        <View style={styles.productsGrid}>
          {filteredProducts.map(product => (
            <TouchableOpacity
              key={product.id}
              onPress={() => router.push({ pathname: '/screens/detail', params: { id: product.id } })}
              style={[styles.productCard, { backgroundColor: themeColors.card }]}
            >
              <View style={styles.imageContainer}>
                <Image source={{ uri: product.image }} style={styles.productImage} />
                {product.isNew && (
                  <View style={styles.newBadge}>
                    <Text style={styles.badgeText}>NEW</Text>
                  </View>
                )}
                {product.isSale && (
                  <View style={styles.saleBadge}>
                    <Text style={styles.badgeText}>SALE</Text>
                  </View>
                )}
              </View>
              <View style={styles.cardInfo}>
                <Text numberOfLines={1} style={[styles.productName, { color: themeColors.text }]}>
                  {product.name}
                </Text>
                <View style={styles.priceRow}>
                  <Text style={[styles.price, { color: themeColors.tint }]}>
                    Rp {(product.price / 1000).toFixed(0)}k
                  </Text>
                  {product.originalPrice && (
                    <Text style={styles.originalPrice}>
                      Rp {(product.originalPrice / 1000).toFixed(0)}k
                    </Text>
                  )}
                </View>
                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={12} color="#D4AF37" />
                  <Text style={[styles.ratingText, { color: themeColors.icon }]}>
                    {product.rating} ({product.reviewsCount})
                  </Text>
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
    letterSpacing: 0.5,
  },
  categoryContainer: {
    paddingVertical: 12,
  },
  categoryScroll: {
    paddingHorizontal: 20,
    gap: 10,
  },
  categoryTag: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  categoryTagText: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  filterBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  itemCount: {
    fontSize: 12,
    fontWeight: '500',
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sortButtonText: {
    fontSize: 12,
    fontWeight: '600',
  },
  dropdown: {
    position: 'absolute',
    top: 140,
    right: 20,
    zIndex: 999,
    width: 170,
    borderRadius: 8,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
    paddingVertical: 6,
  },
  dropdownItem: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  dropdownItemText: {
    fontSize: 13,
  },
  gridContainer: {
    paddingTop: 15,
    paddingBottom: 30,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 14,
    gap: 12,
  },
  productCard: {
    width: (width - 40 - 12) / 2,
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
  productImage: {
    width: '100%',
    height: 190,
    resizeMode: 'cover',
  },
  newBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#8C7150',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  saleBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#9E0A22',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: 'bold',
  },
  cardInfo: {
    padding: 10,
  },
  productName: {
    fontSize: 13,
    fontWeight: '600',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 6,
  },
  price: {
    fontSize: 13,
    fontWeight: '700',
  },
  originalPrice: {
    fontSize: 11,
    color: '#888',
    textDecorationLine: 'line-through',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  ratingText: {
    fontSize: 10.5,
  },
});
