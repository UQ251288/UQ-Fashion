import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, SafeAreaView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { PRODUCTS, Product, GlobalStore } from '@/constants/mockData';

const { width } = Dimensions.get('window');

export default function DetailScreen() {
  const { id } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];
  
  // Find product by id (fallback to first product if not found/passed)
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];

  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [isFavorite, setIsFavorite] = useState(GlobalStore.isInWishlist(product.id));
  const [activeTab, setActiveTab] = useState<'info' | 'shipping'>('info');

  useEffect(() => {
    // Keep favorite state synced
    setIsFavorite(GlobalStore.isInWishlist(product.id));
  }, [product.id]);

  const handleFavoriteToggle = () => {
    GlobalStore.toggleWishlist(product);
    setIsFavorite(GlobalStore.isInWishlist(product.id));
  };

  const handleAddToCart = () => {
    GlobalStore.addToCart(product, selectedSize, selectedColor, 1);
    alert(`${product.name} added to cart!`);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Absolute Header overlay */}
      <View style={styles.absoluteHeader}>
        <TouchableOpacity onPress={() => router.back()} style={[styles.circleBtn, { backgroundColor: themeColors.card }]}>
          <Ionicons name="arrow-back" size={20} color={themeColors.text} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleFavoriteToggle} style={[styles.circleBtn, { backgroundColor: themeColors.card }]}>
          <Ionicons 
            name={isFavorite ? 'heart' : 'heart-outline'} 
            size={20} 
            color={isFavorite ? '#9E0A22' : themeColors.text} 
          />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Images Page Slider */}
        <ScrollView 
          horizontal 
          pagingEnabled 
          showsHorizontalScrollIndicator={false}
          style={styles.imageSlider}
        >
          {product.images.map((imgUrl, i) => (
            <Image key={i} source={{ uri: imgUrl }} style={styles.slideImage} />
          ))}
        </ScrollView>

        {/* Content Card */}
        <View style={[styles.detailsCard, { backgroundColor: themeColors.background }]}>
          <View style={styles.titleRow}>
            <Text style={[styles.brandLabel, { color: themeColors.tint }]}>UQ-FASHION COLLECTION</Text>
            <View style={styles.ratingBox}>
              <Ionicons name="star" size={14} color="#D4AF37" />
              <Text style={[styles.ratingVal, { color: themeColors.text }]}>{product.rating}</Text>
            </View>
          </View>

          <Text style={[styles.productTitle, { color: themeColors.text }]}>{product.name}</Text>
          
          <View style={styles.priceContainer}>
            <Text style={[styles.priceText, { color: themeColors.tint }]}>
              Rp {product.price.toLocaleString('id-ID')}
            </Text>
            {product.originalPrice && (
              <Text style={styles.originalPriceText}>
                Rp {product.originalPrice.toLocaleString('id-ID')}
              </Text>
            )}
          </View>

          {/* Color Selector */}
          <Text style={[styles.sectionHeading, { color: themeColors.text }]}>Color</Text>
          <View style={styles.colorsRow}>
            {product.colors.map((color) => {
              const isSelected = selectedColor.name === color.name;
              return (
                <TouchableOpacity
                  key={color.name}
                  onPress={() => setSelectedColor(color)}
                  style={[
                    styles.colorCircleOut,
                    { borderColor: isSelected ? themeColors.tint : 'transparent' }
                  ]}
                >
                  <View style={[styles.colorCircleIn, { backgroundColor: color.hex }]} />
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Size Selector */}
          <Text style={[styles.sectionHeading, { color: themeColors.text }]}>Select Size</Text>
          <View style={styles.sizesRow}>
            {product.sizes.map((size) => {
              const isSelected = selectedSize === size;
              return (
                <TouchableOpacity
                  key={size}
                  onPress={() => setSelectedSize(size)}
                  style={[
                    styles.sizeChip,
                    isSelected 
                      ? { backgroundColor: themeColors.tint, borderColor: themeColors.tint } 
                      : { backgroundColor: themeColors.card, borderColor: themeColors.border }
                  ]}
                >
                  <Text style={[styles.sizeChipText, { color: isSelected ? '#FFF' : themeColors.text }]}>
                    {size}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Tabs Navigation */}
          <View style={[styles.tabsRow, { borderBottomColor: themeColors.border }]}>
            <TouchableOpacity 
              onPress={() => setActiveTab('info')}
              style={[styles.detailsTab, activeTab === 'info' && { borderBottomColor: themeColors.tint, borderBottomWidth: 2 }]}
            >
              <Text style={[styles.tabLabel, { color: activeTab === 'info' ? themeColors.tint : themeColors.icon }]}>Description</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => setActiveTab('shipping')}
              style={[styles.detailsTab, activeTab === 'shipping' && { borderBottomColor: themeColors.tint, borderBottomWidth: 2 }]}
            >
              <Text style={[styles.tabLabel, { color: activeTab === 'shipping' ? themeColors.tint : themeColors.icon }]}>Shipping & Returns</Text>
            </TouchableOpacity>
          </View>

          {/* Tabs Content */}
          <View style={styles.tabContent}>
            {activeTab === 'info' ? (
              <Text style={[styles.descText, { color: themeColors.text }]}>
                {product.description}
              </Text>
            ) : (
              <Text style={[styles.descText, { color: themeColors.text }]}>
                Free Standard Delivery on all orders above Rp1.000.000. Under normal circumstances, standard shipping takes 2-4 business days. Returns can be requested within 7 days of order receipt.
              </Text>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Footer Add To Cart */}
      <View style={[styles.footer, { backgroundColor: themeColors.card, borderTopColor: themeColors.border }]}>
        <View style={styles.footerPriceCol}>
          <Text style={[styles.footerPriceLabel, { color: themeColors.icon }]}>Price</Text>
          <Text style={[styles.footerPrice, { color: themeColors.tint }]}>Rp {(product.price / 1000).toFixed(0)}k</Text>
        </View>
        <TouchableOpacity
          onPress={handleAddToCart}
          style={[styles.cartBtn, { backgroundColor: themeColors.tint }]}
        >
          <Ionicons name="bag-add-outline" size={20} color="#FFF" />
          <Text style={styles.cartBtnText}>Add To Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  absoluteHeader: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 99,
  },
  circleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  scrollContent: {
    paddingBottom: 90,
  },
  imageSlider: {
    width: width,
    height: width * 1.15,
  },
  slideImage: {
    width: width,
    height: width * 1.15,
    resizeMode: 'cover',
  },
  detailsCard: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20,
    paddingHorizontal: 20,
    paddingTop: 25,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandLabel: {
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingVal: {
    fontSize: 12,
    fontWeight: '700',
  },
  productTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginTop: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 12,
  },
  priceText: {
    fontSize: 18,
    fontWeight: '900',
  },
  originalPriceText: {
    fontSize: 14,
    color: '#888',
    textDecorationLine: 'line-through',
  },
  sectionHeading: {
    fontSize: 13.5,
    fontWeight: '700',
    marginTop: 22,
    marginBottom: 10,
  },
  colorsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  colorCircleOut: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  colorCircleIn: {
    width: 22,
    height: 22,
    borderRadius: 11,
  },
  sizesRow: {
    flexDirection: 'row',
    gap: 10,
  },
  sizeChip: {
    minWidth: 44,
    height: 38,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  sizeChipText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  tabsRow: {
    flexDirection: 'row',
    marginTop: 25,
    borderBottomWidth: 1,
  },
  detailsTab: {
    paddingBottom: 10,
    marginRight: 24,
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  tabContent: {
    paddingVertical: 15,
  },
  descText: {
    fontSize: 13,
    lineHeight: 20,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
  },
  footerPriceCol: {
    justifyContent: 'center',
  },
  footerPriceLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  footerPrice: {
    fontSize: 17,
    fontWeight: '900',
    marginTop: 2,
  },
  cartBtn: {
    flexDirection: 'row',
    paddingHorizontal: 30,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  cartBtnText: {
    color: '#FFF',
    fontSize: 13.5,
    fontWeight: 'bold',
  },
});
