import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Signup() {
    const router = useRouter();
    const [isPhoneVerified, setIsPhoneVerified] = useState(false);

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                <Ionicons name="arrow-back" size={24} color="#333" />
            </TouchableOpacity>

            <Text style={styles.title}>회원가입</Text>
            <Text style={styles.subtitle}>
                <Text style={styles.highlight}>3초 만에</Text> 시작하고 무료 나눔을 경험하세요.
            </Text>

            {/* Social Join (Primary Trigger) */}
            <View style={styles.socialContainer}>
                <TouchableOpacity style={[styles.socialBtn, styles.kakaoBtn]} activeOpacity={0.8}>
                    <Text style={styles.kakaoText}>카카오로 가입하기</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.socialBtn, styles.googleBtn]} activeOpacity={0.8}>
                    <Text style={styles.googleText}>구글로 가입하기</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>또는</Text>
                <View style={styles.dividerLine} />
            </View>

            {/* Manual Input Fields */}
            <View style={styles.inputContainer}>
                <Text style={styles.label}>이메일</Text>
                <TextInput
                    style={styles.input}
                    placeholder="email@example.com"
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <Text style={styles.label}>비밀번호</Text>
                <TextInput
                    style={styles.input}
                    placeholder="비밀번호 입력"
                    secureTextEntry
                />

                <Text style={styles.label}>닉네임</Text>
                <TextInput
                    style={styles.input}
                    placeholder="이웃에게 불릴 이름"
                />

                {/* Phone Auth Trigger */}
                <Text style={styles.label}>휴대폰 본인 인증</Text>
                <TouchableOpacity
                    style={[styles.authBtn, isPhoneVerified ? styles.authBtnVerified : null]}
                    onPress={() => router.push('/phone-auth')}
                >
                    <Text style={[styles.authBtnText, isPhoneVerified ? styles.authBtnTextVerified : null]}>
                        {isPhoneVerified ? '인증 완료 ✅' : '휴대폰 인증하기'}
                    </Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={styles.completeBtn}
                onPress={() => router.push('/main')}
            >
                <Text style={styles.completeBtnText}>가입 완료</Text>
            </TouchableOpacity>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 40,
    },
    backButton: {
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 30,
    },
    highlight: {
        color: '#2ECC71',
        fontWeight: 'bold',
    },
    socialContainer: {
        gap: 12,
        marginBottom: 30,
    },
    socialBtn: {
        height: 50,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    kakaoBtn: { backgroundColor: '#FEE500' },
    googleBtn: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DDD' },
    kakaoText: { color: '#000', fontWeight: '600' },
    googleText: { color: '#333', fontWeight: '600' },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#EEE',
    },
    dividerText: {
        marginHorizontal: 10,
        color: '#999',
        fontSize: 12,
    },
    inputContainer: {
        gap: 16,
        marginBottom: 40,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: -8,
    },
    input: {
        height: 50,
        borderWidth: 1,
        borderColor: '#EEE',
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 16,
        backgroundColor: '#FAFAFA',
    },
    authBtn: {
        height: 50,
        borderWidth: 1,
        borderColor: '#2ECC71',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFF',
    },
    authBtnVerified: {
        backgroundColor: '#E8F5E9',
        borderColor: '#E8F5E9',
    },
    authBtnText: {
        color: '#2ECC71',
        fontWeight: '600',
        fontSize: 16,
    },
    authBtnTextVerified: {
        color: '#2ECC71',
    },
    completeBtn: {
        height: 56,
        backgroundColor: '#2ECC71',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 'auto',
    },
    completeBtnText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
