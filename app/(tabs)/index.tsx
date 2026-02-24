import { StyleSheet, Text, View, ScrollView, Pressable, FlatList, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "@/constants/colors";
import { dylectProducts } from "@/constants/mockData";
import { useDevice } from "@/contexts/DeviceContext";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const { connectionState, lastSynced, deviceName } = useDevice();
  const isConnected = connectionState === "connected" || connectionState === "weak_signal";

  const statusConfig = {
    not_connected: { label: "Not Connected", color: Colors.accent, dotColor: Colors.accent },
    connecting: { label: "Connecting...", color: Colors.warning, dotColor: Colors.warning },
    connected: { label: "Connected", color: Colors.successLight, dotColor: Colors.successLight },
    weak_signal: { label: "Weak Signal", color: Colors.warning, dotColor: Colors.warning },
  };
  const status = statusConfig[connectionState];

  return (
    <ScrollView style={styles.container} contentContainerStyle={[styles.content, { paddingTop: topPadding + 12 }]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hi, Alex</Text>
          <Text style={styles.subtitle}>Dylect Dashcam</Text>
        </View>
        <Pressable style={({ pressed }) => [styles.bellBtn, pressed && { opacity: 0.7 }]} onPress={() => router.push("/notifications")}>
          <Ionicons name="notifications-outline" size={22} color={Colors.text} />
          <View style={styles.notifDot} />
        </Pressable>
      </View>

      <LinearGradient colors={[Colors.primary, Colors.primaryLight]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.heroCard}>
        <View style={styles.heroTop}>
          <View style={styles.heroIconWrap}><Ionicons name="videocam" size={28} color={Colors.surface} /></View>
          <View style={[styles.statusBadge]}>
            <View style={[styles.statusDot, { backgroundColor: status.dotColor }]} />
            <Text style={styles.statusText}>{status.label}</Text>
          </View>
        </View>
        {isConnected ? (
          <>
            <Text style={styles.heroTitle}>{deviceName || "Dylect Dashcam"}</Text>
            <Text style={styles.heroSubtext}>Your dashcam is online and recording</Text>
            <Pressable style={({ pressed }) => [styles.linkBtn, pressed && { opacity: 0.9 }]} onPress={() => router.push("/live-view")}>
              <Ionicons name="play-circle" size={18} color={Colors.primary} />
              <Text style={styles.linkBtnText}>Open Live View</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={styles.heroTitle}>Connect Your Dashcam</Text>
            <Text style={styles.heroSubtext}>Link your Dylect dashcam to sync recordings and manage settings</Text>
            <Pressable style={({ pressed }) => [styles.linkBtn, pressed && { opacity: 0.9 }]} onPress={() => router.push("/link-device")}>
              <Ionicons name="link" size={18} color={Colors.primary} />
              <Text style={styles.linkBtnText}>Link Device</Text>
            </Pressable>
          </>
        )}
        <Text style={styles.syncText}>Last synced: {lastSynced || "Never"}</Text>
      </LinearGradient>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Other Dylect Products</Text>
        <Pressable style={({ pressed }) => [pressed && { opacity: 0.7 }]} onPress={() => router.push("/(tabs)/store")}>
          <Text style={styles.seeAll}>See All</Text>
        </Pressable>
      </View>

      <FlatList
        data={dylectProducts}
        horizontal
        showsHorizontalScrollIndicator={false}
        scrollEnabled={!!dylectProducts.length}
        contentContainerStyle={styles.productList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.productItem, pressed && { opacity: 0.9, transform: [{ scale: 0.97 }] }]}
            onPress={() => router.push("/(tabs)/store")}
          >
            <View style={styles.productIcon}>
              <Ionicons name={item.icon} size={28} color={Colors.primary} />
            </View>
            <Text style={styles.productName}>{item.name}</Text>
            <View style={styles.viewDetailsBtn}>
              <Text style={styles.viewDetailsText}>View Details</Text>
              <Ionicons name="chevron-forward" size={14} color={Colors.primary} />
            </View>
          </Pressable>
        )}
      />

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
      </View>

      <View style={styles.quickActions}>
        <Pressable style={({ pressed }) => [styles.quickItem, pressed && { opacity: 0.8 }]} onPress={() => isConnected ? router.push("/live-view") : router.push("/link-device")}>
          <View style={[styles.quickIcon, { backgroundColor: "#E8EDF5" }]}>
            <Ionicons name="play-circle" size={22} color={Colors.primary} />
          </View>
          <Text style={styles.quickLabel}>Live View</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.quickItem, pressed && { opacity: 0.8 }]} onPress={() => router.push("/feature/emergency")}>
          <View style={[styles.quickIcon, { backgroundColor: "#FEE2E2" }]}>
            <Ionicons name="warning" size={22} color={Colors.accent} />
          </View>
          <Text style={styles.quickLabel}>Emergency</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.quickItem, pressed && { opacity: 0.8 }]} onPress={() => router.push("/feature/firmware")}>
          <View style={[styles.quickIcon, { backgroundColor: "#E8F5E9" }]}>
            <Ionicons name="cloud-download" size={22} color={Colors.successLight} />
          </View>
          <Text style={styles.quickLabel}>Updates</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.quickItem, pressed && { opacity: 0.8 }]} onPress={() => router.push("/settings")}>
          <View style={[styles.quickIcon, { backgroundColor: "#FEF9E7" }]}>
            <Ionicons name="settings" size={22} color={Colors.warning} />
          </View>
          <Text style={styles.quickLabel}>Settings</Text>
        </Pressable>
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { paddingHorizontal: 20 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  greeting: { fontSize: 24, fontFamily: "Inter_700Bold", color: Colors.text },
  subtitle: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary, marginTop: 2 },
  bellBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.surface, alignItems: "center", justifyContent: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  notifDot: { position: "absolute", top: 10, right: 11, width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.accent, borderWidth: 1.5, borderColor: Colors.surface },
  heroCard: { borderRadius: 20, padding: 24, marginBottom: 24 },
  heroTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  heroIconWrap: { width: 52, height: 52, borderRadius: 16, backgroundColor: "rgba(255,255,255,0.15)", alignItems: "center", justifyContent: "center" },
  statusBadge: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "rgba(255,255,255,0.15)", paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  statusText: { fontSize: 12, fontFamily: "Inter_500Medium", color: Colors.surface },
  heroTitle: { fontSize: 22, fontFamily: "Inter_700Bold", color: Colors.surface, marginBottom: 6 },
  heroSubtext: { fontSize: 13, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.7)", lineHeight: 18, marginBottom: 18 },
  linkBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, backgroundColor: Colors.surface, paddingVertical: 12, borderRadius: 12, marginBottom: 12 },
  linkBtnText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.primary },
  syncText: { fontSize: 11, fontFamily: "Inter_400Regular", color: "rgba(255,255,255,0.5)", textAlign: "center" },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
  sectionTitle: { fontSize: 17, fontFamily: "Inter_700Bold", color: Colors.text },
  seeAll: { fontSize: 13, fontFamily: "Inter_500Medium", color: Colors.primaryLight },
  productList: { gap: 12, paddingBottom: 24 },
  productItem: { width: 150, backgroundColor: Colors.surface, borderRadius: 16, padding: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6, elevation: 2, gap: 10 },
  productIcon: { width: 52, height: 52, borderRadius: 14, backgroundColor: Colors.surfaceSecondary, alignItems: "center", justifyContent: "center" },
  productName: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text },
  viewDetailsBtn: { flexDirection: "row", alignItems: "center", gap: 2 },
  viewDetailsText: { fontSize: 12, fontFamily: "Inter_500Medium", color: Colors.primary },
  quickActions: { flexDirection: "row", justifyContent: "space-between", gap: 10 },
  quickItem: { flex: 1, alignItems: "center", gap: 8, backgroundColor: Colors.surface, borderRadius: 14, paddingVertical: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  quickIcon: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  quickLabel: { fontSize: 11, fontFamily: "Inter_500Medium", color: Colors.textSecondary },
});
