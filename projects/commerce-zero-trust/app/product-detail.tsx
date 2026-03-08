import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Alert, Dimensions } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function ProductDetail() {
    const router = useRouter();
    const { id } = useLocalSearchParams();

    // Mock Data
    const product = {
        title: '양파 반 망 나눔해요',
        price: 0,
        description: '어제 코스트코에서 샀는데 너무 많아서 반 망 나눔합니다. 신선해요! 빨리 가져가실 분 찾아요.',
        image: 'https://via.placeholder.com/400x400/FF5733/FFFFFF?text=Onion',
        location: '역삼 1동',
        mannerTemp: 37.2,
        seller: '당근이',
    };

    return (
        <View style={styles.container}>
            <ScrollView>
                {/* Header Image */}
                <View style={styles.imageContainer}>
                    <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color="#FFF" />
                    </TouchableOpacity>
                </View>

                {/* Seller Info */}
                <View style={styles.profileSection}>
                    <View style={styles.profileRow}>
                        <View style={styles.avatarPlaceholder} />
                        <View>
                            <Text style={styles.sellerName}>{product.seller}</Text>
                            <Text style={styles.sellerLoc}>{product.location}</Text>
                        </View>
                    </View>
                    <View style={styles.mannerContainer}>
                        <Text style={styles.mannerTemp}>{product.mannerTemp}°C</Text>
                        <View style={styles.mannerBar}>
                            <View style={[styles.mannerFill, { width: `${(product.mannerTemp / 100) * 100}%` }]} />
                        </View>
                        <Text style={styles.mannerLabel}>매너온도 😉</Text>
                    </View>
                </View>

                <View style={styles.divider} />

                {/* Content */}
                <View style={styles.contentSection}>
                    <Text style={styles.title}>{product.title}</Text>
                    <Text style={styles.meta}>기타 중고물품 · 1분 전</Text>
                    <Text style={styles.description}>{product.description}</Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.reportSection}>
                    <Text style={styles.reportText}>이 게시글 신고하기</Text>
                </View>

            </ScrollView>

            {/* Bottom CTA */}
            <View style={styles.bottomBar}>
                <View style={styles.likeContainer}>
                    <Ionicons name="heart-outline" size={24} color="#666" />
                </View>
                <View style={styles.priceContainer}>
                    <Text style={styles.price}>
                        {product.price === 0 ? '무료나눔' : `${product.price.toLocaleString()}원`}
                    </Text>
                    <Text style={styles.priceLabel}>가격제안불가</Text>
                </View>
                <TouchableOpacity style={styles.chatBtn} onPress={() => Alert.alert('채팅', '채팅방으로 이동합니다.')}>
                    <Text style={styles.chatBtnText}>채팅하기</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    imageContainer: {
        width: width,
        height: width,
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 20,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileSection: {
        padding: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    profileRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    avatarPlaceholder: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#EEE',
    },
    sellerName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    sellerLoc: {
        fontSize: 12,
        color: '#666',
    },
    mannerContainer: {
        alignItems: 'flex-end',
    },
    mannerTemp: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2ECC71',
    },
    mannerBar: {
        width: 50,
        height: 4,
        backgroundColor: '#EEE',
        borderRadius: 2,
        marginVertical: 4,
        overflow: 'hidden',
    },
    mannerFill: {
        height: '100%',
        backgroundColor: '#2ECC71',
    },
    mannerLabel: {
        fontSize: 10,
        color: '#999',
    },
    divider: {
        height: 1,
        backgroundColor: '#F0F0F0',
        marginHorizontal: 20,
    },
    contentSection: {
        padding: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    meta: {
        fontSize: 12,
        color: '#999',
        marginBottom: 20,
    },
    description: {
        fontSize: 16,
        color: '#333',
        lineHeight: 24,
    },
    reportSection: {
        padding: 20,
        marginBottom: 80,
    },
    reportText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
        textDecorationLine: 'underline',
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 90,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#EEE',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    likeContainer: {
        paddingRight: 20,
        borderRightWidth: 1,
        borderRightColor: '#EEE',
    },
    priceContainer: {
        flex: 1,
        paddingLeft: 20,
    },
    price: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    priceLabel: {
        fontSize: 12,
        color: '#999',
    },
    chatBtn: {
        backgroundColor: '#2ECC71', // Safety Green
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
    },
    chatBtnText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
