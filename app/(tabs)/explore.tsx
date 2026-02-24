import { StyleSheet, Text, View, ScrollView, Pressable, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { features } from "@/constants/mockData";

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  return (
    <ScrollView style={styles.container} contentContainerStyle={[styles.content, { paddingTop: topPadding + 12 }]} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Explore</Text>
      <Text style={styles.subtitle}>Discover all features of your dashcam</Text>

      <View style={styles.grid}>
        {features.map((feature) => {
          const isEmergency = feature.id === "emergency";
          return (
            <Pressable
              key={feature.id}
              style={({ pressed }) => [styles.card, pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] }]}
              onPress={() => router.push({ pathname: "/feature/[id]", params: { id: feature.id } })}
            >
              <View style={[styles.iconWrap, isEmergency && styles.iconWrapEmergency]}>
                <Ionicons name={feature.icon} size={22} color={isEmergency ? Colors.accent : Colors.primary} />
              </View>
              <Text style={styles.cardTitle} numberOfLines={1}>{feature.title}</Text>
              <Text style={styles.cardDesc} numberOfLines={2}>{feature.description}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { paddingHorizontal: 20 },
  title: { fontSize: 28, fontFamily: "Inter_700Bold", color: Colors.text, marginBottom: 4 },
  subtitle: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary, marginBottom: 24 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", gap: 14 },
  card: { backgroundColor: Colors.surface, borderRadius: 16, padding: 16, width: "48%", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6, elevation: 2, gap: 8 },
  iconWrap: { width: 44, height: 44, borderRadius: 12, backgroundColor: "#E8EDF5", alignItems: "center", justifyContent: "center" },
  iconWrapEmergency: { backgroundColor: "#FEE2E2" },
  cardTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text },
  cardDesc: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary, lineHeight: 16 },
});
