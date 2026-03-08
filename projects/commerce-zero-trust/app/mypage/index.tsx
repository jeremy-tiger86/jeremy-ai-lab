import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function MyPage() {
    const router = useRouter();

    const MENU_ITEMS = [
        { label: '판매내역', icon: 'receipt-outline', route: '/mypage/sales' },
        { label: '구매내역', icon: 'bag-handle-outline', route: '/mypage/purchase' },
        { label: '관심목록', icon: 'heart-outline', route: '/mypage/likes' },
    ];

    const SERVICE_ITEMS = [
        { label: '동네생활 글', icon: 'document-text-outline' },
        { label: '약관 및 정책', icon: 'shield-checkmark-outline', route: '/mypage/terms' },
        { label: '공지사항', icon: 'megaphone-outline', route: '/mypage/notice' },
        { label: '의견 남기기', icon: 'mail-outline', route: '/mypage/feedback' },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>나의 당근</Text>
                <TouchableOpacity onPress={() => router.push('/mypage/settings')}>
                    <Ionicons name="settings-outline" size={24} color="#333" />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Profile Section */}
                <View style={styles.profileSection}>
                    <Image source={{ uri: 'https://via.placeholder.com/100' }} style={styles.profileImage} />
                    <View style={styles.profileInfo}>
                        <Text style={styles.nickname}>당근이</Text>
                        <View style={styles.levelBadge}>
                            <Text style={styles.levelText}>Level 3. 나눔천사 😇</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.editProfileBtn} onPress={() => router.push('/mypage/edit')}>
                        <Text style={styles.editProfileText}>프로필 수정</Text>
                    </TouchableOpacity>
                </View>

                {/* Manner Temp */}
                <View style={styles.mannerSection}>
                    <View style={styles.mannerRow}>
                        <Text style={styles.mannerLabel}>매너온도</Text>
                        <Text style={styles.mannerValue}>37.2°C</Text>
                    </View>
                    <View style={styles.mannerBarBg}>
                        <View style={[styles.mannerBarFill, { width: '37%' }]} />
                    </View>
                </View>

                <View style={styles.divider} />

                {/* Action Grid (Sales/Purchase/Likes) */}
                <View style={styles.menuGrid}>
                    {MENU_ITEMS.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.menuItem}
                            onPress={() => item.route && router.push(item.route)}
                        >
                            <View style={styles.iconCircle}>
                                <Ionicons name={item.icon} size={24} color="#2ECC71" />
                            </View>
                            <Text style={styles.menuText}>{item.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.divider} />

                {/* Service List */}
                <View style={styles.listSection}>
                    {SERVICE_ITEMS.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.listItem}
                            onPress={() => item.route && router.push(item.route)}
                        >
                            <View style={styles.listLeft}>
                                <Ionicons name={item.icon} size={22} color="#666" />
                                <Text style={styles.listText}>{item.label}</Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 60,
        paddingBottom: 20,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    content: {
        paddingBottom: 40,
    },
    profileSection: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 24,
    },
    profileImage: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#EEE',
        marginRight: 16,
    },
    profileInfo: {
        flex: 1,
    },
    nickname: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    levelBadge: {
        backgroundColor: '#E8F5E9', // Light Green
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
        alignSelf: 'flex-start',
    },
    levelText: {
        color: '#2ECC71', // Safety Green
        fontSize: 12,
        fontWeight: 'bold',
    },
    editProfileBtn: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: '#F0F0F0',
        borderRadius: 12,
    },
    editProfileText: {
        fontSize: 12,
        color: '#666',
    },
    mannerSection: {
        paddingHorizontal: 24,
        marginBottom: 24,
    },
    mannerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    mannerLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
    },
    mannerValue: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#2ECC71',
    },
    mannerBarBg: {
        height: 6,
        backgroundColor: '#EEE',
        borderRadius: 3,
        overflow: 'hidden',
    },
    mannerBarFill: {
        height: '100%',
        backgroundColor: '#2ECC71',
    },
    divider: {
        height: 8,
        backgroundColor: '#F8F9FA',
    },
    menuGrid: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 24,
    },
    menuItem: {
        alignItems: 'center',
    },
    iconCircle: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#F0FDF4', // Very Light Green
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    menuText: {
        fontSize: 14,
        color: '#333',
    },
    listSection: {
        padding: 20,
    },
    listItem: {
        paddingVertical: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },
    listLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    listText: {
        fontSize: 16,
        color: '#333',
    },
});
