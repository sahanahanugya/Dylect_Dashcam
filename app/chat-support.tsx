import { useState, useRef } from "react";
import { StyleSheet, Text, View, TextInput, Pressable, Platform, FlatList, KeyboardAvoidingView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  time: string;
}

const autoReplies = [
  "Thank you for reaching out! How can I help you today?",
  "I understand. Let me look into that for you.",
  "Could you provide more details about the issue you're experiencing?",
  "I've noted your concern. Our technical team will review this.",
  "Is there anything else I can help you with?",
];

export default function ChatSupportScreen() {
  const insets = useSafeAreaInsets();
  const topPadding = Platform.OS === "web" ? 67 : insets.top;
  const bottomPadding = Platform.OS === "web" ? 34 : insets.bottom;
  const [messages, setMessages] = useState<Message[]>([
    { id: "0", text: "Hi! Welcome to Dylect Support. How can I assist you today?", isUser: false, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
  ]);
  const [input, setInput] = useState("");
  const replyIndex = useRef(0);
  const flatListRef = useRef<FlatList>(null);

  const sendMessage = () => {
    if (!input.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg: Message = { id: Date.now().toString(), text: input.trim(), isUser: true, time: now };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const reply = autoReplies[replyIndex.current % autoReplies.length];
      replyIndex.current++;
      const botMsg: Message = { id: (Date.now() + 1).toString(), text: reply, isUser: false, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
      setMessages((prev) => [...prev, botMsg]);
    }, 1200);
  };

  return (
    <KeyboardAvoidingView style={[styles.container, { paddingTop: topPadding + 8 }]} behavior={Platform.OS === "ios" ? "padding" : "height"} keyboardVerticalOffset={90}>
      <View style={styles.header}>
        <Pressable style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.7 }]} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Dylect Support</Text>
          <View style={styles.onlineRow}><View style={styles.onlineDot} /><Text style={styles.onlineText}>Online</Text></View>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        scrollEnabled={!!messages.length}
        contentContainerStyle={styles.messageList}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
        renderItem={({ item }) => (
          <View style={[styles.msgRow, item.isUser && styles.msgRowUser]}>
            {!item.isUser && (
              <View style={styles.botAvatar}><Ionicons name="headset" size={16} color={Colors.surface} /></View>
            )}
            <View style={[styles.msgBubble, item.isUser ? styles.userBubble : styles.botBubble]}>
              <Text style={[styles.msgText, item.isUser && { color: "#fff" }]}>{item.text}</Text>
              <Text style={[styles.msgTime, item.isUser && { color: "rgba(255,255,255,0.6)" }]}>{item.time}</Text>
            </View>
          </View>
        )}
      />

      <View style={[styles.inputBar, { paddingBottom: bottomPadding + 8 }]}>
        <TextInput style={styles.textInput} placeholder="Type a message..." placeholderTextColor={Colors.textTertiary} value={input} onChangeText={setInput} onSubmitEditing={sendMessage} returnKeyType="send" />
        <Pressable style={({ pressed }) => [styles.sendBtn, pressed && { opacity: 0.9 }, !input.trim() && { opacity: 0.5 }]} onPress={sendMessage} disabled={!input.trim()}>
          <Ionicons name="send" size={18} color="#fff" />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, marginBottom: 8, gap: 12 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surface, alignItems: "center", justifyContent: "center" },
  headerCenter: { flex: 1, alignItems: "center" },
  headerTitle: { fontSize: 16, fontFamily: "Inter_700Bold", color: Colors.text },
  onlineRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.successLight },
  onlineText: { fontSize: 11, fontFamily: "Inter_400Regular", color: Colors.successLight },
  messageList: { paddingHorizontal: 20, paddingBottom: 8, gap: 10 },
  msgRow: { flexDirection: "row", alignItems: "flex-end", gap: 8 },
  msgRowUser: { flexDirection: "row-reverse" },
  botAvatar: { width: 28, height: 28, borderRadius: 14, backgroundColor: Colors.primary, alignItems: "center", justifyContent: "center" },
  msgBubble: { maxWidth: "75%", paddingHorizontal: 14, paddingVertical: 10, borderRadius: 16 },
  botBubble: { backgroundColor: Colors.surface, borderBottomLeftRadius: 4 },
  userBubble: { backgroundColor: Colors.primary, borderBottomRightRadius: 4 },
  msgText: { fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.text, lineHeight: 20 },
  msgTime: { fontSize: 10, fontFamily: "Inter_400Regular", color: Colors.textTertiary, marginTop: 4, alignSelf: "flex-end" },
  inputBar: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingTop: 8, gap: 8, backgroundColor: Colors.surface, borderTopWidth: 1, borderTopColor: Colors.borderLight },
  textInput: { flex: 1, backgroundColor: Colors.surfaceSecondary, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, fontSize: 14, fontFamily: "Inter_400Regular", color: Colors.text },
  sendBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.primary, alignItems: "center", justifyContent: "center" },
});
