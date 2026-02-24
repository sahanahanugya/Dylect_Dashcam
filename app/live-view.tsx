import { useState } from "react";
import { StyleSheet, Text, View, Pressable, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "@/constants/colors";
import { useDevice } from "@/contexts/DeviceContext";

export default function LiveViewScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const bottomPadding = Platform.OS === "web" ? 34 : insets.bottom;
  const { connectionState } = useDevice();
  const [pipEnabled, setPipEnabled] = useState(true);
  const [isSwapped, setIsSwapped] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [forceHD, setForceHD] = useState(false);

  const isWeak = connectionState === "weak_signal";
  const mainCam = isSwapped ? "Rear Camera" : "Front Camera";
  const pipCam = isSwapped ? "Front Camera" : "Rear Camera";

  const handleScreenshot = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <View style={[styles.container, { paddingTop: topPadding }]}>
      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </Pressable>
        <Text style={styles.headerTitle}>Live View</Text>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => setIsFullscreen(!isFullscreen)}>
          <Ionicons name={isFullscreen ? "contract" : "expand"} size={20} color="#fff" />
        </Pressable>
      </View>

      <View style={[styles.mainView, isFullscreen && styles.mainViewFull]}>
        <LinearGradient colors={["#1a1a2e", "#16213e", "#0f3460"]} style={styles.cameraFeed}>
          <View style={styles.camLabel}>
            <View style={styles.liveDot} />
            <Text style={styles.liveLabelText}>LIVE</Text>
          </View>
          <Text style={styles.camName}>{mainCam}</Text>
          <View style={styles.camOverlay}>
            <Ionicons name="videocam" size={48} color="rgba(255,255,255,0.15)" />
          </View>
          <Text style={styles.timestamp}>{new Date().toLocaleTimeString()}</Text>
          {isWeak && !forceHD && (
            <View style={styles.qualityBanner}>
              <Ionicons name="warning" size={14} color={Colors.warning} />
              <Text style={styles.qualityText}>Viewing lower resolution for smoother streaming</Text>
              <Pressable onPress={() => setForceHD(true)} style={({ pressed }) => [styles.forceHDBtn, pressed && { opacity: 0.8 }]}>
                <Text style={styles.forceHDText}>Force HD</Text>
              </Pressable>
            </View>
          )}
        </LinearGradient>

        {pipEnabled && (
          <Pressable style={styles.pipWindow} onPress={() => setIsSwapped(!isSwapped)}>
            <LinearGradient colors={["#0f3460", "#1a1a2e"]} style={styles.pipFeed}>
              <Text style={styles.pipLabel}>{pipCam}</Text>
              <Ionicons name="videocam" size={20} color="rgba(255,255,255,0.3)" />
            </LinearGradient>
          </Pressable>
        )}
      </View>

      {!isFullscreen && (
        <View style={[styles.controls, { paddingBottom: bottomPadding + 16 }]}>
          <View style={styles.controlRow}>
            <Pressable style={({ pressed }) => [styles.controlBtn, pressed && { opacity: 0.7 }]} onPress={() => setPipEnabled(!pipEnabled)}>
              <Ionicons name={pipEnabled ? "copy" : "copy-outline"} size={22} color={pipEnabled ? Colors.primary : Colors.textSecondary} />
              <Text style={[styles.controlLabel, pipEnabled && { color: Colors.primary }]}>PIP</Text>
            </Pressable>

            <Pressable style={({ pressed }) => [styles.controlBtn, pressed && { opacity: 0.7 }]} onPress={handleScreenshot}>
              <Ionicons name="camera" size={22} color={Colors.textSecondary} />
              <Text style={styles.controlLabel}>Screenshot</Text>
            </Pressable>

            <Pressable style={({ pressed }) => [styles.recordBtn, pressed && { opacity: 0.9 }]} onPress={() => setIsRecording(!isRecording)}>
              <View style={[styles.recordDot, isRecording && styles.recordDotActive]} />
            </Pressable>

            <Pressable style={({ pressed }) => [styles.controlBtn, pressed && { opacity: 0.7 }]} onPress={() => setIsSwapped(!isSwapped)}>
              <Ionicons name="swap-horizontal" size={22} color={Colors.textSecondary} />
              <Text style={styles.controlLabel}>Swap</Text>
            </Pressable>

            <Pressable style={({ pressed }) => [styles.controlBtn, pressed && { opacity: 0.7 }]} onPress={() => setIsFullscreen(true)}>
              <Ionicons name="expand" size={22} color={Colors.textSecondary} />
              <Text style={styles.controlLabel}>Full</Text>
            </Pressable>
          </View>

          {isRecording && (
            <View style={styles.recordingBar}>
              <View style={styles.recordingDot} />
              <Text style={styles.recordingText}>Recording in progress</Text>
            </View>
          )}
        </View>
      )}

      {showToast && (
        <View style={styles.toast}>
          <Ionicons name="checkmark-circle" size={18} color={Colors.successLight} />
          <Text style={styles.toastText}>Screenshot saved</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 8 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.15)", alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 17, fontFamily: "Inter_700Bold", color: "#fff" },
  mainView: { flex: 1, position: "relative", marginHorizontal: 8 },
  mainViewFull: { margin: 0 },
  cameraFeed: { flex: 1, borderRadius: 16, overflow: "hidden", alignItems: "center", justifyContent: "center", position: "relative" },
  camLabel: { position: "absolute", top: 16, left: 16, flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "rgba(0,0,0,0.5)", paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.accent },
  liveLabelText: { fontSize: 11, fontFamily: "Inter_700Bold", color: "#fff" },
  camName: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "rgba(255,255,255,0.7)", marginTop: 60 },
  camOverlay: { marginTop: 12 },
  timestamp: { position: "absolute", bottom: 16, left: 16, fontSize: 12, fontFamily: "Inter_500Medium", color: "rgba(255,255,255,0.5)" },
  qualityBanner: { position: "absolute", bottom: 44, left: 16, right: 16, flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "rgba(0,0,0,0.7)", padding: 10, borderRadius: 8 },
  qualityText: { flex: 1, fontSize: 11, fontFamily: "Inter_400Regular", color: "#fff" },
  forceHDBtn: { paddingHorizontal: 8, paddingVertical: 4, backgroundColor: Colors.warning, borderRadius: 6 },
  forceHDText: { fontSize: 10, fontFamily: "Inter_600SemiBold", color: "#000" },
  pipWindow: { position: "absolute", top: 16, right: 16, width: 130, height: 90, borderRadius: 12, overflow: "hidden", borderWidth: 2, borderColor: "rgba(255,255,255,0.3)" },
  pipFeed: { flex: 1, alignItems: "center", justifyContent: "center", gap: 4 },
  pipLabel: { fontSize: 10, fontFamily: "Inter_500Medium", color: "rgba(255,255,255,0.6)" },
  controls: { paddingHorizontal: 20, paddingTop: 16 },
  controlRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-around" },
  controlBtn: { alignItems: "center", gap: 4 },
  controlLabel: { fontSize: 10, fontFamily: "Inter_500Medium", color: Colors.textSecondary },
  recordBtn: { width: 64, height: 64, borderRadius: 32, borderWidth: 3, borderColor: "#fff", alignItems: "center", justifyContent: "center" },
  recordDot: { width: 28, height: 28, borderRadius: 14, backgroundColor: Colors.accent },
  recordDotActive: { width: 20, height: 20, borderRadius: 4, backgroundColor: Colors.accent },
  recordingBar: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 12 },
  recordingDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.accent },
  recordingText: { fontSize: 12, fontFamily: "Inter_500Medium", color: Colors.accent },
  toast: { position: "absolute", bottom: 140, alignSelf: "center", flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "rgba(0,0,0,0.85)", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  toastText: { fontSize: 13, fontFamily: "Inter_500Medium", color: "#fff" },
});
