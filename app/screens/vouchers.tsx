import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Clipboard } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { VOUCHERS, Voucher } from '@/constants/mockData';

export default function VouchersScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];
  
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string) => {
    Clipboard.setString(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode(null);
    }, 2000);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>Promo Vouchers</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.subtitle, { color: themeColors.icon }]}>
          Copy code below and apply it on checkout to receive discounts.
        </Text>

        <View style={styles.list}>
          {VOUCHERS.map((voucher) => (
            <View 
              key={voucher.code} 
              style={[styles.ticketCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
            >
              {/* Ticket Left */}
              <View style={[styles.ticketLeft, { borderRightColor: themeColors.border }]}>
                <Ionicons name="gift" size={32} color={themeColors.tint} />
                <Text style={[styles.discountText, { color: themeColors.text }]}>
                  Rp {(voucher.discountAmount / 1000).toFixed(0)}k
                </Text>
                <Text style={[styles.discountLabel, { color: themeColors.icon }]}>OFF</Text>
              </View>

              {/* Dotted Line cutouts */}
              <View style={[styles.cutoutTop, { backgroundColor: themeColors.background, borderColor: themeColors.border }]} />
              <View style={[styles.cutoutBottom, { backgroundColor: themeColors.background, borderColor: themeColors.border }]} />

              {/* Ticket Right */}
              <View style={styles.ticketRight}>
                <Text style={[styles.voucherCode, { color: themeColors.text }]}>{voucher.code}</Text>
                <Text style={[styles.voucherDesc, { color: themeColors.icon }]}>{voucher.description}</Text>
                
                <View style={styles.ticketFooter}>
                  <Text style={[styles.expiryText, { color: themeColors.icon }]}>Expires: {voucher.expiry}</Text>
                  
                  <TouchableOpacity
                    onPress={() => handleCopyCode(voucher.code)}
                    style={[
                      styles.copyBtn,
                      { backgroundColor: copiedCode === voucher.code ? '#2E8B57' : themeColors.tint }
                    ]}
                  >
                    <Text style={styles.copyBtnText}>
                      {copiedCode === voucher.code ? 'Copied!' : 'Copy Code'}
                    </Text>
                  </TouchableOpacity>
                </View>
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
  ticketCard: {
    flexDirection: 'row',
    height: 120,
    borderRadius: 12,
    borderWidth: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  ticketLeft: {
    width: 100,
    justifyContent: 'center',
    alignItems: 'center',
    borderRightWidth: 1,
    borderStyle: 'dashed',
    padding: 10,
  },
  discountText: {
    fontSize: 18,
    fontWeight: '900',
    marginTop: 6,
  },
  discountLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  cutoutTop: {
    position: 'absolute',
    left: 92,
    top: -8,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    zIndex: 2,
  },
  cutoutBottom: {
    position: 'absolute',
    left: 92,
    bottom: -8,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    zIndex: 2,
  },
  ticketRight: {
    flex: 1,
    padding: 14,
    justifyContent: 'space-between',
  },
  voucherCode: {
    fontSize: 14.5,
    fontWeight: '800',
    letterSpacing: 1,
  },
  voucherDesc: {
    fontSize: 11.5,
    lineHeight: 15,
    marginTop: 4,
  },
  ticketFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  expiryText: {
    fontSize: 10.5,
  },
  copyBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  copyBtnText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
});
