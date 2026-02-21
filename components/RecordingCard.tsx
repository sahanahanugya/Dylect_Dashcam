import { StyleSheet, Text, View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "@/constants/colors";

interface RecordingCardProps {
  date: string;
  time: string;
  duration: string;
  type: string;
}

export function RecordingCard({ date, time, duration, type }: RecordingCardProps) {
  const isEmergency = type === "emergency";

  return (
    <View style={styles.card}>
      <View style={[styles.thumbnail, isEmergency && styles.thumbnailEmergency]}>
        <Ionicons
          name={isEmergency ? "warning" : "videocam"}
          size={24}
          color={isEmergency ? Colors.accent : Colors.textTertiary}
        />
      </View>
      <View style={styles.info}>
        <View style={styles.topRow}>
          <Text style={styles.date}>{date}</Text>
          {isEmergency && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Emergency</Text>
            </View>
          )}
        </View>
        <Text style={styles.time}>{time}</Text>
        <View style={styles.durationRow}>
          <Ionicons name="time-outline" size={13} color={Colors.textTertiary} />
          <Text style={styles.durationText}>{duration}</Text>
        </View>
      </View>
      <Pressable
        style={({ pressed }) => [styles.downloadBtn, pressed && { opacity: 0.7 }]}
      >
        <Ionicons name="download-outline" size={20} color={Colors.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 12,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  thumbnail: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: Colors.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  thumbnailEmergency: {
    backgroundColor: "#FEE2E2",
  },
  info: {
    flex: 1,
    gap: 2,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  date: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: Colors.text,
  },
  badge: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    color: Colors.surface,
  },
  time: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
  },
  durationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  durationText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: Colors.textTertiary,
  },
  downloadBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
});
