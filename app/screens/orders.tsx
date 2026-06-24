import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ORDERS, Order } from '@/constants/mockData';

type TabType = 'active' | 'completed' | 'cancelled';

export default function OrdersScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];
  
  const [activeTab, setActiveTab] = useState<TabType>('active');

  const getFilteredOrders = () => {
    switch (activeTab) {
      case 'active':
        return ORDERS.filter(o => o.status === 'Processing' || o.status === 'Shipped');
      case 'completed':
        return ORDERS.filter(o => o.status === 'Delivered');
      case 'cancelled':
        return ORDERS.filter(o => o.status === 'Cancelled');
      default:
        return ORDERS;
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Processing': return '#D4AF37'; // Gold
      case 'Shipped': return '#4682B4';     // Steel Blue
      case 'Delivered': return '#2E8B57';   // Green
      case 'Cancelled': return '#9E0A22';   // Red
      default: return '#7F8C8D';
    }
  };

  const filteredOrders = getFilteredOrders();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>My Orders</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Tabs */}
      <View style={[styles.tabsRow, { borderBottomColor: themeColors.border }]}>
        <TouchableOpacity 
          onPress={() => setActiveTab('active')} 
          style={[styles.tab, activeTab === 'active' && { borderBottomColor: themeColors.tint, borderBottomWidth: 2 }]}
        >
          <Text style={[styles.tabLabel, { color: activeTab === 'active' ? themeColors.tint : themeColors.icon }]}>Active</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={() => setActiveTab('completed')} 
          style={[styles.tab, activeTab === 'completed' && { borderBottomColor: themeColors.tint, borderBottomWidth: 2 }]}
        >
          <Text style={[styles.tabLabel, { color: activeTab === 'completed' ? themeColors.tint : themeColors.icon }]}>Completed</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={() => setActiveTab('cancelled')} 
          style={[styles.tab, activeTab === 'cancelled' && { borderBottomColor: themeColors.tint, borderBottomWidth: 2 }]}
        >
          <Text style={[styles.tabLabel, { color: activeTab === 'cancelled' ? themeColors.tint : themeColors.icon }]}>Cancelled</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {filteredOrders.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={60} color={themeColors.icon} />
            <Text style={[styles.emptyText, { color: themeColors.icon }]}>No orders found</Text>
          </View>
        ) : (
          <View style={styles.ordersList}>
            {filteredOrders.map((order) => (
              <View 
                key={order.id} 
                style={[styles.orderCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
              >
                {/* Card Header */}
                <View style={[styles.cardHeader, { borderBottomColor: themeColors.border }]}>
                  <View>
                    <Text style={[styles.orderNum, { color: themeColors.text }]}>{order.id}</Text>
                    <Text style={[styles.orderDate, { color: themeColors.icon }]}>Placed on {order.date}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) }]}>
                    <Text style={styles.statusBadgeText}>{order.status}</Text>
                  </View>
                </View>

                {/* Card Items */}
                <View style={styles.itemsContainer}>
                  {order.items.map((item, idx) => (
                    <View key={idx} style={styles.itemRow}>
                      <Image source={{ uri: item.image }} style={styles.itemImage} />
                      <View style={styles.itemInfo}>
                        <Text numberOfLines={1} style={[styles.itemName, { color: themeColors.text }]}>{item.productName}</Text>
                        <Text style={[styles.itemMeta, { color: themeColors.icon }]}>Size: {item.size}  |  Qty: {item.quantity}</Text>
                        <Text style={[styles.itemPrice, { color: themeColors.tint }]}>Rp {item.price.toLocaleString('id-ID')}</Text>
                      </View>
                    </View>
                  ))}
                </View>

                {/* Card Footer */}
                <View style={[styles.cardFooter, { borderTopColor: themeColors.border }]}>
                  <View>
                    <Text style={[styles.totalLabel, { color: themeColors.icon }]}>Total Bill</Text>
                    <Text style={[styles.totalPrice, { color: themeColors.tint }]}>Rp {order.total.toLocaleString('id-ID')}</Text>
                  </View>
                  
                  {order.status !== 'Cancelled' && (
                    <TouchableOpacity
                      onPress={() => router.push({ pathname: '/screens/tracking', params: { orderId: order.id } })}
                      style={[styles.trackBtn, { backgroundColor: themeColors.tint }]}
                    >
                      <Text style={styles.trackBtnText}>Track Order</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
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
  emptyContainer: {
    marginTop: 100,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14.5,
    fontWeight: '600',
    marginTop: 12,
  },
  ordersList: {
    gap: 16,
  },
  orderCard: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
  },
  orderNum: {
    fontSize: 14,
    fontWeight: '800',
  },
  orderDate: {
    fontSize: 11.5,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusBadgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  itemsContainer: {
    padding: 14,
    gap: 12,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemImage: {
    width: 50,
    height: 60,
    borderRadius: 6,
    resizeMode: 'cover',
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  itemMeta: {
    fontSize: 11,
    marginVertical: 2,
  },
  itemPrice: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderTopWidth: 1,
  },
  totalLabel: {
    fontSize: 10.5,
    fontWeight: '600',
  },
  totalPrice: {
    fontSize: 15,
    fontWeight: '900',
    marginTop: 2,
  },
  trackBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 18,
  },
  trackBtnText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
