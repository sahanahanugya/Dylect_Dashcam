import { StyleSheet, Text, View, ScrollView, Pressable, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { features } from "@/constants/mockData";
import { useTranslation } from "@/contexts/LanguageContext";

const featureKeyMap: Record<string, { title: string; desc: string }> = {
  adas: { title: "feature_adas", desc: "feature_adas_desc" },
  trips: { title: "feature_trip_insights", desc: "feature_trip_insights_desc" },
  firmware: { title: "feature_firmware", desc: "feature_firmware_desc" },
  storage: { title: "feature_storage", desc: "feature_storage_desc" },
  emergency: { title: "feature_emergency", desc: "feature_emergency_desc" },
  quality: { title: "feature_video_quality", desc: "feature_video_quality_desc" },
};

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const { t } = useTranslation();

  return (
    <ScrollView style={styles.container} contentContainerStyle={[styles.content, { paddingTop: topPadding + 12 }]} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>{t("explore_title")}</Text>
      <Text style={styles.subtitle}>{t("explore_subtitle")}</Text>

      <View style={styles.grid}>
        {features.map((feature) => {
          const isEmergency = feature.id === "emergency";
          const keys = featureKeyMap[feature.id];
          return (
            <Pressable
              key={feature.id}
              style={({ pressed }) => [styles.card, pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] }]}
              onPress={() => router.push({ pathname: "/feature/[id]", params: { id: feature.id } })}
            >
              <View style={[styles.iconWrap, isEmergency && styles.iconWrapEmergency]}>
                <Ionicons name={feature.icon} size={22} color={isEmergency ? Colors.accent : Colors.primary} />
              </View>
              <Text style={styles.cardTitle} numberOfLines={1}>{keys ? t(keys.title) : feature.title}</Text>
              <Text style={styles.cardDesc} numberOfLines={2}>{keys ? t(keys.desc) : feature.description}</Text>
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
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 14 },
  card: { backgroundColor: Colors.surface, borderRadius: 16, padding: 16, width: "47%", flexGrow: 0, flexShrink: 0, flexBasis: "47%", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6, elevation: 2, gap: 8 },
  iconWrap: { width: 44, height: 44, borderRadius: 12, backgroundColor: "#E8EDF5", alignItems: "center", justifyContent: "center" },
  iconWrapEmergency: { backgroundColor: "#FEE2E2" },
  cardTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text },
  cardDesc: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary, lineHeight: 16 },
});
