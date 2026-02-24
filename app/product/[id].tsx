import { StyleSheet, Text, View, ScrollView, Pressable, Platform, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { products } from "@/constants/mockData";
import { useCart } from "@/contexts/CartContext";
import { useTranslation } from "@/contexts/LanguageContext";

export default function ProductDetailScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const bottomPadding = Platform.OS === "web" ? 34 : insets.bottom;
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const { addItem } = useCart();
  const { t } = useTranslation();

  if (!product) {
    return (
      <View style={[styles.container, { paddingTop: topPadding + 8 }]}>
        <View style={styles.header}>
          <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color={Colors.text} />
          </Pressable>
        </View>
        <View style={styles.emptyCenter}>
          <Text style={styles.emptyText}>Product not found</Text>
        </View>
      </View>
    );
  }

  const handleAddToCart = () => {
    addItem({ id: product.id, name: product.name, price: product.price });
  };

  const discountPercent = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  return (
    <View style={[styles.container, { paddingTop: topPadding + 8 }]}>
      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>{t("store_product_details")}</Text>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.push("/cart")}>
          <Ionicons name="cart-outline" size={22} color={Colors.text} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {product.image ? (
          <Image source={{ uri: product.image }} style={styles.productImage} resizeMode="cover" />
        ) : (
          <View style={styles.imageBox}>
            <Ionicons name="cube-outline" size={64} color={Colors.textTertiary} />
            <Text style={styles.imageLabel}>{product.name}</Text>
          </View>
        )}

        {discountPercent > 0 && (
          <View style={styles.discountBanner}>
            <Ionicons name="pricetag" size={16} color={Colors.accent} />
            <Text style={styles.discountBannerText}>{discountPercent}% OFF - Save ₹{((product.originalPrice || 0) - product.price).toLocaleString()}</Text>
          </View>
        )}

        <View style={styles.infoSection}>
          <Text style={styles.productName}>{product.name}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>₹{product.price.toLocaleString()}</Text>
            {product.originalPrice && (
              <Text style={styles.originalPrice}>₹{product.originalPrice.toLocaleString()}</Text>
            )}
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={14} color={Colors.warning} />
              <Text style={styles.ratingText}>{product.rating}</Text>
            </View>
          </View>
          <Text style={styles.description}>{product.description}</Text>
        </View>

        <View style={styles.specsSection}>
          <Text style={styles.specsTitle}>{t("store_specifications")}</Text>
          {product.specs.map((spec, i) => (
            <View key={i} style={styles.specRow}>
              <Ionicons name="checkmark-circle" size={16} color={Colors.successLight} />
              <Text style={styles.specText}>{spec}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: bottomPadding + 12 }]}>
        <View style={styles.bottomPrice}>
          <Text style={styles.bottomPriceLabel}>{t("store_price")}</Text>
          <Text style={styles.bottomPriceValue}>₹{product.price.toLocaleString()}</Text>
        </View>
        <Pressable style={({ pressed }) => [styles.addCartBtn, pressed && { opacity: 0.9 }]} onPress={handleAddToCart}>
          <Ionicons name="cart" size={18} color="#fff" />
          <Text style={styles.addCartText}>{t("store_add_to_cart")}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, marginBottom: 8 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surface, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 17, fontFamily: "Inter_700Bold", color: Colors.text },
  emptyCenter: { flex: 1, alignItems: "center", justifyContent: "center" },
  emptyText: { fontSize: 15, fontFamily: "Inter_500Medium", color: Colors.textTertiary },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 120 },
  productImage: { height: 260, borderRadius: 20, width: "100%", backgroundColor: Colors.surfaceSecondary, marginBottom: 16 },
  imageBox: { height: 220, backgroundColor: Colors.surfaceSecondary, borderRadius: 20, alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 16 },
  imageLabel: { fontSize: 14, fontFamily: "Inter_500Medium", color: Colors.textTertiary },
  discountBanner: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#FEE2E2", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, marginBottom: 16 },
  discountBannerText: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.accent },
  infoSection: { gap: 10, marginBottom: 24 },
  productName: { fontSize: 22, fontFamily: "Inter_700Bold", color: Colors.text },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  price: { fontSize: 24, fontFamily: "Inter_700Bold", color: Colors.primary },
  originalPrice: { fontSize: 16, fontFamily: "Inter_400Regular", color: Colors.textTertiary, textDecorationLine: "line-through" },
  ratingBadge: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: "#FEF9E7", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  ratingText: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: Colors.text },
  description: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary, lineHeight: 22 },
  specsSection: { backgroundColor: Colors.surface, borderRadius: 16, padding: 16, gap: 12 },
  specsTitle: { fontSize: 16, fontFamily: "Inter_700Bold", color: Colors.text },
  specRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  specText: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.text },
  bottomBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingTop: 12, backgroundColor: Colors.surface, borderTopWidth: 1, borderTopColor: Colors.borderLight },
  bottomPrice: { gap: 2 },
  bottomPriceLabel: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  bottomPriceValue: { fontSize: 20, fontFamily: "Inter_700Bold", color: Colors.primary },
  addCartBtn: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: Colors.primary, paddingHorizontal: 24, paddingVertical: 14, borderRadius: 12 },
  addCartText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: "#fff" },
});
