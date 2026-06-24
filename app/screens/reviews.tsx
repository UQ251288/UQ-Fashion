import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const { width } = Dimensions.get('window');

export default function ReviewsScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];

  const reviews = [
    { name: 'Diana R.', rating: 5, date: '22 Jun 2026', text: 'Absolutely gorgeous fit and quality! The silk feels extremely premium. Worth every single Rupiah. Delivery was surprisingly fast too.' },
    { name: 'Rian K.', rating: 4, date: '18 Jun 2026', text: 'Very nice blazer, the oatmeal color matches everything. Slightly looser than expected, so check the size guide first, but overall very happy.' },
    { name: 'Siti A.', rating: 5, date: '10 Jun 2026', text: 'Bought the kids organic romper for my niece. Its so soft and cute. The stitching is excellent, does not scratch her skin at all.' },
  ];

  const distribution = [
    { stars: 5, percentage: 78 },
    { stars: 4, percentage: 15 },
    { stars: 3, percentage: 5 },
    { stars: 2, percentage: 1 },
    { stars: 1, percentage: 1 },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>Ratings & Reviews</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Rating Summary Card */}
        <View style={[styles.summaryCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <View style={styles.summaryLeft}>
            <Text style={[styles.bigRating, { color: themeColors.text }]}>4.8</Text>
            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Ionicons key={s} name="star" size={16} color="#D4AF37" />
              ))}
            </View>
            <Text style={[styles.totalReviews, { color: themeColors.icon }]}>1,248 reviews</Text>
          </View>

          {/* Bar Chart */}
          <View style={styles.summaryRight}>
            {distribution.map((d) => (
              <View key={d.stars} style={styles.distRow}>
                <Text style={[styles.starNum, { color: themeColors.text }]}>{d.stars}</Text>
                <Ionicons name="star" size={10} color="#D4AF37" style={{ marginRight: 6 }} />
                <View style={[styles.barBg, { backgroundColor: colorScheme === 'dark' ? '#333' : '#E8E4DF' }]}>
                  <View style={[styles.barFill, { width: `${d.percentage}%`, backgroundColor: themeColors.tint }]} />
                </View>
                <Text style={[styles.percentText, { color: themeColors.icon }]}>{d.percentage}%</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Action Write Review */}
        <TouchableOpacity onPress={() => alert('Write review modal')} style={[styles.writeBtn, { borderColor: themeColors.tint }]}>
          <Ionicons name="create-outline" size={18} color={themeColors.tint} />
          <Text style={[styles.writeBtnText, { color: themeColors.tint }]}>Write a Review</Text>
        </TouchableOpacity>

        {/* User Reviews List */}
        <Text style={[styles.listHeading, { color: themeColors.text }]}>Recent Reviews</Text>
        <View style={styles.list}>
          {reviews.map((rev, index) => (
            <View 
              key={index} 
              style={[styles.reviewCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
            >
              <View style={styles.revHeader}>
                <View style={styles.userIconCol}>
                  <View style={[styles.avatar, { backgroundColor: themeColors.tint }]}>
                    <Text style={styles.avatarText}>{rev.name[0]}</Text>
                  </View>
                  <View>
                    <Text style={[styles.userName, { color: themeColors.text }]}>{rev.name}</Text>
                    <Text style={[styles.revDate, { color: themeColors.icon }]}>{rev.date}</Text>
                  </View>
                </View>

                <View style={styles.revStars}>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Ionicons 
                      key={s} 
                      name="star" 
                      size={12} 
                      color={s <= rev.rating ? '#D4AF37' : '#D3D3D3'} 
                    />
                  ))}
                </View>
              </View>

              <Text style={[styles.revText, { color: themeColors.text }]}>{rev.text}</Text>

              <View style={styles.revFooter}>
                <TouchableOpacity style={styles.likeBtn} onPress={() => alert('Liked Review')}>
                  <Ionicons name="thumbs-up-outline" size={14} color={themeColors.icon} />
                  <Text style={[styles.likeText, { color: themeColors.icon }]}>Helpful</Text>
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
  summaryCard: {
    flexDirection: 'row',
    borderRadius: 14,
    borderWidth: 1,
    padding: 15,
  },
  summaryLeft: {
    width: 110,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bigRating: {
    fontSize: 34,
    fontWeight: '900',
  },
  starsRow: {
    flexDirection: 'row',
    marginVertical: 6,
  },
  totalReviews: {
    fontSize: 11,
    fontWeight: '600',
  },
  summaryRight: {
    flex: 1,
    justifyContent: 'center',
    paddingLeft: 10,
  },
  distRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  starNum: {
    fontSize: 10.5,
    fontWeight: '600',
    width: 10,
  },
  barBg: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    marginRight: 8,
  },
  barFill: {
    height: '100%',
    borderRadius: 2,
  },
  percentText: {
    fontSize: 10.5,
    fontWeight: '600',
    width: 30,
    textAlign: 'right',
  },
  writeBtn: {
    flexDirection: 'row',
    height: 44,
    borderWidth: 1,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    gap: 8,
  },
  writeBtnText: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  listHeading: {
    fontSize: 14.5,
    fontWeight: '800',
    marginTop: 25,
    marginBottom: 12,
  },
  list: {
    gap: 12,
  },
  reviewCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
  },
  revHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  userIconCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  userName: {
    fontSize: 13,
    fontWeight: '700',
  },
  revDate: {
    fontSize: 10.5,
    marginTop: 1,
  },
  revStars: {
    flexDirection: 'row',
    gap: 2,
  },
  revText: {
    fontSize: 12.5,
    lineHeight: 18,
    marginTop: 12,
  },
  revFooter: {
    marginTop: 12,
    flexDirection: 'row',
  },
  likeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  likeText: {
    fontSize: 11,
    fontWeight: '600',
  },
});
