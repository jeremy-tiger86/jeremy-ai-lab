# 폴더명 변경 리서치 결과 (`notebook.md`)

## 1. 목적
프로젝트 루트 폴더명을 `gemini-consulting-org`에서 `Jeremy AI Lab`으로 변경함에 따라 발생하는 모든 기술적 영향을 파악하고 마이그레이션 데이터를 기록합니다.

## 2. 절대 경로 참조 현황 (Hardcoded Paths)

| 파일명 | 참조 위치 (Line) | 내용 |
| :--- | :--- | :--- |
| `config.json` | 17, 107, 118 | MCP 서버(`firebase`, `filesystem`, `edge-tts`) 실행 경로 및 허용 디렉토리 설정 |
| `mcp_config.json` | 17, 107 | `config.json`의 런타임 미러링 데이터 |
| `everyones-speaking/server.log` | N/A | 서버 실행 로그 내의 절대 경로 (재생성 가능) |
| `Local_Leaning/.next/required-server-files.json` | N/A | Next.js 빌드 시 생성되는 서버 파일 경로 (재빌드 필요) |

## 3. 분석 결과
- **핵심 파일**: `config.json`이 가장 중요합니다. 이 파일의 경로가 수정되지 않으면 모든 MCP 서버 도구가 작동을 멈춥니다.
- **환경 변수**: `.env` 파일의 `GOOGLE_APPLICATION_CREDENTIALS`는 현재 프로젝트 외부(`/Users/jeremy/.config/...`)를 가리키고 있어 수정이 불필요합니다.
- **스크립트**: `.sh` 파일들은 상대 경로 또는 환경 변수를 사용하고 있어 안전합니다.
- **스킬/워크플로우**: `.agent` 폴더 내의 파일들은 상대 경로 기반으로 작성되어 있어 이동 후에도 문제가 없습니다.

## 4. 권장 조치
- `config.json`의 `/Users/jeremy/Documents/gemini-consulting-org` 문자열을 `/Users/jeremy/Documents/Jeremy AI Lab`으로 일괄 치환.
- 폴더명에 공백이 포함되므로 모든 경로 참조 시 따옴표(`" "`) 처리가 확실히 되어 있는지 확인.
- 폴더명 변경 후 Next.js 프로젝트(`Local_Leaning`)는 캐시를 삭제하고 재빌드(`npm run build`)할 것.
