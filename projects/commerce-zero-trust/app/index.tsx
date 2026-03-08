import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export default function Splash() {
    const router = useRouter();

    useEffect(() => {
        // 2.5초 후 로그인 화면으로 이동
        const timer = setTimeout(() => {
            router.replace('/login');
        }, 2500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <View style={styles.container}>
            {/* 500m 반경 시각화 (원 + 맵 느낌) */}
            <View style={styles.mapCircleOuter}>
                <View style={styles.mapCircleInner}>
                    <Text style={styles.emoji}>📍</Text>
                </View>
            </View>

            <Text style={styles.mainText}>내 슬리퍼 반경 500m</Text>
            <Text style={styles.subText}>동네이웃과 나누는 소중한 한 끼</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#2ECC71', // Safety Green
        justifyContent: 'center',
        alignItems: 'center',
    },
    mapCircleOuter: {
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 30,
    },
    mapCircleInner: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    emoji: {
        fontSize: 40,
    },
    mainText: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subText: {
        color: '#FFFFFF',
        fontSize: 16,
        opacity: 0.8,
    }
});
