import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function CheckoutAddressScreen() {
  const { discount } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];

  const [name, setName] = useState('Ahmad Dasuki');
  const [phone, setPhone] = useState('+62 812-3456-7890');
  const [address, setAddress] = useState('Jl. Jendral Sudirman No. 45, Jakarta Pusat');
  const [city, setCity] = useState('DKI Jakarta');
  const [zip, setZip] = useState('10110');
  const [shipType, setShipType] = useState<'standard' | 'express'>('standard');

  const handleNext = () => {
    if (!name || !phone || !address || !city || !zip) {
      alert('Please fill in all details');
      return;
    }
    router.push({
      pathname: '/screens/checkout-payment',
      params: { 
        discount: discount || '0',
        name,
        phone,
        address,
        shipType
      }
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>Shipping Address</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Progress bar */}
        <View style={styles.progressRow}>
          <View style={[styles.progressStep, { backgroundColor: themeColors.tint }]} />
          <View style={[styles.progressLine, { backgroundColor: themeColors.border }]} />
          <View style={[styles.progressStep, { backgroundColor: themeColors.border }]} />
          <View style={[styles.progressLine, { backgroundColor: themeColors.border }]} />
          <View style={[styles.progressStep, { backgroundColor: themeColors.border }]} />
        </View>

        <View style={styles.form}>
          <Text style={[styles.sectionTitle, { color: themeColors.text }]}>Recipient Contact Details</Text>
          
          <View style={styles.inputWrapper}>
            <Text style={[styles.label, { color: themeColors.text }]}>Full Name</Text>
            <TextInput
              style={[styles.input, { borderColor: themeColors.border, color: themeColors.text, backgroundColor: themeColors.card }]}
              value={name}
              onChangeText={setName}
              placeholder="Full Name"
              placeholderTextColor={themeColors.icon}
            />
          </View>

          <View style={styles.inputWrapper}>
            <Text style={[styles.label, { color: themeColors.text }]}>Phone Number</Text>
            <TextInput
              style={[styles.input, { borderColor: themeColors.border, color: themeColors.text, backgroundColor: themeColors.card }]}
              value={phone}
              onChangeText={setPhone}
              placeholder="e.g. +62 812..."
              placeholderTextColor={themeColors.icon}
              keyboardType="phone-pad"
            />
          </View>

          <Text style={[styles.sectionTitle, { color: themeColors.text, marginTop: 15 }]}>Shipping Destination</Text>

          <View style={styles.inputWrapper}>
            <Text style={[styles.label, { color: themeColors.text }]}>Street Address</Text>
            <TextInput
              style={[styles.input, styles.textArea, { borderColor: themeColors.border, color: themeColors.text, backgroundColor: themeColors.card }]}
              value={address}
              onChangeText={setAddress}
              placeholder="Street name, building number, apartment unit..."
              placeholderTextColor={themeColors.icon}
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputWrapper, { flex: 1.5 }]}>
              <Text style={[styles.label, { color: themeColors.text }]}>City</Text>
              <TextInput
                style={[styles.input, { borderColor: themeColors.border, color: themeColors.text, backgroundColor: themeColors.card }]}
                value={city}
                onChangeText={setCity}
                placeholder="City"
                placeholderTextColor={themeColors.icon}
              />
            </View>
            <View style={[styles.inputWrapper, { flex: 1 }]}>
              <Text style={[styles.label, { color: themeColors.text }]}>Postal Code</Text>
              <TextInput
                style={[styles.input, { borderColor: themeColors.border, color: themeColors.text, backgroundColor: themeColors.card }]}
                value={zip}
                onChangeText={setZip}
                placeholder="ZIP"
                placeholderTextColor={themeColors.icon}
                keyboardType="numeric"
              />
            </View>
          </View>

          <Text style={[styles.sectionTitle, { color: themeColors.text, marginTop: 15 }]}>Shipping Option</Text>

          <TouchableOpacity
            onPress={() => setShipType('standard')}
            style={[
              styles.shippingCard,
              { borderColor: shipType === 'standard' ? themeColors.tint : themeColors.border, backgroundColor: themeColors.card }
            ]}
          >
            <View style={styles.shippingCardLeft}>
              <Ionicons 
                name={shipType === 'standard' ? 'radio-button-on' : 'radio-button-off'} 
                size={20} 
                color={shipType === 'standard' ? themeColors.tint : themeColors.icon} 
              />
              <View style={styles.shippingTextCol}>
                <Text style={[styles.shipTitle, { color: themeColors.text }]}>Standard Delivery</Text>
                <Text style={[styles.shipDesc, { color: themeColors.icon }]}>Takes 2-4 business days</Text>
              </View>
            </View>
            <Text style={[styles.shipPrice, { color: themeColors.text }]}>Rp 25.000</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setShipType('express')}
            style={[
              styles.shippingCard,
              { borderColor: shipType === 'express' ? themeColors.tint : themeColors.border, backgroundColor: themeColors.card, marginTop: 10 }
            ]}
          >
            <View style={styles.shippingCardLeft}>
              <Ionicons 
                name={shipType === 'express' ? 'radio-button-on' : 'radio-button-off'} 
                size={20} 
                color={shipType === 'express' ? themeColors.tint : themeColors.icon} 
              />
              <View style={styles.shippingTextCol}>
                <Text style={[styles.shipTitle, { color: themeColors.text }]}>Express Delivery</Text>
                <Text style={[styles.shipDesc, { color: themeColors.icon }]}>Takes 1-2 business days</Text>
              </View>
            </View>
            <Text style={[styles.shipPrice, { color: themeColors.text }]}>Rp 50.000</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Footer Navigation */}
      <View style={[styles.footer, { backgroundColor: themeColors.card, borderTopColor: themeColors.border }]}>
        <TouchableOpacity
          onPress={handleNext}
          style={[styles.nextBtn, { backgroundColor: themeColors.tint }]}
        >
          <Text style={styles.nextBtnText}>Continue to Payment</Text>
          <Ionicons name="arrow-forward" size={18} color="#FFF" />
        </TouchableOpacity>
      </View>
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
    paddingBottom: 90,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
    gap: 8,
  },
  progressStep: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  progressLine: {
    width: 60,
    height: 3,
  },
  form: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    marginBottom: 15,
  },
  inputWrapper: {
    marginBottom: 15,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 13,
  },
  textArea: {
    height: 80,
    paddingTop: 12,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  shippingCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1.5,
    padding: 12,
  },
  shippingCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  shippingTextCol: {
    flex: 1,
  },
  shipTitle: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  shipDesc: {
    fontSize: 11.5,
    marginTop: 2,
  },
  shipPrice: {
    fontSize: 13,
    fontWeight: '800',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
  },
  nextBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    height: 48,
    borderRadius: 24,
  },
  nextBtnText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
