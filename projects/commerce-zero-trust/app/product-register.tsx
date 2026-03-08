import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function ProductRegister() {
    const router = useRouter();
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');

    const handleRegister = () => {
        if (title.includes('요리') || title.includes('반찬')) {
            Alert.alert('주의', '조리된 음식(가공식품)은 안전을 위해 등록할 수 없습니다.');
            return;
        }

        Alert.alert('등록 완료', '게시물이 등록되었습니다.', [
            { text: '확인', onPress: () => router.back() }
        ]);
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.cancelText}>취소</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>내 물건 팔기</Text>
                <TouchableOpacity onPress={handleRegister}>
                    <Text style={styles.completeText}>완료</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imageScroll}>
                    <TouchableOpacity style={styles.imageUploadBtn}>
                        <Ionicons name="camera" size={24} color="#999" />
                        <Text style={styles.imageUploadText}>0/10</Text>
                    </TouchableOpacity>
                    <View style={styles.uploadedImageContainer}>
                        <Image source={{ uri: 'https://via.placeholder.com/100' }} style={styles.uploadedImage} />
                        <TouchableOpacity style={styles.deleteBtn}>
                            <Ionicons name="close-circle" size={20} color="#333" />
                        </TouchableOpacity>
                    </View>
                </ScrollView>

                <View style={styles.formGroup}>
                    <TextInput
                        style={styles.titleInput}
                        placeholder="글 제목"
                        value={title}
                        onChangeText={setTitle}
                    />
                </View>

                <View style={styles.divider} />

                <View style={styles.formGroup}>
                    <TextInput
                        style={styles.priceInput}
                        placeholder="가격 (₩) - 0원이면 무료나눔"
                        keyboardType="number-pad"
                        value={price}
                        onChangeText={setPrice}
                    />
                </View>

                <View style={styles.divider} />

                <View style={styles.formGroup}>
                    <TextInput
                        style={styles.descInput}
                        placeholder="자세한 설명 (구매 자금, 유통기한 등)"
                        multiline
                        textAlignVertical="top"
                        value={description}
                        onChangeText={setDescription}
                    />
                </View>

                <View style={styles.locationPreview}>
                    <Ionicons name="location" size={20} color="#2ECC71" />
                    <Text style={styles.locationText}>거래 희망 장소: 역삼 1동 주민센터 앞</Text>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingTop: 60,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    cancelText: {
        fontSize: 16,
        color: '#333',
    },
    completeText: {
        fontSize: 16,
        color: '#2ECC71', // Safety Green
        fontWeight: 'bold',
    },
    content: {
        paddingBottom: 40,
    },
    imageScroll: {
        padding: 20,
        flexDirection: 'row',
    },
    imageUploadBtn: {
        width: 80,
        height: 80,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    imageUploadText: {
        fontSize: 12,
        color: '#999',
        marginTop: 4,
    },
    uploadedImageContainer: {
        position: 'relative',
        marginRight: 10,
    },
    uploadedImage: {
        width: 80,
        height: 80,
        borderRadius: 8,
    },
    deleteBtn: {
        position: 'absolute',
        top: -5,
        right: -5,
        backgroundColor: '#FFF',
        borderRadius: 10,
    },
    formGroup: {
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    titleInput: {
        fontSize: 20,
        fontWeight: '600',
        color: '#333',
    },
    priceInput: {
        fontSize: 18,
        fontWeight: '500',
        color: '#333',
    },
    descInput: {
        fontSize: 16,
        color: '#333',
        minHeight: 150,
    },
    divider: {
        height: 1,
        backgroundColor: '#EEE',
        marginHorizontal: 20,
    },
    locationPreview: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#F8F9FA',
        marginHorizontal: 20,
        padding: 16,
        borderRadius: 8,
        marginTop: 20,
    },
    locationText: {
        fontSize: 14,
        color: '#333',
    },
});
