import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Image, Dimensions, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { PRODUCTS, Product } from '@/constants/mockData';

const { width } = Dimensions.get('window');

export default function SearchScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];

  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState(['Linen', 'Dress', 'Sneakers']);

  const popularTags = ['Blazer', 'Cashmere', 'Organic Cotton', 'Gold', 'Trench Coat'];

  const handleRecentPress = (term: string) => {
    setQuery(term);
  };

  const handleClearRecent = () => {
    setRecentSearches([]);
  };

  const filteredProducts = query
    ? PRODUCTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.description.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Search Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>
        
        <View style={[styles.searchBox, { backgroundColor: colorScheme === 'dark' ? '#1E1E1E' : '#F2EDE4' }]}>
          <Ionicons name="search-outline" size={18} color={themeColors.icon} />
          <TextInput
            style={[styles.input, { color: themeColors.text }]}
            placeholder="Search clothes, shoes, bags..."
            placeholderTextColor={themeColors.icon}
            value={query}
            onChangeText={setQuery}
            autoFocus
          />
          {query !== '' && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={16} color={themeColors.icon} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {query === '' ? (
          <View style={styles.suggestionsContainer}>
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={[styles.sectionTitle, { color: themeColors.text }]}>Recent Searches</Text>
                  <TouchableOpacity onPress={handleClearRecent}>
                    <Text style={[styles.clearBtnText, { color: themeColors.tint }]}>Clear</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.recentRow}>
                  {recentSearches.map((term, i) => (
                    <TouchableOpacity
                      key={i}
                      onPress={() => handleRecentPress(term)}
                      style={[styles.tag, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
                    >
                      <Ionicons name="time-outline" size={14} color={themeColors.icon} style={{ marginRight: 4 }} />
                      <Text style={[styles.tagText, { color: themeColors.text }]}>{term}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* Popular Searches */}
            <View style={[styles.section, { marginTop: 25 }]}>
              <Text style={[styles.sectionTitle, { color: themeColors.text, marginBottom: 15 }]}>Popular Searches</Text>
              <View style={styles.popularRow}>
                {popularTags.map((term, i) => (
                  <TouchableOpacity
                    key={i}
                    onPress={() => handleRecentPress(term)}
                    style={[styles.tag, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
                  >
                    <Text style={[styles.tagText, { color: themeColors.text }]}>{term}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.resultsContainer}>
            <Text style={[styles.resultsLabel, { color: themeColors.icon }]}>
              Found {filteredProducts.length} results matching "{query}"
            </Text>

            {filteredProducts.length === 0 ? (
              <View style={styles.noResults}>
                <Ionicons name="search-outline" size={50} color={themeColors.icon} />
                <Text style={[styles.noResultsText, { color: themeColors.icon }]}>No products match your search</Text>
              </View>
            ) : (
              <View style={styles.resultsGrid}>
                {filteredProducts.map(product => (
                  <TouchableOpacity
                    key={product.id}
                    onPress={() => router.push({ pathname: '/screens/detail', params: { id: product.id } })}
                    style={[styles.resultCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
                  >
                    <Image source={{ uri: product.image }} style={styles.resultImage} />
                    <View style={styles.resultInfo}>
                      <Text numberOfLines={1} style={[styles.resultName, { color: themeColors.text }]}>{product.name}</Text>
                      <Text style={[styles.resultPrice, { color: themeColors.tint }]}>Rp {product.price.toLocaleString('id-ID')}</Text>
                      <View style={styles.ratingRow}>
                        <Ionicons name="star" size={12} color="#D4AF37" />
                        <Text style={[styles.ratingText, { color: themeColors.icon }]}>{product.rating}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        )}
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
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderBottomWidth: 1,
    gap: 12,
  },
  backBtn: {
    padding: 4,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    borderRadius: 20,
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    fontSize: 13.5,
    marginLeft: 8,
    height: '100%',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  suggestionsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  section: {},
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 14.5,
    fontWeight: '800',
  },
  clearBtnText: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  recentRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  popularRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
  },
  resultsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  resultsLabel: {
    fontSize: 12.5,
    fontWeight: '500',
    marginBottom: 20,
  },
  noResults: {
    marginTop: 80,
    alignItems: 'center',
  },
  noResultsText: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 12,
  },
  resultsGrid: {
    gap: 12,
  },
  resultCard: {
    flexDirection: 'row',
    borderRadius: 10,
    borderWidth: 1,
    padding: 8,
    alignItems: 'center',
  },
  resultImage: {
    width: 60,
    height: 72,
    borderRadius: 6,
    resizeMode: 'cover',
  },
  resultInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  resultName: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  resultPrice: {
    fontSize: 12.5,
    fontWeight: '800',
    marginTop: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  ratingText: {
    fontSize: 10,
  },
});
