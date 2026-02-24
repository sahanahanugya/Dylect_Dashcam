import { useState, useEffect } from "react";
import { StyleSheet, Text, View, ScrollView, Pressable, Platform, Switch } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { useDevice } from "@/contexts/DeviceContext";
import { tripData } from "@/constants/mockData";

function ToggleRow({ label, value, onToggle, description }: { label: string; value: boolean; onToggle: (v: boolean) => void; description?: string }) {
  return (
    <View style={styles.toggleRow}>
      <View style={styles.toggleInfo}>
        <Text style={styles.toggleLabel}>{label}</Text>
        {description && <Text style={styles.toggleDesc}>{description}</Text>}
      </View>
      <Switch value={value} onValueChange={onToggle} trackColor={{ true: Colors.primary, false: Colors.surfaceSecondary }} thumbColor="#fff" />
    </View>
  );
}

function OptionRow({ label, options, selected, onSelect }: { label: string; options: string[]; selected: string; onSelect: (v: string) => void }) {
  return (
    <View style={styles.optionSection}>
      <Text style={styles.optionLabel}>{label}</Text>
      <View style={styles.optionGroup}>
        {options.map((opt) => (
          <Pressable key={opt} style={[styles.optionBtn, selected === opt && styles.optionBtnActive]} onPress={() => onSelect(opt)}>
            <Text style={[styles.optionText, selected === opt && styles.optionTextActive]}>{opt}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export default function FeatureDetailScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const { id } = useLocalSearchParams<{ id: string }>();
  const { settings, updateSettings } = useDevice();
  const [saved, setSaved] = useState(false);

  const showSaved = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  const featureConfig: Record<string, { title: string; icon: keyof typeof Ionicons.glyphMap }> = {
    adas: { title: "ADAS Settings", icon: "shield-checkmark" },
    trips: { title: "Trip Insights", icon: "analytics" },
    firmware: { title: "Firmware Updates", icon: "cloud-download" },
    storage: { title: "Storage Health", icon: "server" },
    emergency: { title: "Emergency Mode", icon: "warning" },
    quality: { title: "Video Quality", icon: "settings" },
  };

  const config = featureConfig[id || ""] || { title: "Feature", icon: "settings" };

  const renderContent = () => {
    switch (id) {
      case "adas":
        return (
          <>
            <ToggleRow label="ADAS Enabled" value={settings.adasEnabled} onToggle={(v) => { updateSettings({ adasEnabled: v }); showSaved(); }} description="Advanced Driver Assistance System" />
            <ToggleRow label="Lane Departure Warning" value={settings.laneDeparture} onToggle={(v) => { updateSettings({ laneDeparture: v }); showSaved(); }} description="Alerts when vehicle drifts from lane" />
            <ToggleRow label="Forward Collision Warning" value={settings.collisionWarning} onToggle={(v) => { updateSettings({ collisionWarning: v }); showSaved(); }} description="Warns about potential frontal collisions" />
          </>
        );
      case "trips":
        return (
          <View style={styles.tripsList}>
            {tripData.map((trip) => (
              <View key={trip.id} style={styles.tripCard}>
                <View style={styles.tripHeader}>
                  <Ionicons name="calendar-outline" size={16} color={Colors.primary} />
                  <Text style={styles.tripDate}>{trip.date}</Text>
                </View>
                <View style={styles.tripStats}>
                  <View style={styles.tripStat}>
                    <Text style={styles.tripStatValue}>{trip.distance}</Text>
                    <Text style={styles.tripStatLabel}>Distance</Text>
                  </View>
                  <View style={styles.tripStat}>
                    <Text style={styles.tripStatValue}>{trip.duration}</Text>
                    <Text style={styles.tripStatLabel}>Duration</Text>
                  </View>
                  <View style={styles.tripStat}>
                    <Text style={styles.tripStatValue}>{trip.avgSpeed}</Text>
                    <Text style={styles.tripStatLabel}>Avg Speed</Text>
                  </View>
                  <View style={styles.tripStat}>
                    <Text style={styles.tripStatValue}>{trip.maxSpeed}</Text>
                    <Text style={styles.tripStatLabel}>Max Speed</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        );
      case "firmware":
        return (
          <View style={styles.firmwareSection}>
            <View style={styles.firmwareCard}>
              <View style={styles.firmwareIcon}>
                <Ionicons name="cloud-download" size={32} color={Colors.primary} />
              </View>
              <Text style={styles.firmwareTitle}>Current Version: 3.1.0</Text>
              <Text style={styles.firmwareSubtext}>Latest Available: 3.2.1</Text>
              <Pressable style={({ pressed }) => [styles.updateBtn, pressed && { opacity: 0.9 }]}>
                <Ionicons name="download" size={16} color="#fff" />
                <Text style={styles.updateBtnText}>Update Firmware</Text>
              </Pressable>
            </View>
            <View style={styles.changelogCard}>
              <Text style={styles.changelogTitle}>What's New in 3.2.1</Text>
              <Text style={styles.changelogItem}>• Improved night vision performance</Text>
              <Text style={styles.changelogItem}>• Fixed parking mode auto-start</Text>
              <Text style={styles.changelogItem}>• Enhanced ADAS accuracy</Text>
              <Text style={styles.changelogItem}>• Bug fixes and stability improvements</Text>
            </View>
          </View>
        );
      case "storage":
        return (
          <View style={styles.storageSection}>
            <View style={styles.storageCard}>
              <View style={styles.storageBar}>
                <View style={[styles.storageUsed, { width: "72%" }]} />
              </View>
              <View style={styles.storageLabels}>
                <Text style={styles.storageUsedText}>92.2 GB used</Text>
                <Text style={styles.storageTotalText}>128 GB total</Text>
              </View>
            </View>
            <View style={styles.storageBreakdown}>
              <View style={styles.breakdownRow}><View style={[styles.breakdownDot, { backgroundColor: Colors.primary }]} /><Text style={styles.breakdownLabel}>Recordings</Text><Text style={styles.breakdownValue}>78.4 GB</Text></View>
              <View style={styles.breakdownRow}><View style={[styles.breakdownDot, { backgroundColor: Colors.accent }]} /><Text style={styles.breakdownLabel}>Emergency Clips</Text><Text style={styles.breakdownValue}>8.2 GB</Text></View>
              <View style={styles.breakdownRow}><View style={[styles.breakdownDot, { backgroundColor: Colors.warning }]} /><Text style={styles.breakdownLabel}>System</Text><Text style={styles.breakdownValue}>5.6 GB</Text></View>
            </View>
            <View style={styles.healthCard}>
              <Ionicons name="hardware-chip-outline" size={20} color={Colors.successLight} />
              <View style={styles.healthInfo}>
                <Text style={styles.healthTitle}>SD Card Health: Good</Text>
                <Text style={styles.healthSubtext}>Estimated lifespan: 18 months remaining</Text>
              </View>
            </View>
          </View>
        );
      case "emergency":
        return (
          <>
            <ToggleRow label="Emergency Mode" value={settings.emergencyMode} onToggle={(v) => { updateSettings({ emergencyMode: v }); showSaved(); }} description="Auto-save clips on impact detection" />
            <OptionRow label="Impact Sensitivity" options={["Off", "Low", "Medium", "High"]} selected={settings.impactSensitivity === "off" ? "Off" : settings.impactSensitivity.charAt(0).toUpperCase() + settings.impactSensitivity.slice(1)} onSelect={(v) => { updateSettings({ impactSensitivity: v.toLowerCase() as any }); showSaved(); }} />
            <ToggleRow label="Auto Record on Start" value={settings.autoRecord} onToggle={(v) => { updateSettings({ autoRecord: v }); showSaved(); }} description="Start recording when power is detected" />
          </>
        );
      case "quality":
        return (
          <>
            <OptionRow label="Video Resolution" options={["4K", "2K", "1080p"]} selected={settings.videoQuality} onSelect={(v) => { updateSettings({ videoQuality: v as any }); showSaved(); }} />
            <View style={styles.qualityInfo}>
              <Text style={styles.qualityInfoTitle}>Estimated Recording Time</Text>
              <Text style={styles.qualityInfoValue}>{settings.videoQuality === "4K" ? "~6 hours" : settings.videoQuality === "2K" ? "~12 hours" : "~24 hours"}</Text>
              <Text style={styles.qualityInfoSubtext}>Based on 128GB SD card capacity</Text>
            </View>
          </>
        );
      default:
        return <Text style={styles.emptyText}>Feature settings coming soon</Text>;
    }
  };

  return (
    <View style={[styles.container, { paddingTop: topPadding + 8 }]}>
      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>{config.title}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {renderContent()}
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
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, marginBottom: 16 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surface, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 18, fontFamily: "Inter_700Bold", color: Colors.text },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  toggleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: Colors.surface, borderRadius: 14, padding: 16, marginBottom: 10 },
  toggleInfo: { flex: 1, gap: 2, marginRight: 12 },
  toggleLabel: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.text },
  toggleDesc: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  optionSection: { backgroundColor: Colors.surface, borderRadius: 14, padding: 16, marginBottom: 10, gap: 10 },
  optionLabel: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.text },
  optionGroup: { flexDirection: "row", gap: 8 },
  optionBtn: { flex: 1, paddingVertical: 10, borderRadius: 10, backgroundColor: Colors.surfaceSecondary, alignItems: "center" },
  optionBtnActive: { backgroundColor: Colors.primary },
  optionText: { fontSize: 13, fontFamily: "Inter_500Medium", color: Colors.text },
  optionTextActive: { color: "#fff" },
  tripsList: { gap: 12 },
  tripCard: { backgroundColor: Colors.surface, borderRadius: 14, padding: 16, gap: 12 },
  tripHeader: { flexDirection: "row", alignItems: "center", gap: 6 },
  tripDate: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text },
  tripStats: { flexDirection: "row", justifyContent: "space-between" },
  tripStat: { alignItems: "center", gap: 2 },
  tripStatValue: { fontSize: 14, fontFamily: "Inter_700Bold", color: Colors.primary },
  tripStatLabel: { fontSize: 10, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  firmwareSection: { gap: 16 },
  firmwareCard: { backgroundColor: Colors.surface, borderRadius: 16, padding: 24, alignItems: "center", gap: 10 },
  firmwareIcon: { width: 64, height: 64, borderRadius: 20, backgroundColor: Colors.surfaceSecondary, alignItems: "center", justifyContent: "center" },
  firmwareTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: Colors.text },
  firmwareSubtext: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.successLight },
  updateBtn: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: Colors.primary, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12, marginTop: 6 },
  updateBtnText: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: "#fff" },
  changelogCard: { backgroundColor: Colors.surface, borderRadius: 16, padding: 16, gap: 6 },
  changelogTitle: { fontSize: 15, fontFamily: "Inter_700Bold", color: Colors.text, marginBottom: 4 },
  changelogItem: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary, lineHeight: 20 },
  storageSection: { gap: 16 },
  storageCard: { backgroundColor: Colors.surface, borderRadius: 16, padding: 16, gap: 10 },
  storageBar: { height: 12, backgroundColor: Colors.surfaceSecondary, borderRadius: 6, overflow: "hidden" },
  storageUsed: { height: "100%", backgroundColor: Colors.primary, borderRadius: 6 },
  storageLabels: { flexDirection: "row", justifyContent: "space-between" },
  storageUsedText: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: Colors.text },
  storageTotalText: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  storageBreakdown: { backgroundColor: Colors.surface, borderRadius: 16, padding: 16, gap: 12 },
  breakdownRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  breakdownDot: { width: 10, height: 10, borderRadius: 5 },
  breakdownLabel: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.text },
  breakdownValue: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text },
  healthCard: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: Colors.surface, borderRadius: 16, padding: 16 },
  healthInfo: { flex: 1, gap: 2 },
  healthTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text },
  healthSubtext: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  qualityInfo: { backgroundColor: Colors.surface, borderRadius: 14, padding: 16, alignItems: "center", gap: 4 },
  qualityInfoTitle: { fontSize: 13, fontFamily: "Inter_500Medium", color: Colors.textSecondary },
  qualityInfoValue: { fontSize: 28, fontFamily: "Inter_700Bold", color: Colors.primary },
  qualityInfoSubtext: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textTertiary },
  emptyText: { fontSize: 15, fontFamily: "Inter_500Medium", color: Colors.textTertiary, textAlign: "center", marginTop: 40 },
  savedToast: { position: "absolute", bottom: 40, alignSelf: "center", flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: Colors.primary, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  savedToastText: { fontSize: 13, fontFamily: "Inter_500Medium", color: "#fff" },
});
