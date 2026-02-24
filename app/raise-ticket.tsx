import { useState } from "react";
import { StyleSheet, Text, View, TextInput, Pressable, Platform, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Crypto from "expo-crypto";
import Colors from "@/constants/colors";

export default function RaiseTicketScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const categories = ["Device Issue", "App Bug", "Billing", "Feature Request", "Other"];

  const handleSubmit = () => {
    const id = "TKT-" + Crypto.randomUUID().slice(0, 8).toUpperCase();
    setTicketId(id);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <View style={[styles.container, { paddingTop: topPadding + 8 }]}>
        <View style={styles.header}>
          <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color={Colors.text} />
          </Pressable>
          <Text style={styles.headerTitle}>Ticket Raised</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.successCenter}>
          <View style={styles.successIcon}><Ionicons name="checkmark-circle" size={64} color={Colors.successLight} /></View>
          <Text style={styles.successTitle}>Ticket Submitted!</Text>
          <Text style={styles.successSubtext}>Your support ticket has been created successfully</Text>
          <View style={styles.ticketIdBox}>
            <Text style={styles.ticketIdLabel}>Ticket ID</Text>
            <Text style={styles.ticketIdValue}>{ticketId}</Text>
          </View>
          <Text style={styles.successNote}>Our team will get back to you within 24-48 hours</Text>
          <Pressable style={({ pressed }) => [styles.doneBtn, pressed && { opacity: 0.9 }]} onPress={() => router.back()}>
            <Text style={styles.doneBtnText}>Done</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: topPadding + 8 }]}>
      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>Raise a Ticket</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.form} showsVerticalScrollIndicator={false}>
        <Text style={styles.label}>Category</Text>
        <View style={styles.categoryGroup}>
          {categories.map((cat) => (
            <Pressable key={cat} style={[styles.categoryBtn, category === cat && styles.categoryBtnActive]} onPress={() => setCategory(cat)}>
              <Text style={[styles.categoryText, category === cat && styles.categoryTextActive]}>{cat}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Subject</Text>
        <TextInput style={styles.input} placeholder="Brief description of the issue" placeholderTextColor={Colors.textTertiary} value={subject} onChangeText={setSubject} />

        <Text style={styles.label}>Description</Text>
        <TextInput style={[styles.input, styles.textArea]} placeholder="Describe your issue in detail..." placeholderTextColor={Colors.textTertiary} value={description} onChangeText={setDescription} multiline textAlignVertical="top" />

        <Pressable style={({ pressed }) => [styles.submitBtn, pressed && { opacity: 0.9 }, (!subject || !description || !category) && styles.submitBtnDisabled]} onPress={handleSubmit} disabled={!subject || !description || !category}>
          <Text style={styles.submitBtnText}>Submit Ticket</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, marginBottom: 16 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surface, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 18, fontFamily: "Inter_700Bold", color: Colors.text },
  form: { paddingHorizontal: 20, paddingBottom: 40 },
  label: { fontSize: 14, fontFamily: "Inter_600SemiBold", color: Colors.text, marginBottom: 8, marginTop: 16 },
  input: { backgroundColor: Colors.surface, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.text, borderWidth: 1, borderColor: Colors.borderLight },
  textArea: { height: 120, paddingTop: 12 },
  categoryGroup: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  categoryBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.borderLight },
  categoryBtnActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  categoryText: { fontSize: 13, fontFamily: "Inter_500Medium", color: Colors.text },
  categoryTextActive: { color: "#fff" },
  submitBtn: { backgroundColor: Colors.primary, paddingVertical: 14, borderRadius: 12, alignItems: "center", marginTop: 24 },
  submitBtnDisabled: { opacity: 0.5 },
  submitBtnText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: "#fff" },
  successCenter: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 40 },
  successIcon: { marginBottom: 16 },
  successTitle: { fontSize: 22, fontFamily: "Inter_700Bold", color: Colors.text, marginBottom: 6 },
  successSubtext: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.textSecondary, textAlign: "center", marginBottom: 20 },
  ticketIdBox: { backgroundColor: Colors.surfaceSecondary, paddingHorizontal: 24, paddingVertical: 14, borderRadius: 12, alignItems: "center", gap: 4, marginBottom: 16 },
  ticketIdLabel: { fontSize: 12, fontFamily: "Inter_400Regular", color: Colors.textSecondary },
  ticketIdValue: { fontSize: 20, fontFamily: "Inter_700Bold", color: Colors.primary },
  successNote: { fontSize: 13, fontFamily: "Inter_400Regular", color: Colors.textTertiary, textAlign: "center", marginBottom: 24 },
  doneBtn: { backgroundColor: Colors.primary, paddingHorizontal: 32, paddingVertical: 14, borderRadius: 12 },
  doneBtnText: { fontSize: 15, fontFamily: "Inter_600SemiBold", color: "#fff" },
});
