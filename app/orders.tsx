import { StyleSheet, Text, View, FlatList, Pressable, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { mockOrders } from "@/constants/mockData";

export default function OrdersScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.container, { paddingTop: topPadding + 8 }]}>
      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Orders</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={mockOrders}
        keyExtractor={(item) => item.id}
        scrollEnabled={!!mockOrders.length}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Text style={styles.orderId}>{item.id}</Text>
              <View style={[styles.statusBadge, item.status === "Delivered" ? styles.statusDelivered : styles.statusTransit]}>
                <Text style={[styles.statusText, item.status === "Delivered" ? { color: Colors.successLight } : { color: Colors.warning }]}>{item.status}</Text>
              </View>
            </View>
            <Text style={styles.orderItems}>{item.items}</Text>
            <View style={styles.orderFooter}>
              <Text style={styles.orderDate}>{item.date}</Text>
              <Text style={styles.orderTotal}>₹{item.total.toLocaleString()}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, marginBottom: 16 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surface, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 18, fontFamily: "Inter_700Bold", color: Colors.text },
  list: { paddingHorizontal: 20, gap: 12, paddingBottom: 40 },
  orderCard: { backgroundColor: Colors.surface, borderRadius: 14, padding: 16, gap: 8, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  orderHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  orderId: { fontSize: 14, fontFamily: "Inter_700Bold", color: Colors.text },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  statusDelivered: { backgroundColor: "#E8F5E9" },
  statusTransit: { backgroundColor: "#FEF9E7" },
  statusText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  orderItems: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  orderFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  orderDate: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textTertiary },
  orderTotal: { fontSize: 15, fontFamily: "Inter_700Bold", color: Colors.primary },
});
