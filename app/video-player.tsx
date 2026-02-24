import { useState } from "react";
import { StyleSheet, Text, View, Pressable, Platform, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "@/constants/colors";
import { recordings } from "@/constants/mockData";

export default function VideoPlayerScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const bottomPadding = Platform.OS === "web" ? 34 : insets.bottom;
  const { id } = useLocalSearchParams<{ id: string }>();
  const recording = recordings.find((r) => r.id === id) || recordings[0];
  const [isPlaying, setIsPlaying] = useState(false);
  const [pipEnabled, setPipEnabled] = useState(true);
  const [progress, setProgress] = useState(0.35);
  const [showToast, setShowToast] = useState(false);

  const handleDelete = () => {
    Alert.alert("Delete Recording", "Are you sure you want to delete this recording? This action cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => { router.back(); } },
    ]);
  };

  const handleDownload = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <View style={[styles.container, { paddingTop: topPadding }]}>
      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </Pressable>
        <Text style={styles.headerTitle}>{recording.date} - {recording.time}</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.videoArea}>
        <LinearGradient colors={["#1a1a2e", "#16213e", "#0f3460"]} style={styles.videoFeed}>
          <Ionicons name="videocam" size={48} color="rgba(255,255,255,0.15)" />
          <Text style={styles.videoLabel}>{recording.camera === "rear" ? "Rear Camera" : "Front Camera"}</Text>
          {recording.type === "emergency" && (
            <View style={styles.eventMarker}>
              <Ionicons name="warning" size={14} color={Colors.accent} />
              <Text style={styles.eventMarkerText}>Impact Detected</Text>
            </View>
          )}
        </LinearGradient>

        {pipEnabled && (
          <View style={styles.pipWindow}>
            <LinearGradient colors={["#0f3460", "#1a1a2e"]} style={styles.pipFeed}>
              <Text style={styles.pipLabel}>{recording.camera === "rear" ? "Front" : "Rear"}</Text>
              <Ionicons name="videocam" size={16} color="rgba(255,255,255,0.3)" />
            </LinearGradient>
          </View>
        )}
      </View>

      <View style={styles.timeline}>
        <View style={styles.timelineTrack}>
          <View style={[styles.timelineFill, { width: `${progress * 100}%` }]} />
          <View style={[styles.timelineKnob, { left: `${progress * 100}%` }]} />
          {recording.type === "emergency" && (
            <View style={[styles.timelineEvent, { left: "62%" }]}>
              <View style={styles.timelineEventDot} />
            </View>
          )}
        </View>
        <View style={styles.timeLabels}>
          <Text style={styles.timeText}>01:52</Text>
          <Text style={styles.timeText}>{recording.duration}</Text>
        </View>
      </View>

      <View style={styles.playControls}>
        <Pressable style={({ pressed }) => [pressed && { opacity: 0.7 }]}>
          <Ionicons name="play-back" size={28} color="#fff" />
        </Pressable>
        <Pressable style={({ pressed }) => [styles.playBtn, pressed && { opacity: 0.9 }]} onPress={() => setIsPlaying(!isPlaying)}>
          <Ionicons name={isPlaying ? "pause" : "play"} size={32} color="#fff" />
        </Pressable>
        <Pressable style={({ pressed }) => [pressed && { opacity: 0.7 }]}>
          <Ionicons name="play-forward" size={28} color="#fff" />
        </Pressable>
      </View>

      <View style={styles.infoSection}>
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Ionicons name="calendar-outline" size={16} color={Colors.textSecondary} />
            <Text style={styles.infoText}>{recording.date}</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="time-outline" size={16} color={Colors.textSecondary} />
            <Text style={styles.infoText}>{recording.time}</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="timer-outline" size={16} color={Colors.textSecondary} />
            <Text style={styles.infoText}>{recording.duration}</Text>
          </View>
        </View>
        {recording.type === "emergency" && (
          <View style={styles.emergencyBadge}>
            <Ionicons name="warning" size={14} color={Colors.accent} />
            <Text style={styles.emergencyText}>Emergency Recording - Impact Detected</Text>
          </View>
        )}
      </View>

      <View style={[styles.actionBar, { paddingBottom: bottomPadding + 12 }]}>
        <Pressable style={({ pressed }) => [styles.actionBtn, pressed && { opacity: 0.7 }]} onPress={() => setPipEnabled(!pipEnabled)}>
          <Ionicons name={pipEnabled ? "copy" : "copy-outline"} size={20} color={pipEnabled ? Colors.primary : Colors.textSecondary} />
          <Text style={[styles.actionLabel, pipEnabled && { color: Colors.primary }]}>PIP</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.actionBtn, pressed && { opacity: 0.7 }]} onPress={handleDownload}>
          <Ionicons name="download-outline" size={20} color={Colors.primary} />
          <Text style={styles.actionLabel}>Download</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.actionBtn, pressed && { opacity: 0.7 }]}>
          <Ionicons name="share-outline" size={20} color={Colors.primary} />
          <Text style={styles.actionLabel}>Share</Text>
        </Pressable>
        <Pressable style={({ pressed }) => [styles.actionBtn, pressed && { opacity: 0.7 }]} onPress={handleDelete}>
          <Ionicons name="trash-outline" size={20} color={Colors.accent} />
          <Text style={[styles.actionLabel, { color: Colors.accent }]}>Delete</Text>
        </Pressable>
      </View>

      {showToast && (
        <View style={styles.toast}>
          <Ionicons name="checkmark-circle" size={18} color={Colors.successLight} />
          <Text style={styles.toastText}>Download started</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 8 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.15)", alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: "#fff" },
  videoArea: { aspectRatio: 16 / 9, marginHorizontal: 8, borderRadius: 16, overflow: "hidden", position: "relative" },
  videoFeed: { flex: 1, alignItems: "center", justifyContent: "center", gap: 8 },
  videoLabel: { fontSize: 14, fontFamily: "Inter_500Medium", color: "rgba(255,255,255,0.5)" },
  eventMarker: { position: "absolute", bottom: 12, left: 12, flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: "rgba(0,0,0,0.6)", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  eventMarkerText: { fontSize: 10, fontFamily: "Inter_500Medium", color: Colors.accent },
  pipWindow: { position: "absolute", top: 12, right: 12, width: 110, height: 75, borderRadius: 10, overflow: "hidden", borderWidth: 2, borderColor: "rgba(255,255,255,0.3)" },
  pipFeed: { flex: 1, alignItems: "center", justifyContent: "center", gap: 2 },
  pipLabel: { fontSize: 9, fontFamily: "Inter_500Medium", color: "rgba(255,255,255,0.5)" },
  timeline: { paddingHorizontal: 20, marginTop: 16 },
  timelineTrack: { height: 4, backgroundColor: "rgba(255,255,255,0.2)", borderRadius: 2, position: "relative" },
  timelineFill: { position: "absolute", left: 0, top: 0, bottom: 0, backgroundColor: Colors.primary, borderRadius: 2 },
  timelineKnob: { position: "absolute", top: -6, width: 16, height: 16, borderRadius: 8, backgroundColor: Colors.primary, marginLeft: -8 },
  timelineEvent: { position: "absolute", top: -4, },
  timelineEventDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: Colors.accent, borderWidth: 2, borderColor: "#000" },
  timeLabels: { flexDirection: "row", justifyContent: "space-between", marginTop: 6 },
  timeText: { fontSize: 11, fontFamily: "Inter_500Medium", color: "rgba(255,255,255,0.5)" },
  playControls: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 32, marginTop: 16 },
  playBtn: { width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.primary, alignItems: "center", justifyContent: "center" },
  infoSection: { paddingHorizontal: 20, marginTop: 20, gap: 10 },
  infoRow: { flexDirection: "row", gap: 16 },
  infoItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  infoText: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  emergencyBadge: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "rgba(229,57,53,0.15)", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  emergencyText: { fontSize: 12, fontFamily: "Inter_500Medium", color: Colors.accent },
  actionBar: { flexDirection: "row", justifyContent: "space-around", paddingHorizontal: 20, paddingTop: 16, marginTop: "auto" },
  actionBtn: { alignItems: "center", gap: 4 },
  actionLabel: { fontSize: 11, fontFamily: "Inter_500Medium", color: Colors.primary },
  toast: { position: "absolute", bottom: 120, alignSelf: "center", flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "rgba(0,0,0,0.85)", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  toastText: { fontSize: 13, fontFamily: "Inter_500Medium", color: "#fff" },
});
