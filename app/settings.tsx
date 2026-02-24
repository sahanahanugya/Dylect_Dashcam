import { useState } from "react";
import { StyleSheet, Text, View, ScrollView, Pressable, Platform, Switch, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { useDevice } from "@/contexts/DeviceContext";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const { settings, updateSettings, connectionState, disconnectDevice } = useDevice();
  const [saved, setSaved] = useState(false);

  const showSaved = () => { setSaved(true); setTimeout(() => setSaved(false), 1500); };

  const handleRestart = () => {
    Alert.alert("Restart Device", "This will restart your Dylect dashcam. Continue?", [
      { text: "Cancel", style: "cancel" },
      { text: "Restart", onPress: () => showSaved() },
    ]);
  };

  const handleReset = () => {
    Alert.alert("Reset Device", "This will factory reset your dashcam. All settings will be lost. This action cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      { text: "Reset", style: "destructive", onPress: () => showSaved() },
    ]);
  };

  const handleParkingMode = (v: boolean) => {
    if (v) {
      Alert.alert("Hardwire Kit Required", "To enable Parking Mode, connect the Hardwire Kit. Without it, the dashcam will not receive power when the vehicle is off.", [
        { text: "Cancel", style: "cancel" },
        { text: "Enable Anyway", onPress: () => { updateSettings({ parkingMode: true }); showSaved(); } },
      ]);
    } else {
      updateSettings({ parkingMode: false });
      showSaved();
    }
  };

  return (
    <View style={[styles.container, { paddingTop: topPadding + 8 }]}>
      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.brandHeader}>
          <View style={styles.brandIcon}><Ionicons name="videocam" size={24} color={Colors.surface} /></View>
          <Text style={styles.brandTitle}>Dylect Dashcam</Text>
          <Text style={styles.brandSubtitle}>Device Settings</Text>
        </View>

        <Text style={styles.sectionLabel}>Recording</Text>
        <View style={styles.card}>
          <View style={styles.toggleRow}>
            <View style={styles.toggleInfo}><Text style={styles.toggleLabel}>Parking Mode</Text><Text style={styles.toggleDesc}>Record while vehicle is parked</Text></View>
            <Switch value={settings.parkingMode} onValueChange={handleParkingMode} trackColor={{ true: Colors.primary, false: Colors.surfaceSecondary }} thumbColor="#fff" />
          </View>
          <View style={styles.divider} />
          <View style={styles.toggleRow}>
            <View style={styles.toggleInfo}><Text style={styles.toggleLabel}>Auto Record</Text><Text style={styles.toggleDesc}>Start recording on power-on</Text></View>
            <Switch value={settings.autoRecord} onValueChange={(v) => { updateSettings({ autoRecord: v }); showSaved(); }} trackColor={{ true: Colors.primary, false: Colors.surfaceSecondary }} thumbColor="#fff" />
          </View>
        </View>

        <Text style={styles.sectionLabel}>Safety</Text>
        <View style={styles.card}>
          <Text style={styles.optionTitle}>Impact Sensitivity</Text>
          <View style={styles.optionGroup}>
            {(["Off", "Low", "Medium", "High"] as const).map((opt) => {
              const val = opt.toLowerCase() as any;
              return (
                <Pressable key={opt} style={[styles.optionBtn, settings.impactSensitivity === val && styles.optionBtnActive]} onPress={() => { updateSettings({ impactSensitivity: val }); showSaved(); }}>
                  <Text style={[styles.optionText, settings.impactSensitivity === val && styles.optionTextActive]}>{opt}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Text style={styles.sectionLabel}>Video</Text>
        <View style={styles.card}>
          <Text style={styles.optionTitle}>Video Quality</Text>
          <View style={styles.optionGroup}>
            {(["4K", "2K", "1080p"] as const).map((opt) => (
              <Pressable key={opt} style={[styles.optionBtn, settings.videoQuality === opt && styles.optionBtnActive]} onPress={() => { updateSettings({ videoQuality: opt }); showSaved(); }}>
                <Text style={[styles.optionText, settings.videoQuality === opt && styles.optionTextActive]}>{opt}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <Text style={styles.sectionLabel}>Device</Text>
        <View style={styles.card}>
          <Pressable style={({ pressed }) => [styles.deviceBtn, pressed && { opacity: 0.8 }]} onPress={handleRestart}>
            <Ionicons name="refresh" size={20} color={Colors.primary} />
            <Text style={styles.deviceBtnLabel}>Restart Device</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.textTertiary} />
          </Pressable>
          <View style={styles.divider} />
          <Pressable style={({ pressed }) => [styles.deviceBtn, pressed && { opacity: 0.8 }]} onPress={handleReset}>
            <Ionicons name="nuclear" size={20} color={Colors.accent} />
            <Text style={[styles.deviceBtnLabel, { color: Colors.accent }]}>Factory Reset</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.textTertiary} />
          </Pressable>
          {connectionState === "connected" && (
            <>
              <View style={styles.divider} />
              <Pressable style={({ pressed }) => [styles.deviceBtn, pressed && { opacity: 0.8 }]} onPress={disconnectDevice}>
                <Ionicons name="unlink" size={20} color={Colors.warning} />
                <Text style={[styles.deviceBtnLabel, { color: Colors.warning }]}>Disconnect Device</Text>
                <Ionicons name="chevron-forward" size={18} color={Colors.textTertiary} />
              </Pressable>
            </>
          )}
        </View>
      </ScrollView>

      {saved && (
        <View style={styles.savedToast}>
          <Ionicons name="checkmark-circle" size={18} color={Colors.successLight} />
          <Text style={styles.savedToastText}>Settings saved</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, marginBottom: 8 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surface, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 18, fontFamily: "Inter_700Bold", color: Colors.text },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  brandHeader: { alignItems: "center", marginBottom: 24, gap: 6 },
  brandIcon: { width: 56, height: 56, borderRadius: 16, backgroundColor: Colors.primary, alignItems: "center", justifyContent: "center", marginBottom: 4 },
  brandTitle: { fontSize: 20, fontFamily: "Inter_700Bold", color: Colors.text },
  brandSubtitle: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  sectionLabel: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: Colors.textTertiary, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8, marginTop: 8 },
  card: { backgroundColor: Colors.surface, borderRadius: 14, padding: 16, marginBottom: 12, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  toggleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  toggleInfo: { flex: 1, gap: 2, marginRight: 12 },
  toggleLabel: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.text },
  toggleDesc: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  divider: { height: 1, backgroundColor: Colors.borderLight, marginVertical: 12 },
  optionTitle: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.text, marginBottom: 10 },
  optionGroup: { flexDirection: "row", gap: 8 },
  optionBtn: { flex: 1, paddingVertical: 10, borderRadius: 10, backgroundColor: Colors.surfaceSecondary, alignItems: "center" },
  optionBtnActive: { backgroundColor: Colors.primary },
  optionText: { fontSize: 13, fontFamily: "Inter_500Medium", color: Colors.text },
  optionTextActive: { color: "#fff" },
  deviceBtn: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 4 },
  deviceBtnLabel: { flex: 1, fontSize: 15, fontFamily: "Inter_500Medium", color: Colors.text },
  savedToast: { position: "absolute", bottom: 40, alignSelf: "center", flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: Colors.primary, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  savedToastText: { fontSize: 13, fontFamily: "Inter_500Medium", color: "#fff" },
});
