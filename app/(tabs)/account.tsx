import { StyleSheet, Text, View, ScrollView, Pressable, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { useDevice } from "@/contexts/DeviceContext";

interface MenuItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  color?: string;
  showBadge?: boolean;
  onPress: () => void;
}

function MenuItem({ icon, label, color, showBadge, onPress }: MenuItemProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.menuItem, pressed && { backgroundColor: Colors.surfaceSecondary }]}
      onPress={onPress}
    >
      <View style={[styles.menuIcon, color ? { backgroundColor: color + "18" } : {}]}>
        <Ionicons name={icon} size={20} color={color || Colors.primary} />
      </View>
      <Text style={styles.menuLabel}>{label}</Text>
      <View style={styles.menuRight}>
        {showBadge && <View style={styles.menuBadge}><Text style={styles.menuBadgeText}>2</Text></View>}
        <Ionicons name="chevron-forward" size={18} color={Colors.textTertiary} />
      </View>
    </Pressable>
  );
}

export default function AccountScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const { connectionState } = useDevice();

  return (
    <ScrollView style={styles.container} contentContainerStyle={[styles.content, { paddingTop: topPadding + 12 }]} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Account</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}><Ionicons name="person" size={32} color={Colors.surface} /></View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>Alex Johnson</Text>
          <Text style={styles.profileEmail}>alex@email.com</Text>
        </View>
        <Pressable style={({ pressed }) => [pressed && { opacity: 0.7 }]}>
          <Ionicons name="create-outline" size={20} color={Colors.primary} />
        </Pressable>
      </View>

      <View style={styles.sectionLabel}><Text style={styles.sectionLabelText}>General</Text></View>
      <View style={styles.menuGroup}>
        <MenuItem icon="phone-portrait-outline" label="My Devices" showBadge={connectionState === "connected"} onPress={() => router.push("/my-devices")} />
        <MenuItem icon="receipt-outline" label="Orders" onPress={() => router.push("/orders")} />
        <MenuItem icon="settings-outline" label="Settings" onPress={() => router.push("/settings")} />
        <MenuItem icon="language-outline" label="Language" onPress={() => router.push("/language")} />
      </View>

      <View style={styles.sectionLabel}><Text style={styles.sectionLabelText}>Support</Text></View>
      <View style={styles.menuGroup}>
        <MenuItem icon="document-text-outline" label="Raise Ticket" color={Colors.warning} onPress={() => router.push("/raise-ticket")} />
        <MenuItem icon="chatbubble-ellipses-outline" label="Chat with Support" color={Colors.successLight} onPress={() => router.push("/chat-support")} />
        <MenuItem icon="call-outline" label="Call Helpline" color={Colors.primary} onPress={() => router.push("/call-helpline")} />
      </View>

      <View style={styles.sectionLabel}><Text style={styles.sectionLabelText}>More</Text></View>
      <View style={styles.menuGroup}>
        <MenuItem icon="information-circle-outline" label="About" onPress={() => router.push("/about")} />
        <MenuItem icon="shield-checkmark-outline" label="Privacy Policy" onPress={() => router.push("/privacy")} />
      </View>

      <Pressable style={({ pressed }) => [styles.logoutBtn, pressed && { opacity: 0.9 }]}>
        <Ionicons name="log-out-outline" size={20} color={Colors.accent} />
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { paddingHorizontal: 20 },
  title: { fontSize: 28, fontFamily: "Inter_700Bold", color: Colors.text, marginBottom: 20 },
  profileCard: { flexDirection: "row", alignItems: "center", backgroundColor: Colors.surface, borderRadius: 16, padding: 16, gap: 14, marginBottom: 24, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.primary, alignItems: "center", justifyContent: "center" },
  profileInfo: { flex: 1, gap: 2 },
  profileName: { fontSize: 17, fontFamily: "Inter_700Bold", color: Colors.text },
  profileEmail: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  sectionLabel: { marginBottom: 8 },
  sectionLabelText: { fontSize: 13, fontFamily: "Inter_600SemiBold", color: Colors.textTertiary, textTransform: "uppercase", letterSpacing: 0.5 },
  menuGroup: { backgroundColor: Colors.surface, borderRadius: 14, overflow: "hidden", marginBottom: 20, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  menuItem: { flexDirection: "row", alignItems: "center", paddingVertical: 14, paddingHorizontal: 14, gap: 12, borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  menuIcon: { width: 36, height: 36, borderRadius: 10, backgroundColor: "#E8EDF5", alignItems: "center", justifyContent: "center" },
  menuLabel: { flex: 1, fontSize: 15, fontFamily: "Inter_500Medium", color: Colors.text },
  menuRight: { flexDirection: "row", alignItems: "center", gap: 6 },
  menuBadge: { backgroundColor: Colors.accent, borderRadius: 10, minWidth: 20, height: 20, alignItems: "center", justifyContent: "center", paddingHorizontal: 6 },
  menuBadgeText: { fontSize: 11, fontFamily: "Inter_600SemiBold", color: Colors.surface },
  logoutBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 14, borderRadius: 14, borderWidth: 1, borderColor: "#FEE2E2", backgroundColor: "#FFF5F5" },
  logoutText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.accent },
});
