import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function PhoneAuth() {
    const router = useRouter();
    const [phoneNumber, setPhoneNumber] = useState('');
    const [code, setCode] = useState('');
    const [isCodeSent, setIsCodeSent] = useState(false);

    const handleSendCode = () => {
        if (phoneNumber.length < 10) {
            Alert.alert('알림', '올바른 휴대폰 번호를 입력해주세요.');
            return;
        }
        setIsCodeSent(true);
        Alert.alert('알림', '인증번호가 발송되었습니다. (테스트: 1234)');
    };

    const handleVerify = () => {
        if (code === '1234') {
            Alert.alert('성공', '인증이 완료되었습니다.', [
                { text: '확인', onPress: () => router.back() }
            ]);
        } else {
            Alert.alert('오류', '인증번호가 일치하지 않습니다.');
        }
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                <Ionicons name="close" size={24} color="#333" />
            </TouchableOpacity>

            <Text style={styles.title}>휴대폰 본인 인증</Text>
            <Text style={styles.subtitle}>
                안전한 거래를 위해{'\n'}본인 명의의 휴대폰으로 인증해주세요.
            </Text>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>휴대폰 번호</Text>
                <View style={styles.row}>
                    <TextInput
                        style={[styles.input, styles.flexInput]}
                        placeholder="01012345678"
                        keyboardType="number-pad"
                        value={phoneNumber}
                        onChangeText={setPhoneNumber}
                    />
                    <TouchableOpacity
                        style={[styles.smallBtn, isCodeSent ? styles.disabledBtn : null]}
                        onPress={handleSendCode}
                        disabled={isCodeSent}
                    >
                        <Text style={styles.smallBtnText}>
                            {isCodeSent ? '재전송' : '인증요청'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>

            {isCodeSent && (
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>인증번호</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="인증번호 4자리"
                        keyboardType="number-pad"
                        value={code}
                        onChangeText={setCode}
                    />
                    <Text style={styles.timer}>남은 시간 02:59</Text>
                </View>
            )}

            <TouchableOpacity
                style={[styles.confirmBtn, !isCodeSent ? styles.confirmBtnDisabled : null]}
                onPress={handleVerify}
                disabled={!isCodeSent}
            >
                <Text style={styles.confirmBtnText}>인증 완료</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 24,
        paddingTop: 60,
    },
    backButton: {
        marginBottom: 20,
        alignSelf: 'flex-start',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        lineHeight: 22,
        marginBottom: 40,
    },
    inputGroup: {
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        color: '#333',
        fontWeight: '600',
        marginBottom: 8,
    },
    row: {
        flexDirection: 'row',
        gap: 8,
    },
    input: {
        height: 50,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 16,
        backgroundColor: '#FAFAFA',
    },
    flexInput: {
        flex: 1,
    },
    smallBtn: {
        width: 80,
        height: 50,
        backgroundColor: '#333',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    disabledBtn: {
        backgroundColor: '#999',
    },
    smallBtnText: {
        color: '#FFF',
        fontWeight: '600',
        fontSize: 14,
    },
    timer: {
        marginTop: 8,
        fontSize: 12,
        color: '#2ECC71', // Safety Green
    },
    confirmBtn: {
        height: 56,
        backgroundColor: '#2ECC71', // Safety Green
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
    },
    confirmBtnDisabled: {
        backgroundColor: '#E0E0E0',
    },
    confirmBtnText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
