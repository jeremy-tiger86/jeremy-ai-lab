import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function PurchaseHistory() {
    const router = useRouter();

    const BUY_DATA = [
        { id: '1', title: '자전거 자물쇠', price: 3000, status: '거래완료', date: '2026.01.20' },
    ];

    const renderItem = ({ item }) => (
        <View style={styles.item}>
            <Image source={{ uri: 'https://via.placeholder.com/80' }} style={styles.image} />
            <View style={styles.info}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.meta}>{item.date} · {item.status}</Text>
                <Text style={styles.price}>{item.price === 0 ? '무료나눔' : `${item.price}원`}</Text>
            </View>
            <TouchableOpacity style={styles.reviewBtn}>
                <Text style={styles.reviewText}>후기 쓰기</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>구매내역</Text>
                <View style={{ width: 24 }} />
            </View>
            <FlatList
                data={BUY_DATA}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
                ListEmptyComponent={<Text style={styles.empty}>구매 내역이 없습니다.</Text>}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#FFF' },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 60,
        paddingBottom: 20,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
    },
    headerTitle: { fontSize: 18, fontWeight: 'bold' },
    list: { padding: 20 },
    item: {
        flexDirection: 'row',
        marginBottom: 20,
        alignItems: 'center',
    },
    image: { width: 70, height: 70, borderRadius: 8, backgroundColor: '#EEE', marginRight: 12 },
    info: { flex: 1 },
    title: { fontSize: 16, color: '#333' },
    meta: { fontSize: 12, color: '#999', marginVertical: 4 },
    price: { fontSize: 14, fontWeight: 'bold', color: '#333' },
    reviewBtn: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderWidth: 1,
        borderColor: '#EEE',
        borderRadius: 4,
    },
    reviewText: { fontSize: 12, color: '#333' },
    empty: { textAlign: 'center', color: '#999', marginTop: 50 }
});
