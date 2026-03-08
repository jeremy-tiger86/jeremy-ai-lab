import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const MOCK_DATA = [
    { id: '1', title: '양파 반 망 나눔해요', price: 0, image: 'https://via.placeholder.com/300x300/FF5733/FFFFFF?text=Onion', time: '1분 전', distance: '50m' },
    { id: '2', title: '남은 치킨 반 마리', price: 5000, image: 'https://via.placeholder.com/300x400/C70039/FFFFFF?text=Chicken', time: '5분 전', distance: '120m' },
    { id: '3', title: '직접 농사지은 상추', price: 2000, image: 'https://via.placeholder.com/300x250/900C3F/FFFFFF?text=Lettuce', time: '10분 전', distance: '200m' },
    { id: '4', title: '사과 3개 급처', price: 3000, image: 'https://via.placeholder.com/300x350/581845/FFFFFF?text=Apple', time: '20분 전', distance: '350m' },
    { id: '5', title: '유통기한 임박 우유', price: 1000, image: 'https://via.placeholder.com/300x300/2ECC71/FFFFFF?text=Milk', time: '30분 전', distance: '480m' },
];

export default function Main() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.locationContainer}>
                    <Text style={styles.locationText}>역삼 1동</Text>
                    <Ionicons name="chevron-down" size={16} color="#333" />
                </View>
                <TouchableOpacity>
                    <Ionicons name="notifications-outline" size={24} color="#333" />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Zero-Effort Trust: 500m Map Visualization (Hero) */}
                <View style={styles.heroSection}>
                    <View style={styles.mapVisual}>
                        <View style={styles.radarCircle}>
                            <View style={styles.radarDot} />
                        </View>
                        <Text style={styles.mapText}>내 슬리퍼 반경 <Text style={styles.highlight}>500m</Text></Text>
                    </View>
                    <Text style={styles.heroSubText}>지금 바로 거래 가능한 이웃이 12명 있어요!</Text>
                </View>

                {/* Product List (Image Focused) */}
                <Text style={styles.sectionTitle}>방금 올라온 물건 🔥</Text>
                <View style={styles.grid}>
                    {MOCK_DATA.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.card}
                            activeOpacity={0.9}
                            onPress={() => router.push({ pathname: '/product-detail', params: { id: item.id } })}
                        >
                            <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="cover" />
                            <View style={styles.cardInfo}>
                                <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
                                <View style={styles.cardRow}>
                                    <Text style={[styles.cardPrice, item.price === 0 && styles.freePrice]}>
                                        {item.price === 0 ? '나눔🧡' : `${item.price.toLocaleString()}원`}
                                    </Text>
                                    <Text style={styles.cardMeta}>{item.time} · {item.distance}</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>

            {/* Floating Action Button (Write) */}
            <TouchableOpacity
                style={styles.fab}
                activeOpacity={0.9}
                onPress={() => router.push('/product-register')}
            >
                <Ionicons name="add" size={32} color="#FFFFFF" />
            </TouchableOpacity>

            {/* Bottom Tab Bar Placeholder */}
            <View style={styles.tabBar}>
                <TouchableOpacity style={styles.tabItem}><Ionicons name="home" size={24} color="#2ECC71" /><Text style={[styles.tabText, styles.activeTab]}>홈</Text></TouchableOpacity>
                <TouchableOpacity style={styles.tabItem}><Ionicons name="location-outline" size={24} color="#999" /><Text style={styles.tabText}>내 근처</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => router.push('/chat')} style={styles.tabItem}><Ionicons name="chatbubble-outline" size={24} color="#999" /><Text style={styles.tabText}>채팅</Text></TouchableOpacity>
                <TouchableOpacity
                    style={styles.tabItem}
                    onPress={() => router.push('/mypage')}
                >
                    <Ionicons name="person-outline" size={24} color="#999" />
                    <Text style={styles.tabText}>나의 당근</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 16,
        backgroundColor: '#FFFFFF',
    },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    locationText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    scrollContent: {
        paddingBottom: 100,
    },
    heroSection: {
        backgroundColor: '#E8F5E9',
        padding: 24,
        alignItems: 'center',
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        marginBottom: 24,
    },
    mapVisual: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 8,
    },
    radarCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: 'rgba(46, 204, 113, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    radarDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#2ECC71',
    },
    mapText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    highlight: {
        color: '#2ECC71',
    },
    heroSubText: {
        fontSize: 14,
        color: '#666',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginLeft: 20,
        marginBottom: 16,
        color: '#333',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 16,
        gap: 12,
    },
    card: {
        width: (width - 44) / 2,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        overflow: 'hidden',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
        marginBottom: 12,
    },
    cardImage: {
        width: '100%',
        height: 160,
        backgroundColor: '#EEE',
    },
    cardInfo: {
        padding: 12,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
        marginBottom: 6,
    },
    cardRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cardPrice: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    freePrice: {
        color: '#2ECC71', // Safety Green
    },
    cardMeta: {
        fontSize: 12,
        color: '#999',
    },
    fab: {
        position: 'absolute',
        bottom: 90,
        right: 20,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#2ECC71', // Safety Green (Brand CTA)
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    },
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
    tabItem: {
        alignItems: 'center',
    },
    tabText: {
        fontSize: 10,
        marginTop: 4,
        color: '#999',
    },
    activeTab: {
        color: '#2ECC71',
        fontWeight: 'bold',
    },
});
