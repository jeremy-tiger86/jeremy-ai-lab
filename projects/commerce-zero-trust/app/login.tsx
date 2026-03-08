import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';

export default function Login() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>
                    우리 동네{'\n'}
                    <Text style={styles.highlight}>무료 나눔</Text> 시작하기
                </Text>
                <Text style={styles.subtitle}>
                    버려지는 식재료 없이,{'\n'}30초 만에 이웃에게 나누세요.
                </Text>
            </View>

            <View style={styles.buttonContainer}>
                {/* 카카오 로그인 (Zero-Effort) */}
                <TouchableOpacity
                    style={[styles.btn, styles.kakaoBtn]}
                    activeOpacity={0.8}
                    onPress={() => router.push('/main')}
                >
                    <Text style={[styles.btnText, styles.kakaoText]}>카카오로 3초 만에 시작하기</Text>
                </TouchableOpacity>

                {/* 구글 로그인 */}
                <TouchableOpacity
                    style={[styles.btn, styles.googleBtn]}
                    activeOpacity={0.8}
                    onPress={() => router.push('/main')}
                >
                    <Text style={[styles.btnText, styles.googleText]}>구글로 시작하기</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>로그인하면 이용약관 및 개인정보처리방침에 동의하게 됩니다.</Text>
                <View style={styles.linkContainer}>
                    <TouchableOpacity onPress={() => router.push('/signup')}>
                        <Text style={styles.linkText}>이메일로 회원가입</Text>
                    </TouchableOpacity>
                    <View style={styles.divider} />
                    <TouchableOpacity onPress={() => router.push('/find-pw')}>
                        <Text style={styles.linkText}>비밀번호 찾기</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 24,
        justifyContent: 'space-between',
        paddingVertical: 60,
    },
    header: {
        marginTop: 80,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#333333',
        lineHeight: 42,
        marginBottom: 16,
    },
    highlight: {
        color: '#2ECC71', // Safety Green
    },
    subtitle: {
        fontSize: 18,
        color: '#666666',
        lineHeight: 26,
    },
    buttonContainer: {
        width: '100%',
        gap: 12,
    },
    btn: {
        height: 56,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
    },
    kakaoBtn: {
        backgroundColor: '#FEE500', // Kakao Yellow
    },
    googleBtn: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    btnText: {
        fontSize: 16,
        fontWeight: '600',
    },
    kakaoText: {
        color: '#000000',
    },
    googleText: {
        color: '#333333',
    },
    footer: {
        alignItems: 'center',
        gap: 16,
    },
    footerText: {
        fontSize: 12,
        color: '#999999',
        textAlign: 'center',
    },
    linkContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    linkText: {
        fontSize: 14,
        color: '#666666',
        textDecorationLine: 'underline',
    },
    divider: {
        width: 1,
        height: 12,
        backgroundColor: '#CCCCCC',
    }
});
