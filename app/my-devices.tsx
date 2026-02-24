import { StyleSheet, Text, View, Pressable, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { useDevice } from "@/contexts/DeviceContext";

export default function MyDevicesScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const { connectionState, deviceName, lastSynced } = useDevice();

  return (
    <View style={[styles.container, { paddingTop: topPadding + 8 }]}>
      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>My Devices</Text>
        <View style={{ width: 40 }} />
      </View>

      {connectionState === "connected" && deviceName ? (
        <View style={styles.deviceCard}>
          <View style={styles.deviceIcon}><Ionicons name="videocam" size={28} color={Colors.primary} /></View>
          <View style={styles.deviceInfo}>
            <Text style={styles.deviceName}>{deviceName}</Text>
            <View style={styles.statusRow}>
              <View style={[styles.statusDot, { backgroundColor: Colors.successLight }]} />
              <Text style={styles.statusText}>Connected</Text>
            </View>
            {lastSynced && <Text style={styles.syncText}>Last synced: {lastSynced}</Text>}
          </View>
          <Pressable style={({ pressed }) => [styles.settingsBtn, pressed && { opacity: 0.7 }]} onPress={() => router.push("/settings")}>
            <Ionicons name="settings-outline" size={20} color={Colors.primary} />
          </Pressable>
        </View>
      ) : (
        <View style={styles.empty}>
          <Ionicons name="phone-portrait-outline" size={48} color={Colors.textTertiary} />
          <Text style={styles.emptyTitle}>No devices linked</Text>
          <Text style={styles.emptySubtext}>Link your Dylect dashcam to get started</Text>
          <Pressable style={({ pressed }) => [styles.linkBtn, pressed && { opacity: 0.9 }]} onPress={() => router.push("/link-device")}>
            <Ionicons name="link" size={16} color="#fff" />
            <Text style={styles.linkBtnText}>Link Device</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, marginBottom: 20 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surface, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 18, fontFamily: "Inter_700Bold", color: Colors.text },
  deviceCard: { flexDirection: "row", alignItems: "center", marginHorizontal: 20, backgroundColor: Colors.surface, borderRadius: 16, padding: 16, gap: 14, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  deviceIcon: { width: 52, height: 52, borderRadius: 14, backgroundColor: Colors.surfaceSecondary, alignItems: "center", justifyContent: "center" },
  deviceInfo: { flex: 1, gap: 4 },
  deviceName: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: Colors.text },
  statusRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  statusText: { fontSize: 12, fontFamily: "Inter_500Medium", color: Colors.successLight },
  syncText: { fontSize: 11, fontFamily: "Inter_400Regular", color: Colors.textTertiary },
  settingsBtn: { width: 40, height: 40, borderRadius: 10, backgroundColor: Colors.surfaceSecondary, alignItems: "center", justifyContent: "center" },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 40, gap: 8 },
  emptyTitle: { fontSize: 18, fontFamily: "Inter_700Bold", color: Colors.text },
  emptySubtext: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary, textAlign: "center" },
  linkBtn: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: Colors.primary, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 12, marginTop: 12 },
  linkBtnText: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: "#fff" },
});
