import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, SafeAreaView, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const { width } = Dimensions.get('window');

export default function BrandStoryScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];

  const values = [
    { title: 'Timeless Luxury', desc: 'We design classic silhouettes meant to be worn for decades, resisting fleeting micro-trends.', icon: 'hourglass-outline' },
    { title: 'Organic Sourcing', desc: '100% of our linen and cotton is organically grown, saving 90% water compared to standard farming.', icon: 'leaf-outline' },
    { title: 'Carbon Neutrality', desc: 'Offsetting all manufacturing carbon emissions through regional reforestation projects.', icon: 'globe-outline' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>Brand Story</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Banner Cover */}
        <View style={styles.cover}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80' }} style={styles.coverImg} />
          <View style={styles.coverOverlay}>
            <Text style={styles.coverTitle}>UQ-FASHION</Text>
            <Text style={styles.coverSubtitle}>EST. 2026  |  JAKARTA</Text>
          </View>
        </View>

        {/* Narrative */}
        <View style={styles.content}>
          <Text style={[styles.narrativeHeading, { color: themeColors.text }]}>Our Philosophy</Text>
          <Text style={[styles.narrativeText, { color: themeColors.text }]}>
            UQ-Fashion was founded by Ahmad Dasuki in 2026 with a singular, clear mission: to prove that high-end sartorial elegance does not need to compromise our environmental responsibility.
          </Text>
          <Text style={[styles.narrativeText, { color: themeColors.text, marginTop: 10 }]}>
            Every garment is woven from the finest organic flax linen and long-staple cotton, combining exceptional breathability with durability that stands the test of time.
          </Text>

          {/* Pillars grid */}
          <Text style={[styles.narrativeHeading, { color: themeColors.text, marginTop: 25 }]}>Our Three Pillars</Text>
          <View style={styles.pillarsList}>
            {values.map((val, idx) => (
              <View 
                key={idx} 
                style={[styles.pillarCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
              >
                <View style={[styles.pillarIconBox, { backgroundColor: themeColors.background }]}>
                  <Ionicons name={val.icon as any} size={20} color={themeColors.tint} />
                </View>
                <View style={styles.pillarContent}>
                  <Text style={[styles.pillarTitle, { color: themeColors.text }]}>{val.title}</Text>
                  <Text style={[styles.pillarDesc, { color: themeColors.icon }]}>{val.desc}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Sustainability Badge */}
          <View style={[styles.sustainBox, { backgroundColor: colorScheme === 'dark' ? '#1E2D24' : '#E8F5E9', borderColor: '#2E8B57' }]}>
            <Ionicons name="shield-checkmark" size={24} color="#2E8B57" />
            <View style={styles.sustainTextCol}>
              <Text style={[styles.sustainTitle, { color: '#2E8B57' }]}>Eco-Friendly Certified</Text>
              <Text style={[styles.sustainDesc, { color: colorScheme === 'dark' ? '#A2B9AC' : '#2E8B57' }]}>
                Garments carry Global Organic Textile Standard (GOTS) and OEKO-TEX Standard 100 stamps of authenticity.
              </Text>
            </View>
          </View>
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
  cover: {
    height: 180,
    position: 'relative',
    overflow: 'hidden',
  },
  coverImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  coverOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverTitle: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: '950',
    letterSpacing: 4,
  },
  coverSubtitle: {
    color: '#EAE6DF',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginTop: 6,
  },
  content: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  narrativeHeading: {
    fontSize: 15,
    fontWeight: '850',
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  narrativeText: {
    fontSize: 13,
    lineHeight: 20,
  },
  pillarsList: {
    gap: 12,
    marginTop: 10,
  },
  pillarCard: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    alignItems: 'center',
    gap: 12,
  },
  pillarIconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pillarContent: {
    flex: 1,
  },
  pillarTitle: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  pillarDesc: {
    fontSize: 11.5,
    lineHeight: 16,
    marginTop: 2,
  },
  sustainBox: {
    flexDirection: 'row',
    marginTop: 25,
    borderRadius: 12,
    borderWidth: 1,
    padding: 15,
    gap: 12,
  },
  sustainTextCol: {
    flex: 1,
  },
  sustainTitle: {
    fontSize: 13.5,
    fontWeight: '800',
  },
  sustainDesc: {
    fontSize: 11,
    lineHeight: 16,
    marginTop: 2,
  },
});
