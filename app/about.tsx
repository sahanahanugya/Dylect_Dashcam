import { StyleSheet, Text, View, ScrollView, Pressable, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";

export default function AboutScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.container, { paddingTop: topPadding + 8 }]}>
      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>About</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.logoSection}>
          <View style={styles.logo}><Ionicons name="videocam" size={32} color={Colors.surface} /></View>
          <Text style={styles.appName}>Dylect Dashcam</Text>
          <Text style={styles.version}>Version 1.0.0</Text>
        </View>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}><Text style={styles.infoLabel}>Company</Text><Text style={styles.infoValue}>Dylect Technologies</Text></View>
          <View style={styles.divider} />
          <View style={styles.infoRow}><Text style={styles.infoLabel}>Website</Text><Text style={styles.infoValue}>www.dylect.com</Text></View>
          <View style={styles.divider} />
          <View style={styles.infoRow}><Text style={styles.infoLabel}>Email</Text><Text style={styles.infoValue}>info@dylect.com</Text></View>
        </View>
        <Text style={styles.copyright}>© 2026 Dylect Technologies. All rights reserved.</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, marginBottom: 16 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surface, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 18, fontFamily: "Inter_700Bold", color: Colors.text },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40, alignItems: "center" },
  logoSection: { alignItems: "center", marginBottom: 32, gap: 8 },
  logo: { width: 72, height: 72, borderRadius: 20, backgroundColor: Colors.primary, alignItems: "center", justifyContent: "center" },
  appName: { fontSize: 24, fontFamily: "Inter_700Bold", color: Colors.text },
  version: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  infoCard: { backgroundColor: Colors.surface, borderRadius: 14, padding: 16, width: "100%", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  infoRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 8 },
  infoLabel: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  infoValue: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text },
  divider: { height: 1, backgroundColor: Colors.borderLight },
  copyright: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textTertiary, marginTop: 24 },
});
