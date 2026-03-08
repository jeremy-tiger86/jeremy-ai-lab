import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { TextToSpeechClient } from '@google-cloud/text-to-speech';
import path from 'path';
import { fileURLToPath } from 'url';

// 환경 변수 로드
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const app = express();
const port = 3001;

// 미들웨어 설정
app.use(cors());
app.use(express.json());

// Google Cloud TTS 클라이언트 초기화
const client = new TextToSpeechClient({
    apiKey: process.env.GOOGLE_API_KEY,
});

// TTS 엔드포인트
app.post('/api/tts', async (req, res) => {
    try {
        const { text, voice } = req.body;

        if (!text) {
            return res.status(400).json({ error: 'Missing text parameter' });
        }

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

        console.log(`Generating TTS for: "${text}" with voice: ${selectedVoice.name}`);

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

        res.setHeader('Content-Type', 'audio/mpeg');
        res.send(response.audioContent);
        console.log('TTS generation successful');
    } catch (error) {
        console.error('TTS API error:', error);
        res.status(500).json({
            error: 'TTS generation failed',
            details: error.message || 'Unknown error'
        });
    }
});

app.listen(port, () => {
    console.log(`TTS Server running at http://localhost:${port}`);
});
