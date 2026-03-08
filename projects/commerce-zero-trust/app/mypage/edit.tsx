import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function EditProfile() {
    const router = useRouter();
    const [nickname, setNickname] = useState('당근이');

    const handleSave = () => {
        Alert.alert('저장 완료', '프로필이 수정되었습니다.', [
            { text: '확인', onPress: () => router.back() }
        ]);
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>프로필 수정</Text>
                <TouchableOpacity onPress={handleSave}>
                    <Text style={styles.saveText}>완료</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                <View style={styles.imageSection}>
                    <Image source={{ uri: 'https://via.placeholder.com/100' }} style={styles.profileImage} />
                    <TouchableOpacity style={styles.cameraBtn}>
                        <Ionicons name="camera" size={20} color="#666" />
                    </TouchableOpacity>
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>닉네임</Text>
                    <TextInput
                        style={styles.input}
                        value={nickname}
                        onChangeText={setNickname}
                    />
                </View>

                <TouchableOpacity style={styles.leaveBtn}>
                    <Text style={styles.leaveText}>회원 탈퇴</Text>
                </TouchableOpacity>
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
    saveText: { fontSize: 16, color: '#333', fontWeight: 'bold' },
    content: { padding: 24, alignItems: 'center' },
    imageSection: { position: 'relative', marginBottom: 30 },
    profileImage: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#EEE' },
    cameraBtn: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 32,
        height: 32,
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: '#CCC',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    inputGroup: { width: '100%', marginBottom: 40 },
    label: { fontSize: 14, fontWeight: 'bold', color: '#333', marginBottom: 8 },
    input: {
        height: 50,
        borderWidth: 1,
        borderColor: '#EEE',
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 16,
    },
    leaveBtn: { padding: 10 },
    leaveText: { color: '#999', textDecorationLine: 'underline' }
});
