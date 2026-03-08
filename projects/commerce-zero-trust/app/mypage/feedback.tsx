import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Feedback() {
    const router = useRouter();
    const [text, setText] = useState('');

    const handleSubmit = () => {
        Alert.alert('소중한 의견 감사합니다', '보내주신 의견은 서비스 개선에 참고하겠습니다.', [
            { text: '확인', onPress: () => router.back() }
        ]);
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>의견 보내기</Text>
                <TouchableOpacity onPress={handleSubmit}>
                    <Text style={styles.submitText}>보내기</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.content}>
                <Text style={styles.label}>어떤 점이 불편하셨나요?</Text>
                <TextInput
                    style={styles.input}
                    multiline
                    placeholder="자유롭게 의견을 적어주세요."
                    value={text}
                    onChangeText={setText}
                    textAlignVertical="top"
                />
            </View>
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
    submitText: { fontSize: 16, color: '#333', fontWeight: 'bold' },
    content: { padding: 24 },
    label: { fontSize: 16, fontWeight: 'bold', marginBottom: 16, color: '#333' },
    input: {
        height: 200,
        backgroundColor: '#F8F9FA',
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        color: '#333',
    }
});
