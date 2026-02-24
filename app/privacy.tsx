import { StyleSheet, Text, View, ScrollView, Pressable, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";

export default function PrivacyScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const sections = [
    { title: "Data Collection", content: "We collect minimal data necessary to provide dashcam services. This includes device identifiers, recording metadata, and app usage analytics." },
    { title: "Data Storage", content: "All recordings are stored locally on your device's SD card. Cloud sync, if enabled, uses encrypted connections to store data securely." },
    { title: "Third-Party Sharing", content: "We do not share your personal data or recordings with third parties. Anonymous analytics may be used to improve app performance." },
    { title: "Your Rights", content: "You have the right to access, modify, or delete your data at any time through the app settings. Contact us for data portability requests." },
  ];

  return (
    <View style={[styles.container, { paddingTop: topPadding + 8 }]}>
      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {sections.map((s, i) => (
          <View key={i} style={styles.section}>
            <Text style={styles.sectionTitle}>{s.title}</Text>
            <Text style={styles.sectionContent}>{s.content}</Text>
          </View>
        ))}
        <Text style={styles.lastUpdated}>Last updated: February 2026</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, marginBottom: 16 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surface, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 18, fontFamily: "Inter_700Bold", color: Colors.text },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  section: { backgroundColor: Colors.surface, borderRadius: 14, padding: 16, marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontFamily: "Inter_700Bold", color: Colors.text, marginBottom: 8 },
  sectionContent: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary, lineHeight: 22 },
  lastUpdated: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textTertiary, textAlign: "center", marginTop: 12 },
});
