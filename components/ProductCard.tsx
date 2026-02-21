import { StyleSheet, Text, View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "@/constants/colors";

interface ProductCardProps {
  name: string;
  price?: number;
  rating?: number;
  showAddToCart?: boolean;
  onPress?: () => void;
}

export function ProductCard({ name, price, rating, showAddToCart, onPress }: ProductCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] }]}
      onPress={onPress}
    >
      <View style={styles.imagePlaceholder}>
        <Ionicons name="cube-outline" size={32} color={Colors.textTertiary} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>{name}</Text>
        {price !== undefined && (
          <Text style={styles.price}>₹{price.toLocaleString()}</Text>
        )}
        {rating !== undefined && (
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={12} color={Colors.warning} />
            <Text style={styles.ratingText}>{rating}</Text>
          </View>
        )}
        {showAddToCart && (
          <Pressable
            style={({ pressed }) => [styles.cartBtn, pressed && { opacity: 0.8 }]}
            onPress={onPress}
          >
            <Ionicons name="cart-outline" size={14} color={Colors.surface} />
            <Text style={styles.cartBtnText}>Add</Text>
          </Pressable>
        )}
        {!showAddToCart && !price && (
          <Pressable style={({ pressed }) => [styles.viewBtn, pressed && { opacity: 0.8 }]}>
            <Text style={styles.viewBtnText}>View Details</Text>
          </Pressable>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    width: 156,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  imagePlaceholder: {
    height: 110,
    backgroundColor: Colors.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    padding: 12,
    gap: 4,
  },
  name: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: Colors.text,
    lineHeight: 18,
  },
  price: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    color: Colors.primary,
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  ratingText: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    color: Colors.textSecondary,
  },
  cartBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    backgroundColor: Colors.primary,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 6,
  },
  cartBtnText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    color: Colors.surface,
  },
  viewBtn: {
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: "center",
    marginTop: 6,
  },
  viewBtnText: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    color: Colors.primary,
  },
});
