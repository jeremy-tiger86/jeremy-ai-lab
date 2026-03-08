import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function ChatList() {
  const router = useRouter();

  const CHAT_DATA = [
    { id: '1', name: '당근이', message: '네, 지금 거래 가능합니다!', time: '방금 전', unread: 2, image: 'https://via.placeholder.com/80' },
    { id: '2', name: '나눔천사', message: '장소가 어디인가요?', time: '1시간 전', unread: 0, image: 'https://via.placeholder.com/80' },
  ];

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => router.push({ pathname: '/chat/[id]', params: { id: item.id } })}
    >
      <Image source={{ uri: item.image }} style={styles.avatar} />
      <View style={styles.info}>
        <View style={styles.row}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>
        <Text style={styles.message} numberOfLines={1}>{item.message}</Text>
      </View>
      {item.unread > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.unread}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>채팅</Text>
      </View>
      <FlatList
        data={CHAT_DATA}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
      />

      {/* Bottom Tab Bar (consistent with other screens) */}
      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.tabItem} onPress={() => router.push('/main')}><Ionicons name="home-outline" size={24} color="#999" /><Text style={styles.tabText}>홈</Text></TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}><Ionicons name="location-outline" size={24} color="#999" /><Text style={styles.tabText}>내 근처</Text></TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}><Ionicons name="chatbubble" size={24} color="#2ECC71" /><Text style={[styles.tabText, styles.activeTab]}>채팅</Text></TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => router.push('/mypage')}><Ionicons name="person-outline" size={24} color="#999" /><Text style={styles.tabText}>나의 당근</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: {
    paddingTop: 60,
    paddingBottom: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  list: { padding: 0 },
  item: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F8F9FA',
  },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#EEE', marginRight: 16 },
  info: { flex: 1, marginRight: 10 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#333', marginRight: 8 },
  time: { fontSize: 12, color: '#999' },
  message: { fontSize: 14, color: '#666' },
  badge: {
    backgroundColor: '#2ECC71', // Safety Green
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  badgeText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
  tabItem: { alignItems: 'center' },
  tabText: { fontSize: 10, marginTop: 4, color: '#999' },
  activeTab: { color: '#2ECC71', fontWeight: 'bold' },
});
