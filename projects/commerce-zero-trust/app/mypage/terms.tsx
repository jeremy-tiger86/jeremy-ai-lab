import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Terms() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>약관 및 정책</Text>
                <View style={{ width: 24 }} />
            </View>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.sectionTitle}>1. 서비스 이용약관</Text>
                <Text style={styles.text}>
                    본 서비스는 신뢰를 바탕으로 운영되는 이웃 간 직거래 플랫폼입니다.
                    거짓 정보를 게시하거나, 금지된 물품(가공식품 등)을 거래할 경우 제재를 받을 수 있습니다.
                </Text>
                <Text style={styles.sectionTitle}>2. 위치기반 서비스 이용약관</Text>
                <Text style={styles.text}>
                    사용자의 현재 위치를 기반으로 500m 이내의 이웃을 매칭해 드립니다.
                    위치 정보는 매칭 용도로만 사용되며 저장되지 않습니다.
                </Text>
            </ScrollView>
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
    content: { padding: 24 },
    sectionTitle: { fontSize: 16, fontWeight: 'bold', marginTop: 20, marginBottom: 10 },
    text: { fontSize: 14, color: '#666', lineHeight: 22 }
});
