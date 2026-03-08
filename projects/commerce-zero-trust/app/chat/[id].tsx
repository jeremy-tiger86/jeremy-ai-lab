import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function ChatDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [text, setText] = useState('');

  const [messages, setMessages] = useState([
    { id: '1', text: '안녕하세요! 양파 아직 있나요?', sender: 'me', time: '오후 2:00' },
    { id: '2', text: '네, 지금 거래 가능합니다!', sender: 'other', time: '오후 2:01' },
    { id: '3', text: '어디서 뵐까요?', sender: 'me', time: '오후 2:02' },
  ]);

  const handleSend = () => {
    if (text.trim().length === 0) return;
    setMessages([...messages, {
      id: Date.now().toString(),
      text: text,
      sender: 'me',
      time: '방금'
    }]);
    setText('');
  };

  const renderItem = ({ item }) => {
    const isMe = item.sender === 'me';
    return (
      <View style={[styles.msgContainer, isMe ? styles.myMsgContainer : styles.otherMsgContainer]}>
        <View style={[styles.bubble, isMe ? styles.myBubble : styles.otherBubble]}>
          <Text style={[styles.msgText, isMe ? styles.myMsgText : styles.otherMsgText]}>{item.text}</Text>
        </View>
        <Text style={styles.timeText}>{item.time}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>당근이</Text>
        <View style={styles.mannerBadge}>
          <Text style={styles.mannerText}>37.2°C</Text>
        </View>
      </View>

      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
      />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={0}>
        <View style={styles.inputBar}>
          <TouchableOpacity style={styles.plusBtn}>
            <Ionicons name="add" size={24} color="#999" />
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="메시지 보내기"
            value={text}
            onChangeText={setText}
          />
          <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
            <Ionicons name="send" size={20} color="#2ECC71" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    gap: 12,
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  mannerBadge: {
    backgroundColor: '#F0FDF4',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  mannerText: { color: '#2ECC71', fontWeight: 'bold', fontSize: 12 },
  list: { padding: 20 },
  msgContainer: { marginBottom: 16, maxWidth: '80%' },
  myMsgContainer: { alignSelf: 'flex-end', alignItems: 'flex-end' },
  otherMsgContainer: { alignSelf: 'flex-start', alignItems: 'flex-start' },
  bubble: { padding: 12, borderRadius: 16 },
  myBubble: { backgroundColor: '#2ECC71', borderTopRightRadius: 2 },
  otherBubble: { backgroundColor: '#F0F0F0', borderTopLeftRadius: 2 },
  msgText: { fontSize: 16, lineHeight: 22 },
  myMsgText: { color: '#FFF' },
  otherMsgText: { color: '#333' },
  timeText: { fontSize: 11, color: '#999', marginTop: 4 },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    backgroundColor: '#FFF',
    paddingBottom: 30,
  },
  plusBtn: { padding: 10 },
  input: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginHorizontal: 8,
    fontSize: 16,
  },
  sendBtn: { padding: 10 },
});
