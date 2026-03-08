import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import sentencesData from '../data/sentences.json';

export interface Sentence {
    id: string;
    part: string;
    en: string;
    ko: string;
}

interface AppState {
    // Data
    sentences: Sentence[];
    selectedPart: string;
    availableParts: string[];
    currentIndex: number;

    // Playback
    isPlaying: boolean;
    isTextVisible: boolean;
    gender: 'female' | 'male';
    voice: string; // 추가: 구체적인 음성 ID

    // Actions
    setPart: (part: string) => void;
    nextSentence: () => void;
    prevSentence: () => void;
    togglePlay: () => void;
    setGender: (gender: 'female' | 'male') => void;
    setVoice: (voice: string) => void; // 추가
    playCurrent: () => void;
    stopCurrent: () => void;
}

// Extract unique parts
const uniqueParts = Array.from(new Set(sentencesData.map(s => s.part.trim()))).sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
);

// Get random sentences for a part
const getRandomSentences = (part: string) => {
    const filtered = sentencesData.filter(s => s.part.trim() === part.trim());
    return [...filtered].sort(() => 0.5 - Math.random());
};

export const useStore = create<AppState>()(
    persist(
        (set, get) => ({
            sentences: getRandomSentences(uniqueParts[0] || "Part 1"),
            selectedPart: uniqueParts[0] || "Part 1",
            availableParts: uniqueParts,
            currentIndex: 0,
            isPlaying: false,
            isTextVisible: false,
            gender: 'female',
            voice: 'female', // 초기값

            setPart: (part) => {
                get().stopCurrent();
                set({
                    selectedPart: part,
                    sentences: getRandomSentences(part),
                    currentIndex: 0,
                    isPlaying: false,
                    isTextVisible: false
                });
            },

            nextSentence: () => {
                const { currentIndex, sentences, stopCurrent } = get();
                if (currentIndex < sentences.length - 1) {
                    stopCurrent();
                    set({
                        currentIndex: currentIndex + 1,
                        isTextVisible: false,
                        isPlaying: false
                    });
                }
            },

            prevSentence: () => {
                const { currentIndex, stopCurrent } = get();
                if (currentIndex > 0) {
                    stopCurrent();
                    set({
                        currentIndex: currentIndex - 1,
                        isTextVisible: false,
                        isPlaying: false
                    });
                }
            },

            togglePlay: () => {
                const { isPlaying, playCurrent, stopCurrent } = get();
                if (isPlaying) stopCurrent();
                else playCurrent();
            },

            setGender: (gender) => set({ gender, voice: gender }), // 성별 변경 시 해당 성별의 기본 보이스로 설정
            setVoice: (voice) => set({ voice }),

            playCurrent: async () => {
                const { sentences, currentIndex } = get();
                const sentence = sentences[currentIndex];
                if (!sentence) return;

                get().stopCurrent();

                try {
                    set({ isPlaying: true });

                    // edge-tts MCP 서버 호출하여 음성 생성
                    // edge-tts 호환성 제거 및 Google Cloud map 키값 사용
                    const { voice, gender } = get();
                    const voiceName = voice || gender; // voice 값이 있으면 사용, 없으면 gender('male'|'female') 사용

                    console.log(`[TTS] Generating audio for: "${sentence.en}" with ${voiceName}`);

                    // MCP 서버 호출 (백엔드 API 엔드포인트 필요)
                    const response = await fetch('/api/tts', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            text: sentence.en,
                            voice: voiceName
                        })
                    });

                    if (!response.ok) {
                        throw new Error(`TTS API failed: ${response.statusText}`);
                    }

                    const audioBlob = await response.blob();
                    const audioUrl = URL.createObjectURL(audioBlob);

                    const audio = new Audio(audioUrl);
                    (window as any).currentAudio = audio;

                    audio.onended = () => {
                        set({ isPlaying: false, isTextVisible: true });
                        URL.revokeObjectURL(audioUrl);
                    };

                    audio.onerror = (e) => {
                        console.error('[TTS] Audio playback error:', e);
                        set({ isPlaying: false });
                        URL.revokeObjectURL(audioUrl);
                    };

                    await audio.play();
                } catch (error) {
                    console.error('[TTS] Error:', error);
                    set({ isPlaying: false });
                }
            },

            stopCurrent: () => {
                if ((window as any).currentAudio) {
                    (window as any).currentAudio.pause();
                    (window as any).currentAudio.currentTime = 0;
                }
                set({ isPlaying: false });
            }
        }),
        {
            name: 'everyones-speaking-storage',
            partialize: (state) => ({
                selectedPart: state.selectedPart,
                gender: state.gender,
                voice: state.voice // persist에 추가
            })
        }
    )
);
