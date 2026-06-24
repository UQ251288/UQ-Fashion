import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, SafeAreaView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];

  const [pushNotif, setPushNotif] = useState(true);
  const [promoNotif, setPromoNotif] = useState(false);
  const [biometrics, setBiometrics] = useState(true);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Profile Details link */}
        <View style={[styles.section, { borderColor: themeColors.border }]}>
          <Text style={[styles.sectionTitle, { color: themeColors.tint }]}>Account & Profile</Text>
          
          <TouchableOpacity onPress={() => alert('Feature in development')} style={styles.settingRow}>
            <View style={styles.leftCol}>
              <Ionicons name="person-outline" size={18} color={themeColors.text} />
              <Text style={[styles.rowText, { color: themeColors.text }]}>Personal Information</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={themeColors.icon} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => alert('Feature in development')} style={styles.settingRow}>
            <View style={styles.leftCol}>
              <Ionicons name="shield-checkmark-outline" size={18} color={themeColors.text} />
              <Text style={[styles.rowText, { color: themeColors.text }]}>Password & Security</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={themeColors.icon} />
          </TouchableOpacity>
        </View>

        {/* Notifications Section */}
        <View style={[styles.section, { borderColor: themeColors.border }]}>
          <Text style={[styles.sectionTitle, { color: themeColors.tint }]}>Notifications</Text>
          
          <View style={styles.settingRow}>
            <View style={styles.leftCol}>
              <Ionicons name="notifications-outline" size={18} color={themeColors.text} />
              <Text style={[styles.rowText, { color: themeColors.text }]}>Push Notifications</Text>
            </View>
            <Switch
              value={pushNotif}
              onValueChange={setPushNotif}
              trackColor={{ false: '#767577', true: themeColors.tint }}
              thumbColor={Platform.OS === 'ios' ? '#fff' : (pushNotif ? '#fff' : '#f4f3f4')}
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.leftCol}>
              <Ionicons name="megaphone-outline" size={18} color={themeColors.text} />
              <Text style={[styles.rowText, { color: themeColors.text }]}>Promo & Offers alerts</Text>
            </View>
            <Switch
              value={promoNotif}
              onValueChange={setPromoNotif}
              trackColor={{ false: '#767577', true: themeColors.tint }}
              thumbColor={Platform.OS === 'ios' ? '#fff' : (promoNotif ? '#fff' : '#f4f3f4')}
            />
          </View>
        </View>

        {/* Preferences */}
        <View style={[styles.section, { borderColor: themeColors.border }]}>
          <Text style={[styles.sectionTitle, { color: themeColors.tint }]}>Preferences</Text>

          <TouchableOpacity onPress={() => alert('Change Currency')} style={styles.settingRow}>
            <View style={styles.leftCol}>
              <Ionicons name="cash-outline" size={18} color={themeColors.text} />
              <Text style={[styles.rowText, { color: themeColors.text }]}>Currency</Text>
            </View>
            <View style={styles.rightCol}>
              <Text style={[styles.valText, { color: themeColors.icon }]}>IDR (Rp)</Text>
              <Ionicons name="chevron-forward" size={16} color={themeColors.icon} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => alert('Change Language')} style={styles.settingRow}>
            <View style={styles.leftCol}>
              <Ionicons name="globe-outline" size={18} color={themeColors.text} />
              <Text style={[styles.rowText, { color: themeColors.text }]}>Language</Text>
            </View>
            <View style={styles.rightCol}>
              <Text style={[styles.valText, { color: themeColors.icon }]}>English</Text>
              <Ionicons name="chevron-forward" size={16} color={themeColors.icon} />
            </View>
          </TouchableOpacity>

          <View style={styles.settingRow}>
            <View style={styles.leftCol}>
              <Ionicons name="finger-print-outline" size={18} color={themeColors.text} />
              <Text style={[styles.rowText, { color: themeColors.text }]}>Biometric Unlock</Text>
            </View>
            <Switch
              value={biometrics}
              onValueChange={setBiometrics}
              trackColor={{ false: '#767577', true: themeColors.tint }}
              thumbColor={Platform.OS === 'ios' ? '#fff' : (biometrics ? '#fff' : '#f4f3f4')}
            />
          </View>
        </View>

        {/* Info */}
        <View style={styles.infoBlock}>
          <Text style={[styles.infoTitle, { color: themeColors.tint }]}>UQ-FASHION MOBILE</Text>
          <Text style={[styles.infoDesc, { color: themeColors.icon }]}>Version 1.0.0 (Build 2026)</Text>
          <Text style={[styles.infoDesc, { color: themeColors.icon, marginTop: 4 }]}>Developed by Ahmad Dasuki (23050945)</Text>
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
  section: {
    borderBottomWidth: 1,
    paddingBottom: 15,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  leftCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rightCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rowText: {
    fontSize: 13.5,
    fontWeight: '600',
  },
  valText: {
    fontSize: 12.5,
    fontWeight: '500',
  },
  infoBlock: {
    marginTop: 25,
    alignItems: 'center',
  },
  infoTitle: {
    fontSize: 11.5,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  infoDesc: {
    fontSize: 10,
    marginTop: 4,
    fontWeight: '500',
  },
});
