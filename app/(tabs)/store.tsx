import { useMemo } from "react";
import { StyleSheet, Text, View, ScrollView, FlatList, Pressable, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { products } from "@/constants/mockData";
import { useCart } from "@/contexts/CartContext";

export default function StoreScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const { count, addItem } = useCart();

  const featured = useMemo(() => products.filter((p) => p.category === "featured"), []);
  const accessories = useMemo(() => products.filter((p) => p.category === "accessories"), []);
  const newLaunches = useMemo(() => products.filter((p) => p.category === "new"), []);

  const renderSection = (title: string, data: typeof products) => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      <FlatList
        data={data}
        horizontal
        showsHorizontalScrollIndicator={false}
        scrollEnabled={!!data.length}
        contentContainerStyle={styles.productList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.productCard, pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] }]}
            onPress={() => router.push({ pathname: "/product/[id]", params: { id: item.id } })}
          >
            <View style={styles.imagePlaceholder}>
              <Ionicons name="cube-outline" size={32} color={Colors.textTertiary} />
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardName} numberOfLines={2}>{item.name}</Text>
              <Text style={styles.cardPrice}>₹{item.price.toLocaleString()}</Text>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={12} color={Colors.warning} />
                <Text style={styles.ratingText}>{item.rating}</Text>
              </View>
              <Pressable
                style={({ pressed }) => [styles.addBtn, pressed && { opacity: 0.8 }]}
                onPress={(e) => { e.stopPropagation(); addItem({ id: item.id, name: item.name, price: item.price }); }}
              >
                <Ionicons name="cart-outline" size={14} color={Colors.surface} />
                <Text style={styles.addBtnText}>Add</Text>
              </Pressable>
            </View>
          </Pressable>
        )}
      />
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={[styles.content, { paddingTop: topPadding + 12 }]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <View style={styles.brandRow}>
            <View style={styles.brandDot}><Ionicons name="videocam" size={14} color={Colors.surface} /></View>
            <Text style={styles.title}>Dylect Store</Text>
          </View>
          <Text style={styles.subtitle}>Official Dylect accessories</Text>
        </View>
        <Pressable style={({ pressed }) => [styles.cartBtn, pressed && { opacity: 0.7 }]} onPress={() => router.push("/cart")}>
          <Ionicons name="cart-outline" size={22} color={Colors.text} />
          {count > 0 && <View style={styles.cartBadge}><Text style={styles.cartBadgeText}>{count}</Text></View>}
        </Pressable>
      </View>

      {renderSection("Featured Products", featured)}
      {renderSection("Accessories", accessories)}
      {renderSection("New Launches", newLaunches)}

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { paddingLeft: 0 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, marginBottom: 20 },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  brandDot: { width: 24, height: 24, borderRadius: 7, backgroundColor: Colors.primary, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 28, fontFamily: "Inter_700Bold", color: Colors.text },
  subtitle: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary, marginTop: 2 },
  cartBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.surface, alignItems: "center", justifyContent: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  cartBadge: { position: "absolute", top: 6, right: 6, backgroundColor: Colors.accent, borderRadius: 8, minWidth: 16, height: 16, alignItems: "center", justifyContent: "center", paddingHorizontal: 4 },
  cartBadgeText: { fontSize: 10, fontFamily: "Inter_700Bold", color: "#fff" },
  section: { marginBottom: 24 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontFamily: "Inter_700Bold", color: Colors.text },
  productList: { paddingHorizontal: 20, gap: 12 },
  productCard: { backgroundColor: Colors.surface, borderRadius: 16, width: 156, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  imagePlaceholder: { height: 110, backgroundColor: Colors.surfaceSecondary, alignItems: "center", justifyContent: "center" },
  cardInfo: { padding: 12, gap: 4 },
  cardName: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: Colors.text, lineHeight: 18 },
  cardPrice: { fontSize: 15, fontFamily: "Inter_700Bold", color: Colors.primary, marginTop: 2 },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 3 },
  ratingText: { fontSize: 12, fontFamily: "Inter_500Medium", color: Colors.textSecondary },
  addBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 4, backgroundColor: Colors.primary, paddingVertical: 6, borderRadius: 8, marginTop: 6 },
  addBtnText: { fontSize: 12, fontFamily: "Inter_600SemiBold", color: Colors.surface },
});
