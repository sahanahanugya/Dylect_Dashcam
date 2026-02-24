import { useState, useMemo, useRef } from "react";
import { StyleSheet, Text, View, SectionList, Pressable, TextInput, Platform, ScrollView, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { recordings } from "@/constants/mockData";

const tabs = ["All", "Emergency", "Downloaded"];
const cameraFilters = ["Both", "Front", "Rear"];

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (d.toDateString() === today.toDateString()) return "Today";
  if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function getWeekDates(centerDate: Date): Date[] {
  const dates: Date[] = [];
  const start = new Date(centerDate);
  start.setDate(start.getDate() - 3);
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    dates.push(d);
  }
  return dates;
}

const dayLabels = ["S", "M", "T", "W", "T", "F", "S"];

function toDateKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export default function GalleryScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const [activeTab, setActiveTab] = useState(0);
  const [cameraFilter, setCameraFilter] = useState(0);
  const [search, setSearch] = useState("");
  const [collapsedDates, setCollapsedDates] = useState<Set<string>>(new Set());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [weekCenter, setWeekCenter] = useState(new Date());

  const weekDates = useMemo(() => getWeekDates(weekCenter), [weekCenter.toISOString()]);
  const monthLabel = useMemo(() => {
    return weekCenter.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  }, [weekCenter.toISOString()]);

  const recordingDates = useMemo(() => {
    const dates = new Set<string>();
    recordings.forEach((r) => dates.add(r.date));
    return dates;
  }, []);

  const sections = useMemo(() => {
    let data = [...recordings];
    if (activeTab === 1) data = data.filter((r) => r.type === "emergency");
    if (activeTab === 2) data = data.filter((r) => r.type === "downloaded");
    if (cameraFilter === 1) data = data.filter((r) => r.camera === "front");
    if (cameraFilter === 2) data = data.filter((r) => r.camera === "rear");
    if (selectedDate) {
      data = data.filter((r) => r.date === selectedDate);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter((r) => r.date.includes(q) || r.time.toLowerCase().includes(q));
    }
    const grouped: Record<string, typeof recordings> = {};
    data.forEach((r) => {
      if (!grouped[r.date]) grouped[r.date] = [];
      grouped[r.date].push(r);
    });
    return Object.keys(grouped)
      .sort((a, b) => b.localeCompare(a))
      .map((date) => ({
        title: date,
        displayTitle: formatDate(date),
        count: grouped[date].length,
        data: collapsedDates.has(date) ? [] : grouped[date],
      }));
  }, [activeTab, cameraFilter, search, collapsedDates, selectedDate]);

  const toggleCollapse = (date: string) => {
    setCollapsedDates((prev) => {
      const next = new Set(prev);
      if (next.has(date)) next.delete(date);
      else next.add(date);
      return next;
    });
  };

  const shiftWeek = (dir: number) => {
    const next = new Date(weekCenter);
    next.setDate(next.getDate() + dir * 7);
    setWeekCenter(next);
  };

  const handleDateSelect = (d: Date) => {
    const key = toDateKey(d);
    if (selectedDate === key) {
      setSelectedDate(null);
    } else {
      setSelectedDate(key);
    }
  };

  const handleDownload = (item: typeof recordings[0]) => {
    Alert.alert("Download Started", `Downloading recording from ${item.time} (${item.duration})...`, [
      { text: "OK" },
    ]);
  };

  return (
    <View style={[styles.container, { paddingTop: topPadding + 12 }]}>
      <View style={styles.headerPad}>
        <Text style={styles.title}>Trips & Recordings</Text>

        <View style={styles.dateStrip}>
          <Pressable onPress={() => shiftWeek(-1)} style={styles.weekArrow}>
            <Ionicons name="chevron-back" size={18} color={Colors.textSecondary} />
          </Pressable>
          <Text style={styles.monthLabel}>{monthLabel}</Text>
          <View style={styles.weekRow}>
            {weekDates.map((d, i) => {
              const key = toDateKey(d);
              const isSelected = selectedDate === key;
              const isToday = toDateKey(new Date()) === key;
              const hasRecordings = recordingDates.has(key);
              return (
                <Pressable key={key} style={[styles.dayCell, isSelected && styles.dayCellSelected]} onPress={() => handleDateSelect(d)}>
                  <Text style={[styles.dayLabel, isSelected && styles.dayLabelSelected]}>{dayLabels[d.getDay()]}</Text>
                  <View style={[styles.dayNumWrap, isSelected && styles.dayNumSelected, isToday && !isSelected && styles.dayNumToday]}>
                    <Text style={[styles.dayNum, isSelected && styles.dayNumTextSelected, isToday && !isSelected && styles.dayNumToday]}>{d.getDate()}</Text>
                  </View>
                  {hasRecordings && <View style={[styles.dayDot, isSelected && styles.dayDotSelected]} />}
                </Pressable>
              );
            })}
          </View>
          <Pressable onPress={() => shiftWeek(1)} style={styles.weekArrow}>
            <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
          </Pressable>
        </View>

        {selectedDate && (
          <Pressable style={styles.clearDate} onPress={() => setSelectedDate(null)}>
            <Text style={styles.clearDateText}>Showing: {formatDate(selectedDate)}</Text>
            <Ionicons name="close-circle" size={16} color={Colors.primary} />
          </Pressable>
        )}

        <View style={styles.tabs}>
          {tabs.map((tab, i) => (
            <Pressable key={tab} style={[styles.tab, activeTab === i && styles.tabActive]} onPress={() => setActiveTab(i)}>
              <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>{tab}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.filterRow}>
          {cameraFilters.map((f, i) => (
            <Pressable key={f} style={[styles.filterChip, cameraFilter === i && styles.filterChipActive]} onPress={() => setCameraFilter(i)}>
              <Ionicons name={i === 0 ? "copy-outline" : "videocam-outline"} size={14} color={cameraFilter === i ? "#fff" : Colors.textSecondary} />
              <Text style={[styles.filterText, cameraFilter === i && styles.filterTextActive]}>{f}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section }) => (
          <Pressable style={styles.sectionHeader} onPress={() => toggleCollapse(section.title)}>
            <Ionicons name="calendar-outline" size={16} color={Colors.primary} />
            <Text style={styles.sectionTitle}>{section.displayTitle}</Text>
            <Text style={styles.sectionCount}>{section.count} recording{section.count !== 1 ? "s" : ""}</Text>
            <Ionicons name={collapsedDates.has(section.title) ? "chevron-down" : "chevron-up"} size={16} color={Colors.textTertiary} />
          </Pressable>
        )}
        renderItem={({ item }) => {
          const isEmergency = item.type === "emergency";
          return (
            <Pressable
              style={({ pressed }) => [styles.recordingCard, pressed && { opacity: 0.9, transform: [{ scale: 0.98 }] }]}
              onPress={() => router.push({ pathname: "/video-player", params: { id: item.id } })}
            >
              <View style={[styles.thumbnail, isEmergency && styles.thumbnailEmergency]}>
                <Ionicons name={isEmergency ? "warning" : "videocam"} size={20} color={isEmergency ? Colors.accent : Colors.textTertiary} />
              </View>
              <View style={styles.info}>
                <View style={styles.topRow}>
                  <Text style={styles.time}>{item.time}</Text>
                  {isEmergency && <View style={styles.badge}><Text style={styles.badgeText}>Emergency</Text></View>}
                </View>
                <View style={styles.metaRow}>
                  <View style={styles.metaItem}><Ionicons name="time-outline" size={12} color={Colors.textTertiary} /><Text style={styles.metaText}>{item.duration}</Text></View>
                  <View style={styles.metaItem}><Ionicons name="videocam-outline" size={12} color={Colors.textTertiary} /><Text style={styles.metaText}>{item.camera}</Text></View>
                </View>
              </View>
              <Pressable
                style={({ pressed }) => [styles.downloadBtn, pressed && { opacity: 0.7 }]}
                onPress={(e) => { e.stopPropagation(); handleDownload(item); }}
                hitSlop={8}
              >
                <Ionicons name="download-outline" size={20} color={Colors.primary} />
              </Pressable>
              <Ionicons name="play-circle" size={28} color={Colors.primary} />
            </Pressable>
          );
        }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="videocam-off-outline" size={48} color={Colors.textTertiary} />
            <Text style={styles.emptyText}>{selectedDate ? `No recordings for ${formatDate(selectedDate)}` : "No recordings found"}</Text>
            {selectedDate && (
              <Pressable onPress={() => setSelectedDate(null)} style={styles.emptyBtn}>
                <Text style={styles.emptyBtnText}>View all recordings</Text>
              </Pressable>
            )}
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  headerPad: { paddingHorizontal: 20 },
  title: { fontSize: 22, fontFamily: "Inter_700Bold", color: Colors.text, marginBottom: 14 },
  dateStrip: { backgroundColor: Colors.surface, borderRadius: 14, padding: 12, marginBottom: 12, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 1, flexDirection: "row", alignItems: "center" },
  weekArrow: { padding: 4 },
  monthLabel: { position: "absolute", top: 8, left: 0, right: 0, textAlign: "center", fontSize: 12, fontFamily: "Inter_600SemiBold", color: Colors.textSecondary },
  weekRow: { flex: 1, flexDirection: "row", justifyContent: "space-around", marginTop: 10 },
  dayCell: { alignItems: "center", gap: 3, paddingVertical: 4, paddingHorizontal: 4, borderRadius: 10 },
  dayCellSelected: { backgroundColor: Colors.primary + "10" },
  dayLabel: { fontSize: 10, fontFamily: "Inter_500Medium", color: Colors.textTertiary },
  dayLabelSelected: { color: Colors.primary },
  dayNumWrap: { width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  dayNumSelected: { backgroundColor: Colors.primary },
  dayNumToday: { borderWidth: 1.5, borderColor: Colors.primary },
  dayNum: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text },
  dayNumTextSelected: { color: "#fff" },
  dayDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: Colors.primary, marginTop: 1 },
  dayDotSelected: { backgroundColor: "#fff" },
  clearDate: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 6, marginBottom: 8 },
  clearDateText: { fontSize: 12, fontFamily: "Inter_500Medium", color: Colors.primary },
  searchWrap: { flexDirection: "row", alignItems: "center", backgroundColor: Colors.surface, borderRadius: 12, paddingHorizontal: 14, height: 44, gap: 8, marginBottom: 14, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  searchInput: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.text },
  tabs: { flexDirection: "row", backgroundColor: Colors.surfaceSecondary, borderRadius: 10, padding: 3, marginBottom: 12 },
  tab: { flex: 1, paddingVertical: 8, borderRadius: 8, alignItems: "center" },
  tabActive: { backgroundColor: Colors.surface, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 2, elevation: 1 },
  tabText: { fontSize: 12, fontFamily: "Inter_500Medium", color: Colors.textSecondary },
  tabTextActive: { color: Colors.text, fontFamily: "Inter_600SemiBold" },
  filterRow: { flexDirection: "row", gap: 8, marginBottom: 8 },
  filterChip: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.borderLight },
  filterChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  filterText: { fontSize: 12, fontFamily: "Inter_500Medium", color: Colors.textSecondary },
  filterTextActive: { color: "#fff" },
  list: { paddingHorizontal: 20, paddingBottom: 120 },
  sectionHeader: { flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.borderLight },
  sectionTitle: { fontSize: 15, fontFamily: "Inter_700Bold", color: Colors.text, flex: 1 },
  sectionCount: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  recordingCard: { flexDirection: "row", alignItems: "center", backgroundColor: Colors.surface, borderRadius: 14, padding: 12, gap: 10, marginTop: 8, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  thumbnail: { width: 48, height: 48, borderRadius: 12, backgroundColor: Colors.surfaceSecondary, alignItems: "center", justifyContent: "center" },
  thumbnailEmergency: { backgroundColor: "#FEE2E2" },
  info: { flex: 1, gap: 4 },
  topRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  time: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text },
  badge: { backgroundColor: Colors.accent, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  badgeText: { fontSize: 9, fontFamily: "Inter_600SemiBold", color: Colors.surface },
  metaRow: { flexDirection: "row", gap: 12 },
  metaItem: { flexDirection: "row", alignItems: "center", gap: 3 },
  metaText: { fontSize: 11, fontFamily: "Inter_400Regular", color: Colors.textTertiary, textTransform: "capitalize" },
  downloadBtn: { width: 36, height: 36, borderRadius: 10, backgroundColor: Colors.primary + "10", alignItems: "center", justifyContent: "center" },
  empty: { alignItems: "center", justifyContent: "center", paddingTop: 60, gap: 12 },
  emptyText: { fontSize: 15, fontFamily: "Inter_500Medium", color: Colors.textTertiary, textAlign: "center" },
  emptyBtn: { marginTop: 8, paddingHorizontal: 16, paddingVertical: 8, backgroundColor: Colors.primary, borderRadius: 8 },
  emptyBtnText: { fontSize: 13, fontFamily: "Inter_500Medium", color: "#fff" },
});
