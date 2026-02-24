import { StyleSheet, Text, View, Pressable, Platform, Linking } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";

export default function CallHelplineScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const handleCall = (number: string) => {
    Linking.openURL(`tel:${number}`).catch(() => {});
  };

  return (
    <View style={[styles.container, { paddingTop: topPadding + 8 }]}>
      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Call Helpline</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.iconCircle}>
          <Ionicons name="call" size={40} color={Colors.surface} />
        </View>
        <Text style={styles.title}>Dylect Customer Support</Text>
        <Text style={styles.subtitle}>Available Mon-Sat, 9 AM to 7 PM</Text>

        <View style={styles.numbersSection}>
          <Pressable style={({ pressed }) => [styles.numberCard, pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] }]} onPress={() => handleCall("1800-123-4567")}>
            <Ionicons name="call" size={22} color={Colors.successLight} />
            <View style={styles.numberInfo}>
              <Text style={styles.numberLabel}>Toll Free</Text>
              <Text style={styles.numberValue}>1800-123-4567</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Colors.textTertiary} />
          </Pressable>

          <Pressable style={({ pressed }) => [styles.numberCard, pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] }]} onPress={() => handleCall("+91-22-4567-8901")}>
            <Ionicons name="business" size={22} color={Colors.primary} />
            <View style={styles.numberInfo}>
              <Text style={styles.numberLabel}>Office</Text>
              <Text style={styles.numberValue}>+91-22-4567-8901</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Colors.textTertiary} />
          </Pressable>

          <Pressable style={({ pressed }) => [styles.numberCard, pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] }]} onPress={() => handleCall("+91-98765-43210")}>
            <Ionicons name="chatbubble-ellipses" size={22} color={Colors.warning} />
            <View style={styles.numberInfo}>
              <Text style={styles.numberLabel}>WhatsApp Support</Text>
              <Text style={styles.numberValue}>+91-98765-43210</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Colors.textTertiary} />
          </Pressable>
        </View>

        <Text style={styles.emailLabel}>Or email us at</Text>
        <Text style={styles.emailValue}>support@dylect.com</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, marginBottom: 24 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surface, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 18, fontFamily: "Inter_700Bold", color: Colors.text },
  content: { flex: 1, alignItems: "center", paddingHorizontal: 20 },
  iconCircle: { width: 80, height: 80, borderRadius: 24, backgroundColor: Colors.primary, alignItems: "center", justifyContent: "center", marginBottom: 16 },
  title: { fontSize: 22, fontFamily: "Inter_700Bold", color: Colors.text, marginBottom: 4 },
  subtitle: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary, marginBottom: 32 },
  numbersSection: { width: "100%", gap: 12 },
  numberCard: { flexDirection: "row", alignItems: "center", backgroundColor: Colors.surface, borderRadius: 14, padding: 16, gap: 14, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  numberInfo: { flex: 1, gap: 2 },
  numberLabel: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  numberValue: { fontSize: 16, fontFamily: "Inter_600SemiBold", color: Colors.text },
  emailLabel: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textTertiary, marginTop: 32 },
  emailValue: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: Colors.primary, marginTop: 4 },
});
