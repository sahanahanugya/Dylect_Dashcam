import { useMemo } from "react";
import { StyleSheet, Text, View, ScrollView, FlatList, Pressable, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { products } from "@/constants/mockData";
import { ProductCard } from "@/components/ProductCard";

export default function StoreScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const featured = useMemo(() => products.filter((p) => p.category === "featured"), []);
  const accessories = useMemo(() => products.filter((p) => p.category === "accessories"), []);
  const newLaunches = useMemo(() => products.filter((p) => p.category === "new"), []);

  const renderSection = (title: string, data: typeof products) => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <Pressable style={({ pressed }) => [pressed && { opacity: 0.7 }]}>
          <Text style={styles.seeAll}>See All</Text>
        </Pressable>
      </View>
      <FlatList
        data={data}
        horizontal
        showsHorizontalScrollIndicator={false}
        scrollEnabled={!!data.length}
        contentContainerStyle={styles.productList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            name={item.name}
            price={item.price}
            rating={item.rating}
            showAddToCart
          />
        )}
      />
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingTop: topPadding + 12 }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Store</Text>
          <Text style={styles.subtitle}>Official Dylect accessories</Text>
        </View>
        <Pressable style={({ pressed }) => [styles.cartBtn, pressed && { opacity: 0.7 }]}>
          <Ionicons name="cart-outline" size={22} color={Colors.text} />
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
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingLeft: 0,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    color: Colors.text,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
    marginTop: 2,
  },
  cartBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    color: Colors.text,
  },
  seeAll: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    color: Colors.primaryLight,
  },
  productList: {
    paddingHorizontal: 20,
    gap: 12,
  },
});
