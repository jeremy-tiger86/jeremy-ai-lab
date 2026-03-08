import { TextToSpeechClient } from '@google-cloud/text-to-speech';

// Google Cloud TTS 클라이언트 초기화
const client = new TextToSpeechClient({
    apiKey: process.env.GOOGLE_API_KEY, // 환경 변수에서 API 키 로드
});

export default async function handler(req, res) {
    // CORS 헤더 설정
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { text, voice } = req.body;

        if (!text) {
            return res.status(400).json({ error: 'Missing text parameter' });
        }

        // 음성 매핑 (기존 voice 값을 Google Cloud 음성으로 변환)
        // 음성 매핑 (Google Cloud TTS Neural2 & Studio Voices)
        const voiceMap = {
            // 기본값 (Basic)
            'male': { languageCode: 'en-US', name: 'en-US-Neural2-D' },
            'female': { languageCode: 'en-US', name: 'en-US-Neural2-F' },

            // 남성 보이스 (Additional Males)
            'male-1': { languageCode: 'en-US', name: 'en-US-Neural2-D' }, // Calm
            'male-2': { languageCode: 'en-US', name: 'en-US-Neural2-I' }, // Deep
            'male-3': { languageCode: 'en-US', name: 'en-US-Neural2-J' }, // Clear
            'male-studio': { languageCode: 'en-US', name: 'en-US-Studio-M' }, // Premium Studio

            // 여성 보이스 (Additional Females)
            'female-1': { languageCode: 'en-US', name: 'en-US-Neural2-F' }, // Warm
            'female-2': { languageCode: 'en-US', name: 'en-US-Neural2-E' }, // Bright
            'female-3': { languageCode: 'en-US', name: 'en-US-Neural2-H' }, // Soft
            'female-studio': { languageCode: 'en-US', name: 'en-US-Studio-O' }, // Premium Studio

            // 한국어 (Korean)
            'ko-male': { languageCode: 'ko-KR', name: 'ko-KR-Neural2-C' },
            'ko-female': { languageCode: 'ko-KR', name: 'ko-KR-Neural2-A' },
        };

        const selectedVoice = voiceMap[voice] || voiceMap['female'];

        // Google Cloud TTS 요청
        const [response] = await client.synthesizeSpeech({
            input: { text },
            voice: {
                languageCode: selectedVoice.languageCode,
                name: selectedVoice.name,
            },
            audioConfig: {
                audioEncoding: 'MP3',
                speakingRate: 1.0,
                pitch: 0.0,
            },
        });

        // 오디오 데이터 반환
        res.setHeader('Content-Type', 'audio/mpeg');
        res.send(response.audioContent);
    } catch (error) {
        console.error('TTS API error:', error);
        res.status(500).json({
            error: 'TTS generation failed',
            details: error.message || 'Unknown error'
        });
    }
}
