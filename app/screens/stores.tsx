import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function StoresScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];

  const flagships = [
    {
      name: 'Grand Indonesia Flagship',
      address: 'Sky Bridge, Level 1, Jl. M.H. Thamrin No. 1, Jakarta Pusat',
      hours: 'Mon - Sun: 10:00 AM - 10:00 PM',
      phone: '+62 21-2358-0088'
    },
    {
      name: 'Pondok Indah Mall 3',
      address: 'Ground Floor, Unit G-24, Jl. Metro Pondok Indah, Jakarta Selatan',
      hours: 'Mon - Sun: 10:00 AM - 10:00 PM',
      phone: '+62 21-7592-0888'
    },
    {
      name: 'Paris Van Java',
      address: 'Resort Level, No. RL-15, Jl. Sukajadi No. 131-139, Bandung',
      hours: 'Mon - Sun: 10:00 AM - 10:00 PM',
      phone: '+62 22-8206-3888'
    },
    {
      name: 'Tunjungan Plaza 6',
      address: 'Level 2, Unit 202-205, Jl. Embong Malang No. 32-36, Surabaya',
      hours: 'Mon - Sun: 10:00 AM - 10:00 PM',
      phone: '+62 31-5468-1888'
    }
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>Store Locator</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.subtitle, { color: themeColors.icon }]}>
          Visit our physical boutiques to experience our premium fabrics and fitment services in person.
        </Text>

        <View style={styles.list}>
          {flagships.map((store, i) => (
            <View 
              key={i} 
              style={[styles.storeCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
            >
              <View style={styles.storeHeader}>
                <Ionicons name="business" size={20} color={themeColors.tint} />
                <Text style={[styles.storeName, { color: themeColors.text }]}>{store.name}</Text>
              </View>
              
              <Text style={[styles.detailText, { color: themeColors.text, marginTop: 10 }]}>
                {store.address}
              </Text>
              
              <View style={styles.metaRow}>
                <Ionicons name="time-outline" size={14} color={themeColors.icon} />
                <Text style={[styles.metaText, { color: themeColors.icon }]}>{store.hours}</Text>
              </View>

              <View style={styles.metaRow}>
                <Ionicons name="call-outline" size={14} color={themeColors.icon} />
                <Text style={[styles.metaText, { color: themeColors.icon }]}>{store.phone}</Text>
              </View>

              <View style={[styles.divider, { backgroundColor: themeColors.border }]} />

              <View style={styles.actionsRow}>
                <TouchableOpacity 
                  onPress={() => alert('Opening map directions...')}
                  style={[styles.actionBtn, { borderColor: themeColors.tint }]}
                >
                  <Ionicons name="map-outline" size={14} color={themeColors.tint} />
                  <Text style={[styles.actionBtnText, { color: themeColors.tint }]}>Get Directions</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  onPress={() => alert(`Calling ${store.name}...`)}
                  style={[styles.actionBtn, { borderColor: themeColors.tint }]}
                >
                  <Ionicons name="call-outline" size={14} color={themeColors.tint} />
                  <Text style={[styles.actionBtnText, { color: themeColors.tint }]}>Contact Store</Text>
                </TouchableOpacity>
              </View>
            </View>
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
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 20,
  },
  list: {
    gap: 16,
  },
  storeCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
  },
  storeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  storeName: {
    fontSize: 14.5,
    fontWeight: '800',
  },
  detailText: {
    fontSize: 12.5,
    lineHeight: 18,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  metaText: {
    fontSize: 11.5,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    marginVertical: 14,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
  },
  actionBtnText: {
    fontSize: 11.5,
    fontWeight: 'bold',
  },
});
