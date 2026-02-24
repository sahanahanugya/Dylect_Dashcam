import { useState, useEffect, useRef } from "react";
import { StyleSheet, Text, View, Pressable, Platform, ActivityIndicator, FlatList, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { mockDevices } from "@/constants/mockData";
import { useDevice } from "@/contexts/DeviceContext";
import { useTranslation } from "@/contexts/LanguageContext";

type Phase = "scanning" | "devices" | "code" | "pairing" | "success";

export default function LinkDeviceScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const { connectDevice } = useDevice();
  const { t } = useTranslation();
  const [phase, setPhase] = useState<Phase>("scanning");
  const [selectedDevice, setSelectedDevice] = useState<typeof mockDevices[0] | null>(null);
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [codeError, setCodeError] = useState(false);
  const inputRefs = useRef<Array<TextInput | null>>([]);

  useEffect(() => {
    if (phase === "scanning") {
      const timer = setTimeout(() => setPhase("devices"), 2500);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  const handleSelectDevice = (device: typeof mockDevices[0]) => {
    setSelectedDevice(device);
    setCode(["", "", "", "", "", ""]);
    setCodeError(false);
    setPhase("code");
    setTimeout(() => inputRefs.current[0]?.focus(), 300);
  };

  const handleCodeChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);
    setCodeError(false);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleCodeKeyPress = (key: string, index: number) => {
    if (key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      const newCode = [...code];
      newCode[index - 1] = "";
      setCode(newCode);
    }
  };

  const handleConnect = async () => {
    const fullCode = code.join("");
    if (fullCode.length < 6) {
      setCodeError(true);
      return;
    }
    if (!selectedDevice) return;
    setPhase("pairing");
    await connectDevice(selectedDevice.name);
    setPhase("success");
  };

  return (
    <View style={[styles.container, { paddingTop: topPadding + 8 }]}>
      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>{t("link_device_title")}</Text>
        <View style={{ width: 40 }} />
      </View>

      {phase === "scanning" && (
        <View style={styles.center}>
          <View style={styles.scanCircle}>
            <ActivityIndicator size="large" color={Colors.primary} />
          </View>
          <Text style={styles.phaseTitle}>{t("link_device_scanning")}</Text>
          <Text style={styles.phaseSubtext}>{t("link_device_make_sure")}</Text>
        </View>
      )}

      {phase === "devices" && (
        <View style={styles.devicesSection}>
          <Text style={styles.phaseTitle}>{t("link_device_found")}</Text>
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
            <Text style={styles.rescanText}>{t("link_device_scan_again")}</Text>
          </Pressable>
        </View>
      )}

      {phase === "code" && selectedDevice && (
        <View style={styles.codeSection}>
          <View style={styles.codeDeviceInfo}>
            <View style={styles.codeDeviceIcon}>
              <Ionicons name="videocam" size={28} color={Colors.primary} />
            </View>
            <Text style={styles.codeDeviceName}>{selectedDevice.name}</Text>
            <Text style={styles.codeDeviceModel}>{selectedDevice.model}</Text>
          </View>

          <Text style={styles.codeTitle}>{t("link_device_enter_code")}</Text>
          <Text style={styles.codeSubtext}>{t("link_device_enter_code_desc")}</Text>

          <View style={styles.codeInputRow}>
            {code.map((digit, i) => (
              <TextInput
                key={i}
                ref={(ref) => { inputRefs.current[i] = ref; }}
                style={[styles.codeInput, codeError && styles.codeInputError, digit && styles.codeInputFilled]}
                value={digit}
                onChangeText={(v) => handleCodeChange(v, i)}
                onKeyPress={({ nativeEvent }) => handleCodeKeyPress(nativeEvent.key, i)}
                keyboardType="number-pad"
                maxLength={1}
                selectTextOnFocus
              />
            ))}
          </View>

          {codeError && (
            <Text style={styles.errorText}>Please enter a valid 6-digit code</Text>
          )}

          <Pressable
            style={({ pressed }) => [styles.connectBtn, pressed && { opacity: 0.9 }, code.join("").length < 6 && styles.connectBtnDisabled]}
            onPress={handleConnect}
          >
            <Ionicons name="link" size={18} color="#fff" />
            <Text style={styles.connectBtnText}>{t("link_device_connect")}</Text>
          </Pressable>

          <Pressable style={({ pressed }) => [styles.rescanBtn, pressed && { opacity: 0.8 }]} onPress={() => setPhase("devices")}>
            <Ionicons name="arrow-back" size={16} color={Colors.primary} />
            <Text style={styles.rescanText}>Choose different device</Text>
          </Pressable>
        </View>
      )}

      {phase === "pairing" && (
        <View style={styles.center}>
          <View style={styles.scanCircle}>
            <ActivityIndicator size="large" color={Colors.primary} />
          </View>
          <Text style={styles.phaseTitle}>{t("link_device_pairing_with")} {selectedDevice?.name}</Text>
          <Text style={styles.phaseSubtext}>{t("link_device_establishing")}</Text>
        </View>
      )}

      {phase === "success" && (
        <View style={styles.center}>
          <View style={styles.successCircle}>
            <Ionicons name="checkmark-circle" size={64} color={Colors.successLight} />
          </View>
          <Text style={styles.phaseTitle}>{t("link_device_connected")}</Text>
          <Text style={styles.phaseSubtext}>{selectedDevice?.name} {t("link_device_linked")}</Text>
          <Pressable style={({ pressed }) => [styles.doneBtn, pressed && { opacity: 0.9 }]} onPress={() => router.back()}>
            <Text style={styles.doneBtnText}>{t("link_device_back_home")}</Text>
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
  codeSection: { flex: 1, alignItems: "center", paddingHorizontal: 30, paddingTop: 20 },
  codeDeviceInfo: { alignItems: "center", marginBottom: 32 },
  codeDeviceIcon: { width: 64, height: 64, borderRadius: 18, backgroundColor: Colors.surfaceSecondary, alignItems: "center", justifyContent: "center", marginBottom: 10 },
  codeDeviceName: { fontSize: 17, fontFamily: "Inter_700Bold", color: Colors.text },
  codeDeviceModel: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  codeTitle: { fontSize: 20, fontFamily: "Inter_700Bold", color: Colors.text, marginBottom: 6 },
  codeSubtext: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary, textAlign: "center", marginBottom: 28, lineHeight: 20 },
  codeInputRow: { flexDirection: "row", gap: 10, marginBottom: 16 },
  codeInput: { width: 48, height: 56, borderRadius: 14, backgroundColor: Colors.surface, borderWidth: 2, borderColor: Colors.borderLight, textAlign: "center", fontSize: 22, fontFamily: "Inter_700Bold", color: Colors.text },
  codeInputFilled: { borderColor: Colors.primary, backgroundColor: Colors.primary + "08" },
  codeInputError: { borderColor: Colors.accent },
  errorText: { fontSize: 12, fontFamily: "Inter_500Medium", color: Colors.accent, marginBottom: 12 },
  connectBtn: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: Colors.primary, paddingHorizontal: 40, paddingVertical: 14, borderRadius: 12, marginTop: 8 },
  connectBtnDisabled: { opacity: 0.5 },
  connectBtnText: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: "#fff" },
});
