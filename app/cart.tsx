import { StyleSheet, Text, View, FlatList, Pressable, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { useCart } from "@/contexts/CartContext";

export default function CartScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const bottomPadding = Platform.OS === "web" ? 34 : insets.bottom;
  const { items, removeItem, clearCart } = useCart();
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <View style={[styles.container, { paddingTop: topPadding + 8 }]}>
      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Cart</Text>
        {items.length > 0 ? (
          <Pressable style={({ pressed }) => [pressed && { opacity: 0.7 }]} onPress={clearCart}>
            <Text style={styles.clearText}>Clear</Text>
          </Pressable>
        ) : <View style={{ width: 40 }} />}
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        scrollEnabled={!!items.length}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            <View style={styles.itemIcon}>
              <Ionicons name="cube-outline" size={24} color={Colors.primary} />
            </View>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>₹{item.price.toLocaleString()} × {item.qty}</Text>
            </View>
            <Pressable style={({ pressed }) => [pressed && { opacity: 0.7 }]} onPress={() => removeItem(item.id)}>
              <Ionicons name="trash-outline" size={20} color={Colors.accent} />
            </Pressable>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="cart-outline" size={48} color={Colors.textTertiary} />
            <Text style={styles.emptyText}>Your cart is empty</Text>
          </View>
        }
      />

      {items.length > 0 && (
        <View style={[styles.bottomBar, { paddingBottom: bottomPadding + 12 }]}>
          <View>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>₹{total.toLocaleString()}</Text>
          </View>
          <Pressable style={({ pressed }) => [styles.checkoutBtn, pressed && { opacity: 0.9 }]}>
            <Text style={styles.checkoutText}>Checkout</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, marginBottom: 16 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surface, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 18, fontFamily: "Inter_700Bold", color: Colors.text },
  clearText: { fontSize: 14, fontFamily: "Inter_500Medium", color: Colors.accent },
  list: { paddingHorizontal: 20, gap: 10, paddingBottom: 120 },
  cartItem: { flexDirection: "row", alignItems: "center", backgroundColor: Colors.surface, borderRadius: 14, padding: 14, gap: 12, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  itemIcon: { width: 48, height: 48, borderRadius: 12, backgroundColor: Colors.surfaceSecondary, alignItems: "center", justifyContent: "center" },
  itemInfo: { flex: 1, gap: 2 },
  itemName: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text },
  itemPrice: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  empty: { alignItems: "center", justifyContent: "center", paddingTop: 80, gap: 12 },
  emptyText: { fontSize: 15, fontFamily: "Inter_500Medium", color: Colors.textTertiary },
  bottomBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingTop: 12, backgroundColor: Colors.surface, borderTopWidth: 1, borderTopColor: Colors.borderLight },
  totalLabel: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  totalValue: { fontSize: 20, fontFamily: "Inter_700Bold", color: Colors.primary },
  checkoutBtn: { backgroundColor: Colors.primary, paddingHorizontal: 32, paddingVertical: 14, borderRadius: 12 },
  checkoutText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: "#fff" },
});
