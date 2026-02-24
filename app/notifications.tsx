import { StyleSheet, Text, View, FlatList, Pressable, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { notifications } from "@/constants/mockData";

const iconMap: Record<string, { name: keyof typeof Ionicons.glyphMap; color: string; bg: string }> = {
  firmware: { name: "cloud-download", color: Colors.primary, bg: "#E8EDF5" },
  storage: { name: "server", color: Colors.warning, bg: "#FEF9E7" },
  promo: { name: "pricetag", color: Colors.successLight, bg: "#E8F5E9" },
};

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;

  const handleNotificationPress = (notif: typeof notifications[0]) => {
    if (notif.route) {
      router.push(notif.route as any);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: topPadding + 8 }]}>
      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.title}>Notifications</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        scrollEnabled={!!notifications.length}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const config = iconMap[item.type];
          return (
            <Pressable style={({ pressed }) => [styles.item, pressed && { backgroundColor: Colors.surfaceSecondary }]} onPress={() => handleNotificationPress(item)}>
              <View style={[styles.iconWrap, { backgroundColor: config.bg }]}>
                <Ionicons name={config.name} size={20} color={config.color} />
              </View>
              <View style={styles.itemContent}>
                <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.itemDesc} numberOfLines={2}>{item.description}</Text>
                <Text style={styles.itemTime}>{item.time}</Text>
              </View>
              {item.route && <Ionicons name="chevron-forward" size={16} color={Colors.textTertiary} />}
            </Pressable>
          );
        }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="notifications-off-outline" size={48} color={Colors.textTertiary} />
            <Text style={styles.emptyText}>No notifications</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, marginBottom: 16 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surface, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 18, fontFamily: "Inter_700Bold", color: Colors.text },
  list: { paddingHorizontal: 20, paddingBottom: 40 },
  item: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  iconWrap: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  itemContent: { flex: 1, gap: 2 },
  itemTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text },
  itemDesc: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textSecondary, lineHeight: 18 },
  itemTime: { fontSize: 11, fontFamily: "Inter_400Regular", color: Colors.textTertiary, marginTop: 2 },
  empty: { alignItems: "center", justifyContent: "center", paddingTop: 80, gap: 12 },
  emptyText: { fontSize: 15, fontFamily: "Inter_500Medium", color: Colors.textTertiary },
});
