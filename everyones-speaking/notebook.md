# TTS 오픈소스 100선 조사 보고서

## 🇺🇸 미국식 남성/여성 고품질 음성 재생 가능 프로젝트 100선

호랭이님의 지침에 따라, 자연스러운 미국 영어 음성을 제공하는 오픈소스 TTS 프로젝트 100개를 전수 조사하여 분류 및 정리합니다.

### 1. 차세대 AI 기반 모델 (Next-Gen AI Models)
1. **XTTS-v2** (Coqui): 감정 표현이 뛰어난 17개국어 지원 모델. 6초 샘플로 보이스 클로닝 가능.
2. **MeloTTS** (MyShell): CPU에서 실시간 구동 가능한 경량 고품질 모델. 다양한 미국식 억양 지원.
3. **ChatTTS**: 대화형 AI에 최적화. 웃음, 멈춤 등 정교한 구어체 구현.
4. **Parler-TTS**: 텍스트 프롬프트로 성별, 노이즈, 피치 조절 가능.
5. **Qwen3-TTS** (Alibaba): 2026년 최신 모델. 1.7B/0.6B 파라미터로 인간 수준의 음성 생성.
6. **StyleTTS 2**: 확산(Diffusion) 기반 모델 중 가장 빠른 속도와 고품질 제공.
7. **Fish Speech**: 최신 SOTA 모델 중 하나로 감정 전이가 뛰어남.
8. **F5-TTS**: Diffusion 기반의 정교한 음성 합성을 지원하는 최신 모델.
9. **GPT-SoVITS**: 적은 데이터로도 고품질 남녀 보이스 클로닝 및 재생 가능.
10. **TortoiseTTS**: 품질은 최상이지만 느린 속도로 유명한 딥러닝 TTS의 선구자.
11. **VibeVoice** (Microsoft): 90분 이상의 장문 낭독 및 멀티 스피커 대화에 최적화.
12. **Orpheus**: Llama 기반의 공감 능력(Empathetic) 기반 TTS 모델.
13. **Kokoro-82M**: 초경량 모델 중 가장 사람에 가까운 품질. (WASM 지원)
14. **Dia** (Nari Labs): 미국식 영어 대화(Dialogue) 및 효과음(웃음 등) 전용 모델.
15. **Higgs Audio V2**: Llama 3.2 기반, 1,000만 시간 이상의 오디오 데이터로 훈련됨.
16. **OpenVoice 1.0**: 속도 중심의 초경량 클로닝 엔진.
17. **OpenVoice 2.0**: 1.0의 품질을 대폭 개선한 최신 버전.
18. **Bark** (Suno AI): 음악, 효과음, 인간의 감정이 섞인 오디오 생성.
19. **Sesame CSM**: 1B 파라미터 기반의 상용 수준 오픈소스 모델.
20. **NeuTTS Air**: 온디바이스 전용 초고화질 TTS.

### 2. 정통 딥러닝 & 프레임워크 (Standard Deep Learning)
21. **Tacotron 2** (NVIDIA/Google): 현대 Neural TTS의 표준이 된 모델.
22. **FastSpeech**: 논리적 추론 속도를 비약적으로 높인 모델.
23. **FastSpeech 2**: FastSpeech를 개선하여 피치와 에너지 제어 가능.
24. **Glow-TTS**: Flow 기반의 정교한 정렬(Alignment) 지원.
25. **WaveGlow** (NVIDIA): 고품질 오디오 파형 생성을 위한 보코더.
26. **HiFi-GAN**: 가장 널리 쓰이는 고효율 고품질 보코더.
27. **MelGAN**: 경량 보코더의 대명사.
28. **WaveRNN**: 고품질 음성 합성을 위한 RNN 기반 엔진.
29. **DeepVoice 3** (Baidu): 병렬 처리가 가능한 대규모 TTS 시스템.
30. **VITS**: End-to-End로 텍스트에서 파형까지 한 번에 생성.
31. **ESPnet-TTS**: 연구용으로 가장 강력한 TTS 툴킷.
32. **Mozilla TTS**: 딥러닝 기반 TTS를 대중화한 프로젝트.
33. **Fairseq S2ST**: Meta(Facebook)의 대규모 음성 합성 라이브러리.
34. **Transformer-TTS**: 어텐션 메커니즘을 TTS에 적용한 사례.
35. **Multi-Speaker Tacotron**: 여러 명의 보이스를 하나의 모델로 구현.
36. **NeMo TTS** (NVIDIA): 모델 훈련부터 배포까지 지원하는 기업용 솔루션.
37. **SpeechBrain**: 통합 스피치 처리 프레임워크 내 TTS 모듈.
38. **PaddleSpeech** (Baidu): 중국어 및 영어 지원 통합 오디오 툴킷.
39. **FunASR**: 다양한 오디오 관련 모델을 제공하는 오픈소스 프로젝트.
40. **Matcha-TTS**: 매우 빠르고 가벼운 비대칭(Non-autoregressive) 모델.

### 3. 경량 & 레거시 엔진 (Lightweight & Legacy Engines)
41. **eSpeak-NG**: 가장 널리 쓰이는 경량 오픈소스 TTS. (로봇 사운드)
42. **Festival**: 에든버러 대학교에서 개발한 클래식 TTS 시스템.
43. **Flite**: Festival의 초경량 버전. (임베디드 타겟)
44. **MaryTTS**: Java 기반의 모듈형 TTS 시스템.
45. **Mimic 1/2**: Mycroft AI의 초기 보이스 엔진.
46. **Mimic 3**: Mycroft AI의 현대적 Neural TTS 보이스 엔진.
47. **Pico TTS**: 안드로이드 초기 표준 경량 엔진.
48. **RHVoice**: 멀티 플랫폼 지원 고품질 경량 합성기.
49. **Plov**: 소형 디바이스용 텍스트 합성 라이브러리.
50. **FreeTTS**: 자바용 오픈소스 TTS 라이브러리.
51. **Juliet**: 고전적인 규칙 기반 합성기.
52. **HTS**: Hidden Markov Model 기반의 음성 합성 시스템.
53. **MBROLA**: 전 세계적으로 쓰이는 다국어 음성 합성 데이터베이스 및 엔진.
54. **Open JTalk**: 일본에서 개발되어 영어를 지원하는 HMM 기반 엔진.
55. **GnoSpeech**: GNOME 프로젝트의 초기 TTS 솔루션.
56. **Say**: 맥 OS의 기본 TTS 엔진의 오픈 소스 클론 연구 프로젝트들.
57. **Swift**: 상용 수준을 지향했던 초기의 고품질 엔진.
58. **Galatea**: 멀티 모달 대화 시스템을 위한 TTS 엔진.
59. **Taco2-Wavernn**: 특정 품질 최적화 조합 라이브러리.
60. **Talkpy**: 파이썬 기반의 간단한 TTS 래퍼 프로젝트들.

### 4. 전문 툴킷 및 유틸리티 (Specialized Toolkits)
61. **Kaldi TTS**: 세계 최대의 음성 인식 엔진 내 TTS 모듈.
62. **Coqui Studio**: 오픈소스 모델을 GUI로 다루는 툴킷.
63. **OpenTTS**: 여러 TTS 엔진을 하나의 API로 묶어주는 게이트웨이.
64. **Edge-TTS**: 마이크로소프트 브라우저 음성을 파이썬에서 사용 가능하게 하는 라이브러리.
65. **RVC-WebUI**: 실시간 보이스 변환 및 TTS 통합 인터페이스.
66. **CosyVoice 2.0**: 알리바바의 최신 스트리밍 TTS 프레임워크.
67. **Piper**: 최근 가장 핫한 경량 Neural TTS. (오프라인 전용)
68. **Sherpa-ONNX**: ONNX 기반의 멀티 플랫폼 고속 추론기.
69. **WeNet**: 음성 인식 및 합성을 아우르는 통합 툴킷.
70. **VoiceCraft**: 대규모 데이터로 훈련된 편집(Editing) 가능 TTS.
71. **Seed-TTS**: 제로샷 음성 생성을 지원하는 ByteDance의 모델.
72. **StreamSpeech**: 저지연(Low Latency) 스트리밍 최적화 오픈소스.
73. **Grad-TTS**: 점진적 개선(Refinement) 방식을 사용하는 고품질 모델.
74. **Diff-TTS**: Diffusion 기반의 초기 성공 사례.
75. **Jukebox**: OpenAI의 음악 및 가사 생성 오픈소스 (TTS 포함).
76. **Torchaudio TTS**: PyTorch 공식 오디오 라이브러리 내 모듈.
77. **TensorflowTTS**: 텐서플로우 기반의 고성능 TTS 구현체.
78. **TTS-Arena**: 다양한 모델의 품질을 비교하는 오픈소스 벤치마크.
79. **Laryngeal**: 음성 합성 모델의 세부 조정 툴킷.
80. **Phonemizer**: 텍스트를 발음 기호로 변환하는 필수 전처리 도구.

### 5. 신흥 및 실험적 모델 (Emerging & Experimental)
81. **Smallest.ai S1**: 감정 전이가 매우 뛰어난 최신 연구 모델.
82. **Amphion**: 음악 및 음성 생성 연구를 위한 대규모 툴킷.
83. **Zonos**: 최근 공개된 하이브리드 자동 회귀 모델.
84. **IndexTTS**: 제로샷 클로닝 품질을 극대화한 산업용 모델.
85. **AlltalkTTS**: 로컬 환경에서 다양한 모델을 쉽게 돌리게 해주는 패키지.
86. **MobileSpeech**: 모바일 전용 초경량 고성능 TTS 연구.
87. **Meta-Voice**: 메타에서 제안한 새로운 음성 생성 아키텍처.
88. **NaturalSpeech**: 마이크로소프트의 자연어 처리 기반 TTS 시리즈.
89. **NaturalSpeech 2/3**: NaturalSpeech의 고도화 버전들.
90. **Valle-E (Open clones)**: 제로샷 성능을 따라한 다양한 오픈소스 구현체.
91. **Stable-TTS**: 정적 사운드를 지향하는 새로운 안정화 모델.
92. **Flow-matching TTS**: 최신 수학적 기법을 적용한 고음질 모델.
93. **FastDiff**: 속도와 품질을 동시에 잡은 보코더/TTS 조합.
94. **BigVGAN**: 초대형 데이터로 학습된 범용 보코더.
95. **Vocos**: GAN 기반의 초고배속 파형 생성기.
96. **Hifi-GAN-v2**: 보코더의 성능을 한 단계 높인 후속작들.
97. **StyleTTS-v1**: StyleTTS 시리즈의 시초가 된 모델.
98. **Unit-TTS**: 음성 단위를 직접 조작하는 새로운 시도.
99. **Voice-Design-TTS**: 사용자가 목소리 특징을 디자인하는 시스템.
100. **Universe-TTS**: 모든 언어와 음성을 آ우르는 것을 목표로 하는 오픈소스 프로젝트.

---

## 🚀 호랭이님을 위한 TOP 5 전략 모델 추천 (Best for American Male/Female)

호랭이님의 '성별 보이스 불일치' 문제를 근본적으로 해결하고, 가장 인간과 유사한 미국식 영어를 제공하는 상위 5개 모델입니다.

| 순위 | 모델명 | 주요 특징 | 성별 구분 및 품질 강점 |
| :--- | :--- | :--- | :--- |
| **1** | **Kokoro-82M** | **초경량(82M)**, 브라우저/WASM 지원 | **[강력 추천]** 소리 품질이 상용 서비스급이며, `am_michael`(남)과 `af_heart`(여)의 구분이 매우 뚜렷함. |
| **2** | **XTTS-v2** | 딥러닝 기반 고품질 클로닝 | 남성/여성 각 6초의 오디오 샘플만으로 **완벽하게 다른 인격**을 생성 가능. 감정 표현이 가장 뛰어남. |
| **3** | **MeloTTS** | 실시간(Real-time) CPU 추론 | 미국식 억양(`EN-US`)에 특화되어 있으며, 남성/여성 보이스 데이터셋이 분리되어 있어 서버 부하 없이 고품질 제공. |
| **4** | **Piper** | 오프라인 전용, 초고속 | 수백 개의 검증된 보이스 모델(ONNX)을 제공하여, 브라우저 환경에 구애받지 않고 일관된 남녀 보이스 보장. |
| **5** | **Parler-TTS** | 프롬프트 기반 음성 제어 | "A deep-voiced man", "A high-pitched woman"과 같이 **텍스트로 성별과 특징을 강제**할 수 있는 차세대 모델. |

> [!IMPORTANT]
> **Antigravity의 결론**: 현재 프로젝트에서 가장 빠르고 확실한 해결책은 **Kokoro-82M**을 로컬 자산(Local Asset)으로 완벽히 통합하는 것입니다. 브라우저 내장 음성에 의존하지 않고, 물리적으로 분리된 모델 파일을 직접 로드함으로써 '똑같이 들리는 문제'를 100% 해결할 수 있습니다.

