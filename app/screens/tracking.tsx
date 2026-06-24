import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TrackingScreen() {
  const { orderId } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];
  
  const displayId = orderId || 'ORD-9827361';

  const steps = [
    { title: 'Order Placed', time: '20 Jun 2026, 10:15 AM', desc: 'We have received your order request.', completed: true },
    { title: 'Payment Confirmed', time: '20 Jun 2026, 10:18 AM', desc: 'Your payment via Virtual Account was verified.', completed: true },
    { title: 'Packed & Dispatched', time: '21 Jun 2026, 02:30 PM', desc: 'Item was packed and handed to JNE Express.', completed: true },
    { title: 'In Transit', time: '22 Jun 2026, 08:45 AM', desc: 'Departed from Jakarta distribution center.', current: true, completed: true },
    { title: 'Delivered', time: 'Est. 24-25 Jun 2026', desc: 'Courier will drop package at your shipping address.', completed: false },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>Order Tracking</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Mock Map Visual */}
        <View style={[styles.mockMap, { backgroundColor: colorScheme === 'dark' ? '#2A2A2A' : '#EBEBEB', borderColor: themeColors.border }]}>
          <View style={styles.mapGridLineH} />
          <View style={styles.mapGridLineV} />
          <View style={[styles.deliveryRoute, { backgroundColor: themeColors.tint }]} />
          
          <View style={[styles.mapNode, styles.originNode, { backgroundColor: themeColors.card }]}>
            <Ionicons name="business" size={14} color={themeColors.tint} />
          </View>
          <View style={[styles.mapNode, styles.courierNode, { backgroundColor: themeColors.tint }]}>
            <Ionicons name="bicycle" size={16} color="#FFF" />
          </View>
          <View style={[styles.mapNode, styles.destNode, { backgroundColor: themeColors.card }]}>
            <Ionicons name="home" size={14} color="#2E8B57" />
          </View>
          <Text style={[styles.mapText, { color: themeColors.text }]}>Real-time delivery route mockup</Text>
        </View>

        {/* Courier Details */}
        <View style={[styles.courierCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <View style={styles.courierInfo}>
            <Ionicons name="person-circle" size={40} color={themeColors.tint} />
            <View style={styles.courierNameCol}>
              <Text style={[styles.courierName, { color: themeColors.text }]}>Budi Santoso</Text>
              <Text style={[styles.courierTitle, { color: themeColors.icon }]}>JNE Delivery Partner</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => alert('Calling Courier...')} style={[styles.callBtn, { backgroundColor: themeColors.tint }]}>
            <Ionicons name="call" size={16} color="#FFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.trackingInfo}>
          <Text style={[styles.trackingNumText, { color: themeColors.text }]}>
            Tracking ID: <Text style={{ color: themeColors.tint, fontWeight: '800' }}>{displayId}</Text>
          </Text>
          <Text style={[styles.trackingCarrier, { color: themeColors.icon }]}>Carrier: JNE Regular Service</Text>

          {/* Stepper Timeline */}
          <View style={styles.timeline}>
            {steps.map((step, idx) => (
              <View key={idx} style={styles.timelineStep}>
                {/* Left Side: Line and Dot */}
                <View style={styles.timelineIndicators}>
                  <View 
                    style={[
                      styles.dot, 
                      step.current 
                        ? { backgroundColor: themeColors.tint, borderWidth: 4, borderColor: '#C5A880' } 
                        : { backgroundColor: step.completed ? themeColors.tint : (colorScheme === 'dark' ? '#333' : '#E0E0E0') }
                    ]} 
                  />
                  {idx < steps.length - 1 && (
                    <View 
                      style={[
                        styles.line, 
                        { backgroundColor: steps[idx+1].completed ? themeColors.tint : (colorScheme === 'dark' ? '#333' : '#E0E0E0') }
                      ]} 
                    />
                  )}
                </View>

                {/* Right Side: Info Text */}
                <View style={styles.stepInfo}>
                  <Text 
                    style={[
                      styles.stepTitle, 
                      { color: step.current ? themeColors.tint : themeColors.text },
                      step.current && { fontWeight: '800' }
                    ]}
                  >
                    {step.title}
                  </Text>
                  <Text style={[styles.stepTime, { color: themeColors.icon }]}>{step.time}</Text>
                  <Text style={[styles.stepDesc, { color: themeColors.icon }]}>{step.desc}</Text>
                </View>
              </View>
            ))}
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
  mockMap: {
    height: 180,
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 14,
    borderWidth: 1,
    position: 'relative',
    overflow: 'hidden',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 8,
  },
  mapGridLineH: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 90,
    height: 6,
    backgroundColor: 'rgba(0,0,0,0.06)',
  },
  mapGridLineV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 120,
    width: 6,
    backgroundColor: 'rgba(0,0,0,0.06)',
  },
  deliveryRoute: {
    position: 'absolute',
    left: 48,
    top: 91,
    height: 4,
    width: 220,
  },
  mapNode: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  originNode: {
    left: 36,
    top: 81,
  },
  courierNode: {
    left: 160,
    top: 81,
  },
  destNode: {
    right: 36,
    top: 81,
  },
  mapText: {
    fontSize: 10,
    fontWeight: 'bold',
    opacity: 0.5,
  },
  courierCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 15,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  courierInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  courierNameCol: {
    justifyContent: 'center',
  },
  courierName: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  courierTitle: {
    fontSize: 11.5,
    marginTop: 2,
  },
  callBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trackingInfo: {
    paddingHorizontal: 20,
    marginTop: 25,
  },
  trackingNumText: {
    fontSize: 14.5,
    fontWeight: '700',
  },
  trackingCarrier: {
    fontSize: 12,
    marginTop: 3,
  },
  timeline: {
    marginTop: 25,
    paddingLeft: 10,
  },
  timelineStep: {
    flexDirection: 'row',
    minHeight: 70,
  },
  timelineIndicators: {
    alignItems: 'center',
    marginRight: 15,
    width: 16,
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    zIndex: 1,
  },
  line: {
    width: 2,
    flex: 1,
    marginTop: -2,
    marginBottom: -2,
  },
  stepInfo: {
    flex: 1,
    paddingBottom: 20,
  },
  stepTitle: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  stepTime: {
    fontSize: 11,
    marginTop: 2,
  },
  stepDesc: {
    fontSize: 12,
    marginTop: 4,
    lineHeight: 16,
  },
});
