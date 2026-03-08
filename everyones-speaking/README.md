# Everyone's Speaking

Everyone's Speaking is a minimalist English shadowing practice application designed to help you master English sentences daily.

## Key Features
- **Infinite Random Sentences:** Provides all sentences within each part in a random order.
- **Auto-Reset:** Progress and shuffle order reset automatically on page refresh or part change.
- **Extensive Database:** Contains over 13,000 sentences sourced from authentic English content.
- **Smart Tracking:** Displays current sentence progress (e.g., 1 / 297).
- **TTS Support:** High-quality Text-to-Speech for correct pronunciation.

## Technology Stack
- React + TypeScript + Vite
- Tailwind CSS
- Zustand (State Management)
- lucide-react (Icons)

## Deployment
This project is optimized for deployment on Vercel.
- **Live URL:** [https://everyones-speaking.vercel.app](https://everyones-speaking.vercel.app)

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```

### 🔄 Google Sheet 동기화 방법

구글 시트의 데이터가 업데이트된 경우, 아래 명령어를 통해 데이터베이스(`sentences.json`)를 동기화할 수 있습니다.

1. **의존성 설치 (최초 1회)**:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   pip install pandas openpyxl
   ```

2. **동기화 실행**:
   ```bash
   source venv/bin/activate
   python3 scripts/import_sheet.py "https://docs.google.com/spreadsheets/d/1D_MQEuL2PE48ihAEyRdk7mj0QkpqJIJE_pN8N0aL3Dg/edit?usp=sharing"
   ```

## License
MIT License

