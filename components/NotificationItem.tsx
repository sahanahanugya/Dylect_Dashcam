import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "@/constants/colors";

interface NotificationItemProps {
  title: string;
  description: string;
  time: string;
  type: "firmware" | "storage" | "promo";
}

const iconMap = {
  firmware: { name: "cloud-download" as const, color: Colors.primary, bg: "#E8EDF5" },
  storage: { name: "server" as const, color: Colors.warning, bg: "#FEF9E7" },
  promo: { name: "pricetag" as const, color: Colors.successLight, bg: "#E8F5E9" },
};

export function NotificationItem({ title, description, time, type }: NotificationItemProps) {
  const config = iconMap[type];

  return (
    <View style={styles.item}>
      <View style={[styles.iconWrap, { backgroundColor: config.bg }]}>
        <Ionicons name={config.name} size={20} color={config.color} />
      </View>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        <Text style={styles.description} numberOfLines={2}>{description}</Text>
        <Text style={styles.time}>{time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: Colors.text,
  },
  description: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  time: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    color: Colors.textTertiary,
    marginTop: 2,
  },
});
