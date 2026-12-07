# Ver 2.0 검증 보고서

- PASS — 원본 physics.test.cjs: 기준 수치와 로런츠 불변성 45가지.
- PASS — genesis.test.cjs: 격자 BFS 해석적 거리, 비국소 연결, 인과 부분순서·직접 연결, 분산식의 수치 미분, 로런츠 불변성 45가지, 7개 규칙 비교, 보류 데이터 검증, 시드 재현성.
- PASS — inline_browser_test.py: 격리된 Chromium에서 기존 9개 실험, 신규 6개 3D 모드 회전, 초기화, 결과 저장, 규칙 탐색, 회귀, 연구 역할 인계, 아카이브, API 모의 응답, 키 미저장 및 화면 이동시 초기화, 390/768px 화면 가로 넘침 점검. JS 예외 없음. HTML/JS/CSS 및 이미지 인라인, 메모리 localStorage 모의 사용.
- PASS — JS 구문 검사, WebP 디코딩 및 ZIP CRC 확인.
- BLOCKED — 실제 로컬 HTTP URL은 브라우저 관리자 정책(ERR_BLOCKED_BY_ADMINISTRATOR)으로 접근 불가. 따라서 실제 GitHub Pages 배포, HTTP 경로, 브라우저 영구 저장 및 실제 외부 LLM API/CORS/비용은 검증하지 못함. 원래 HTTP 테스트를 보존함. 배포 후 직접 확인 필요.
- 과학적 범위: 교육용 모형과 합성 데이터의 내부 검산. 실증적인 신규 물리법칙 발견은 아님.

## v2.1 검증

기준 커밋 `87cec2f5cf81aa51422fea5d8c78b3fc0592e5f0`. 기준 Node 테스트 두 개는 개발 전 통과했다. 시스템 Chromium 실행 파일이 빠져 Chromium 158 Headless Shell 경로를 `CHROMIUM_PATH`에 지정해 브라우저 테스트를 실행했다.

| 수행 명령 | 결과 |
| --- | --- |
| `node tests/physics.test.cjs` | 통과 · 기존 물리 기준값과 상대론 45건 |
| `node tests/genesis.test.cjs` | 통과 · 기존 GENESIS 모형과 기호 회귀 |
| `node tests/research.test.cjs` | 통과 · 경계 전 표본, 인과 DAG, 정보·얽힘, 안정적 사후확률, JSON 스키마와 가져오기 |
| `python tests/browser_test.py` | 통과 · HTTP에서 기존 9개 학습 실험과 기록·테마·검색 |
| `python tests/inline_browser_test.py` | 통과 · 기존 GENESIS-C 6개 3D 모드, 역할 인계 및 API 모의 성공 |
| `python tests/research_browser_test.py` | 통과 · 새 화면 9개, 서브경로 HTTP, file:// 실행, WebP 5개 디코딩, 390/768/1440px, 뒤로가기·새로고침, 저장 및 가져오기, 문자열 렌더링, API 모의 취소·실패, JS 예외 없음 |
| `node --check` / `git diff --check` | 통과 |

첫 화면의 압축 본문 전송량은 뷰포트 내 이미지의 지연 로딩 시점에 따라 로컬 HTTP Chromium에서 약 0.56–0.81 MB였다. GENESIS의 새 WebP 5개 원본 합계는 1.11 MB다.

실제 외부 API 호출과 실기기에서의 터치 조작, 운영 Pages 배포는 검증하지 않았다. 수치 검증은 교육용 모형 자체의 검산이다. 자동 AI 실험 실행과 실측 데이터 연동은 후속 범위다.

[GENESIS 허브 검토 화면](docs/genesis-v2.1-preview.webp)

## Draft PR #1 검토 수정

- P1-01 · Chromium 모의 API에서 전송 조건을 고정하고, 프로그램 전환, 조건 수정, 기록 복원, 검증관 인계가 진행 중인 요청을 중단하는지 확인했다. 취소 뒤 도착한 응답이 화면이나 다음 요청에 영향을 주지 않았고, 프로그램별 작업 초안은 같은 워크벤치 화면에서 복원됐다.
- P2-01 · Node에서 한글을 포함한 11개 레코드의 UTF-8 JSON을 사용해 1,048,575 B 및 1,048,576 B에서 저장·복원을 검증했다. 1,048,577 B는 거부됐다. Chromium에서 정확히 1 MiB인 백업을 내려받아 빈 아카이브로 복원하고 원본 바이트와 비교했다.
- P2-02 · 예측·반증 조건이 기록 저장, JSON 가져오기, 프롬프트 재생성, 제안 JSON 다운로드 및 재저장에 유지됐다. 별도 필드가 없는 이전 v1 기록은 원본 프롬프트를 그대로 열고 내보낼 수 있었다.
- Node 테스트 3종과 Chromium 테스트 3종을 재실행해 통과했다. 브라우저는 Chromium 158 Headless Shell을 사용했다. 실제 외부 API, 모바일 실기기 및 운영 Pages 배포는 검증 범위에서 제외했다.
