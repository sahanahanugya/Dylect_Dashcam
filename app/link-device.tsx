import { useState, useEffect } from "react";
import { StyleSheet, Text, View, Pressable, Platform, ActivityIndicator, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { mockDevices } from "@/constants/mockData";
import { useDevice } from "@/contexts/DeviceContext";

type Phase = "scanning" | "devices" | "pairing" | "success";

export default function LinkDeviceScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const { connectDevice, connectionState } = useDevice();
  const [phase, setPhase] = useState<Phase>("scanning");
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);

  useEffect(() => {
    if (phase === "scanning") {
      const timer = setTimeout(() => setPhase("devices"), 2500);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  const handleSelectDevice = async (device: typeof mockDevices[0]) => {
    setSelectedDevice(device.name);
    setPhase("pairing");
    await connectDevice(device.name);
    setPhase("success");
  };

  return (
    <View style={[styles.container, { paddingTop: topPadding + 8 }]}>
      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Link Device</Text>
        <View style={{ width: 40 }} />
      </View>

      {phase === "scanning" && (
        <View style={styles.center}>
          <View style={styles.scanCircle}>
            <ActivityIndicator size="large" color={Colors.primary} />
          </View>
          <Text style={styles.phaseTitle}>Scanning for Devices</Text>
          <Text style={styles.phaseSubtext}>Make sure your Dylect dashcam is powered on and nearby</Text>
        </View>
      )}

      {phase === "devices" && (
        <View style={styles.devicesSection}>
          <Text style={styles.phaseTitle}>Devices Found</Text>
          <Text style={styles.phaseSubtext}>{mockDevices.length} Dylect devices nearby</Text>
          <FlatList
            data={mockDevices}
            scrollEnabled={!!mockDevices.length}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.deviceList}
            renderItem={({ item }) => (
              <Pressable
                style={({ pressed }) => [styles.deviceCard, pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] }]}
                onPress={() => handleSelectDevice(item)}
              >
                <View style={styles.deviceIcon}>
                  <Ionicons name="videocam" size={24} color={Colors.primary} />
                </View>
                <View style={styles.deviceInfo}>
                  <Text style={styles.deviceName}>{item.name}</Text>
                  <Text style={styles.deviceModel}>{item.model}</Text>
                </View>
                <View style={[styles.signalBadge, item.signal === "weak" && styles.signalWeak, item.signal === "medium" && styles.signalMedium]}>
                  <Ionicons name="wifi" size={14} color={item.signal === "strong" ? Colors.successLight : item.signal === "medium" ? Colors.warning : Colors.accent} />
                  <Text style={[styles.signalText, { color: item.signal === "strong" ? Colors.successLight : item.signal === "medium" ? Colors.warning : Colors.accent }]}>{item.signal}</Text>
                </View>
              </Pressable>
            )}
          />
          <Pressable style={({ pressed }) => [styles.rescanBtn, pressed && { opacity: 0.8 }]} onPress={() => setPhase("scanning")}>
            <Ionicons name="refresh" size={18} color={Colors.primary} />
            <Text style={styles.rescanText}>Scan Again</Text>
          </Pressable>
        </View>
      )}

      {phase === "pairing" && (
        <View style={styles.center}>
          <View style={styles.scanCircle}>
            <ActivityIndicator size="large" color={Colors.primary} />
          </View>
          <Text style={styles.phaseTitle}>Pairing with {selectedDevice}</Text>
          <Text style={styles.phaseSubtext}>Establishing secure connection...</Text>
        </View>
      )}

      {phase === "success" && (
        <View style={styles.center}>
          <View style={styles.successCircle}>
            <Ionicons name="checkmark-circle" size={64} color={Colors.successLight} />
          </View>
          <Text style={styles.phaseTitle}>Connected!</Text>
          <Text style={styles.phaseSubtext}>{selectedDevice} is now linked to your app</Text>
          <Pressable style={({ pressed }) => [styles.doneBtn, pressed && { opacity: 0.9 }]} onPress={() => router.back()}>
            <Text style={styles.doneBtnText}>Back to Home</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, marginBottom: 24 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surface, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 18, fontFamily: "Inter_700Bold", color: Colors.text },
  center: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 40 },
  scanCircle: { width: 120, height: 120, borderRadius: 60, backgroundColor: Colors.surfaceSecondary, alignItems: "center", justifyContent: "center", marginBottom: 24 },
  successCircle: { width: 120, height: 120, borderRadius: 60, backgroundColor: "#E8F5E9", alignItems: "center", justifyContent: "center", marginBottom: 24 },
  phaseTitle: { fontSize: 22, fontFamily: "Inter_700Bold", color: Colors.text, textAlign: "center", marginBottom: 8 },
  phaseSubtext: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary, textAlign: "center", lineHeight: 20 },
  devicesSection: { flex: 1, paddingHorizontal: 20 },
  deviceList: { gap: 12, marginTop: 20 },
  deviceCard: { flexDirection: "row", alignItems: "center", backgroundColor: Colors.surface, borderRadius: 16, padding: 16, gap: 14, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  deviceIcon: { width: 48, height: 48, borderRadius: 14, backgroundColor: Colors.surfaceSecondary, alignItems: "center", justifyContent: "center" },
  deviceInfo: { flex: 1, gap: 2 },
  deviceName: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.text },
  deviceModel: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  signalBadge: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: "#E8F5E9", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  signalWeak: { backgroundColor: "#FEE2E2" },
  signalMedium: { backgroundColor: "#FEF9E7" },
  signalText: { fontSize: 11, fontFamily: "Inter_500Medium", textTransform: "capitalize" },
  rescanBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 14, marginTop: 16 },
  rescanText: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.primary },
  doneBtn: { backgroundColor: Colors.primary, paddingHorizontal: 32, paddingVertical: 14, borderRadius: 12, marginTop: 24 },
  doneBtnText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.surface },
});
