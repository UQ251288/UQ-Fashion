import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const { width } = Dimensions.get('window');

type GuideTab = 'tops' | 'bottoms' | 'shoes';

export default function SizeGuideScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];
  
  const [activeTab, setActiveTab] = useState<GuideTab>('tops');

  const topsSizes = [
    { size: 'XS', chest: '82-86 cm', waist: '66-70 cm', shoulder: '38 cm' },
    { size: 'S', chest: '86-90 cm', waist: '70-74 cm', shoulder: '39 cm' },
    { size: 'M', chest: '90-94 cm', waist: '74-78 cm', shoulder: '40 cm' },
    { size: 'L', chest: '94-100 cm', waist: '78-84 cm', shoulder: '41.5 cm' },
    { size: 'XL', chest: '100-106 cm', waist: '84-90 cm', shoulder: '43 cm' },
  ];

  const bottomsSizes = [
    { size: '28 / XS', waist: '71 cm', hip: '86 cm', length: '100 cm' },
    { size: '30 / S', waist: '76 cm', hip: '91 cm', length: '101 cm' },
    { size: '32 / M', waist: '81 cm', hip: '96 cm', length: '102 cm' },
    { size: '34 / L', waist: '86 cm', hip: '101 cm', length: '103 cm' },
    { size: '36 / XL', waist: '91 cm', hip: '106 cm', length: '104 cm' },
  ];

  const shoeSizes = [
    { eur: '39', us: '6.5', uk: '5.5', cm: '24.5 cm' },
    { eur: '40', us: '7.5', uk: '6.5', cm: '25.0 cm' },
    { eur: '41', us: '8.0', uk: '7.0', cm: '26.0 cm' },
    { eur: '42', us: '9.0', uk: '8.0', cm: '26.5 cm' },
    { eur: '43', us: '10.0', uk: '9.0', cm: '27.5 cm' },
    { eur: '44', us: '11.0', uk: '10.0', cm: '28.0 cm' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>Size Guide</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Tabs */}
      <View style={[styles.tabsRow, { borderBottomColor: themeColors.border }]}>
        <TouchableOpacity 
          onPress={() => setActiveTab('tops')} 
          style={[styles.tab, activeTab === 'tops' && { borderBottomColor: themeColors.tint, borderBottomWidth: 2 }]}
        >
          <Text style={[styles.tabLabel, { color: activeTab === 'tops' ? themeColors.tint : themeColors.icon }]}>Tops</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={() => setActiveTab('bottoms')} 
          style={[styles.tab, activeTab === 'bottoms' && { borderBottomColor: themeColors.tint, borderBottomWidth: 2 }]}
        >
          <Text style={[styles.tabLabel, { color: activeTab === 'bottoms' ? themeColors.tint : themeColors.icon }]}>Bottoms</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={() => setActiveTab('shoes')} 
          style={[styles.tab, activeTab === 'shoes' && { borderBottomColor: themeColors.tint, borderBottomWidth: 2 }]}
        >
          <Text style={[styles.tabLabel, { color: activeTab === 'shoes' ? themeColors.tint : themeColors.icon }]}>Shoes</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Sizing Table */}
        <Text style={[styles.sectionHeading, { color: themeColors.text }]}>Size Measurement Matrix</Text>
        
        <View style={[styles.table, { borderColor: themeColors.border, backgroundColor: themeColors.card }]}>
          {/* Table Header */}
          {activeTab === 'tops' && (
            <View style={[styles.tableRow, styles.tableHeaderRow, { borderBottomColor: themeColors.border }]}>
              <Text style={[styles.tableHeadCell, styles.cellCol1, { color: themeColors.text }]}>Size</Text>
              <Text style={[styles.tableHeadCell, { color: themeColors.text }]}>Chest</Text>
              <Text style={[styles.tableHeadCell, { color: themeColors.text }]}>Waist</Text>
              <Text style={[styles.tableHeadCell, { color: themeColors.text }]}>Shoulder</Text>
            </View>
          )}

          {activeTab === 'bottoms' && (
            <View style={[styles.tableRow, styles.tableHeaderRow, { borderBottomColor: themeColors.border }]}>
              <Text style={[styles.tableHeadCell, styles.cellCol1, { color: themeColors.text }]}>Size</Text>
              <Text style={[styles.tableHeadCell, { color: themeColors.text }]}>Waist</Text>
              <Text style={[styles.tableHeadCell, { color: themeColors.text }]}>Hip</Text>
              <Text style={[styles.tableHeadCell, { color: themeColors.text }]}>Length</Text>
            </View>
          )}

          {activeTab === 'shoes' && (
            <View style={[styles.tableRow, styles.tableHeaderRow, { borderBottomColor: themeColors.border }]}>
              <Text style={[styles.tableHeadCell, { color: themeColors.text }]}>EUR</Text>
              <Text style={[styles.tableHeadCell, { color: themeColors.text }]}>US</Text>
              <Text style={[styles.tableHeadCell, { color: themeColors.text }]}>UK</Text>
              <Text style={[styles.tableHeadCell, { color: themeColors.text }]}>Feet CM</Text>
            </View>
          )}

          {/* Table Content */}
          {activeTab === 'tops' && topsSizes.map((row, index) => (
            <View 
              key={index} 
              style={[
                styles.tableRow, 
                index < topsSizes.length - 1 && { borderBottomColor: themeColors.border, borderBottomWidth: 0.5 }
              ]}
            >
              <Text style={[styles.tableCell, styles.cellCol1, { color: themeColors.text, fontWeight: '700' }]}>{row.size}</Text>
              <Text style={[styles.tableCell, { color: themeColors.icon }]}>{row.chest}</Text>
              <Text style={[styles.tableCell, { color: themeColors.icon }]}>{row.waist}</Text>
              <Text style={[styles.tableCell, { color: themeColors.icon }]}>{row.shoulder}</Text>
            </View>
          ))}

          {activeTab === 'bottoms' && bottomsSizes.map((row, index) => (
            <View 
              key={index} 
              style={[
                styles.tableRow, 
                index < bottomsSizes.length - 1 && { borderBottomColor: themeColors.border, borderBottomWidth: 0.5 }
              ]}
            >
              <Text style={[styles.tableCell, styles.cellCol1, { color: themeColors.text, fontWeight: '700' }]}>{row.size}</Text>
              <Text style={[styles.tableCell, { color: themeColors.icon }]}>{row.waist}</Text>
              <Text style={[styles.tableCell, { color: themeColors.icon }]}>{row.hip}</Text>
              <Text style={[styles.tableCell, { color: themeColors.icon }]}>{row.length}</Text>
            </View>
          ))}

          {activeTab === 'shoes' && shoeSizes.map((row, index) => (
            <View 
              key={index} 
              style={[
                styles.tableRow, 
                index < shoeSizes.length - 1 && { borderBottomColor: themeColors.border, borderBottomWidth: 0.5 }
              ]}
            >
              <Text style={[styles.tableCell, { color: themeColors.text, fontWeight: '700' }]}>{row.eur}</Text>
              <Text style={[styles.tableCell, { color: themeColors.icon }]}>{row.us}</Text>
              <Text style={[styles.tableCell, { color: themeColors.icon }]}>{row.uk}</Text>
              <Text style={[styles.tableCell, { color: themeColors.icon }]}>{row.cm}</Text>
            </View>
          ))}
        </View>

        {/* Measuring Guide narrative */}
        <Text style={[styles.sectionHeading, { color: themeColors.text, marginTop: 25 }]}>How to Measure</Text>
        
        <View style={styles.measureList}>
          <View style={[styles.measureCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <Ionicons name="resize-outline" size={20} color={themeColors.tint} />
            <View style={styles.measureContent}>
              <Text style={[styles.measureTitle, { color: themeColors.text }]}>Chest / Bust</Text>
              <Text style={[styles.measureDesc, { color: themeColors.icon }]}>
                Wrap the tape measure around the fullest part of your chest, keeping the tape level parallel to the floor.
              </Text>
            </View>
          </View>

          <View style={[styles.measureCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <Ionicons name="analytics-outline" size={20} color={themeColors.tint} />
            <View style={styles.measureContent}>
              <Text style={[styles.measureTitle, { color: themeColors.text }]}>Waist</Text>
              <Text style={[styles.measureDesc, { color: themeColors.icon }]}>
                Measure around your natural waistline (usually where your torso bends side to side), keeping tape slightly loose.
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
  tabsRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  scrollContent: {
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  sectionHeading: {
    fontSize: 14.5,
    fontWeight: '800',
    marginBottom: 15,
  },
  table: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  tableHeaderRow: {
    borderBottomWidth: 1,
  },
  tableHeadCell: {
    flex: 1,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  tableCell: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '500',
  },
  cellCol1: {
    flex: 1.2,
  },
  measureList: {
    gap: 12,
  },
  measureCard: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 12,
    alignItems: 'flex-start',
  },
  measureContent: {
    flex: 1,
  },
  measureTitle: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  measureDesc: {
    fontSize: 11.5,
    lineHeight: 16,
    marginTop: 4,
  },
});
