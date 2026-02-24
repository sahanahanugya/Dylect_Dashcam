import { useState } from "react";
import { StyleSheet, Text, View, Pressable, Platform, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { useDevice } from "@/contexts/DeviceContext";

const languages = [
  { code: "en", name: "English", native: "English" },
  { code: "hi", name: "Hindi", native: "\u0939\u093F\u0928\u094D\u0926\u0940" },
  { code: "ta", name: "Tamil", native: "\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD" },
  { code: "te", name: "Telugu", native: "\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41" },
  { code: "kn", name: "Kannada", native: "\u0C95\u0CA8\u0CCD\u0CA8\u0CA1" },
  { code: "ml", name: "Malayalam", native: "\u0D2E\u0D32\u0D2F\u0D3E\u0D33\u0D02" },
  { code: "mr", name: "Marathi", native: "\u092E\u0930\u093E\u0920\u0940" },
  { code: "bn", name: "Bengali", native: "\u09AC\u09BE\u0982\u09B2\u09BE" },
  { code: "gu", name: "Gujarati", native: "\u0A97\u0AC1\u0A9C\u0AB0\u0ABE\u0AA4\u0AC0" },
  { code: "pa", name: "Punjabi", native: "\u0A2A\u0A70\u0A1C\u0A3E\u0A2C\u0A40" },
  { code: "or", name: "Odia", native: "\u0B13\u0B21\u0B3C\u0B3F\u0B06" },
  { code: "as", name: "Assamese", native: "\u0985\u09B8\u09AE\u09C0\u09AF\u09BC\u09BE" },
];

export default function LanguageScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const { settings, updateSettings } = useDevice();
  const [selected, setSelected] = useState(settings.language || "en");
  const [saved, setSaved] = useState(false);

  const handleSelect = (code: string) => {
    setSelected(code);
    updateSettings({ language: code });
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <View style={[styles.container, { paddingTop: topPadding + 8 }]}>
      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Language</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.infoCard}>
          <Ionicons name="language" size={28} color={Colors.primary} />
          <View style={styles.infoText}>
            <Text style={styles.infoTitle}>App Language</Text>
            <Text style={styles.infoDesc}>Select your preferred language for the app interface</Text>
          </View>
        </View>

        <View style={styles.langList}>
          {languages.map((lang) => {
            const isActive = selected === lang.code;
            return (
              <Pressable
                key={lang.code}
                style={({ pressed }) => [styles.langItem, isActive && styles.langItemActive, pressed && { opacity: 0.8 }]}
                onPress={() => handleSelect(lang.code)}
              >
                <View style={styles.langInfo}>
                  <Text style={[styles.langName, isActive && styles.langNameActive]}>{lang.name}</Text>
                  <Text style={[styles.langNative, isActive && styles.langNativeActive]}>{lang.native}</Text>
                </View>
                {isActive && (
                  <View style={styles.checkWrap}>
                    <Ionicons name="checkmark-circle" size={24} color={Colors.primary} />
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>

        <View style={styles.noteCard}>
          <Ionicons name="information-circle-outline" size={18} color={Colors.textSecondary} />
          <Text style={styles.noteText}>Changing language will update all text throughout the app. Some content like product names may remain in English.</Text>
        </View>
      </ScrollView>

      {saved && (
        <View style={styles.savedToast}>
          <Ionicons name="checkmark-circle" size={18} color={Colors.successLight} />
          <Text style={styles.savedToastText}>Language updated</Text>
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
  infoCard: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: Colors.primary + "08", borderRadius: 14, padding: 16, marginBottom: 20, borderWidth: 1, borderColor: Colors.primary + "15" },
  infoText: { flex: 1, gap: 2 },
  infoTitle: { fontSize: 16, fontFamily: "Inter_700Bold", color: Colors.text },
  infoDesc: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  langList: { gap: 6 },
  langItem: { flexDirection: "row", alignItems: "center", backgroundColor: Colors.surface, borderRadius: 14, padding: 16, borderWidth: 1.5, borderColor: Colors.borderLight },
  langItemActive: { borderColor: Colors.primary, backgroundColor: Colors.primary + "08" },
  langInfo: { flex: 1, gap: 2 },
  langName: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.text },
  langNameActive: { color: Colors.primary },
  langNative: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  langNativeActive: { color: Colors.primary + "99" },
  checkWrap: { marginLeft: 8 },
  noteCard: { flexDirection: "row", alignItems: "flex-start", gap: 8, marginTop: 20, padding: 14, backgroundColor: Colors.surfaceSecondary, borderRadius: 12 },
  noteText: { flex: 1, fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary, lineHeight: 18 },
  savedToast: { position: "absolute", bottom: 40, alignSelf: "center", flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: Colors.primary, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  savedToastText: { fontSize: 13, fontFamily: "Inter_500Medium", color: "#fff" },
});
