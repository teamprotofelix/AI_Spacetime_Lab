# Ver 2.0 검증 보고서

- PASS — 원본 physics.test.cjs: 기준 수치와 로런츠 불변성 45가지.
- PASS — genesis.test.cjs: 격자 BFS 해석적 거리, 비국소 연결, 인과 부분순서·직접 연결, 분산식의 수치 미분, 로런츠 불변성 45가지, 7개 규칙 비교, 보류 데이터 검증, 시드 재현성.
- PASS — inline_browser_test.py: 격리된 Chromium에서 기존 9개 실험, 신규 6개 3D 모드 회전, 초기화, 결과 저장, 규칙 탐색, 회귀, 연구 역할 인계, 아카이브, API 모의 응답, 키 미저장 및 화면 이동시 초기화, 390/768px 화면 가로 넘침 점검. JS 예외 없음. HTML/JS/CSS 및 이미지 인라인, 메모리 localStorage 모의 사용.
- PASS — JS 구문 검사, WebP 디코딩 및 ZIP CRC 확인.
- BLOCKED — 실제 로컬 HTTP URL은 브라우저 관리자 정책(ERR_BLOCKED_BY_ADMINISTRATOR)으로 접근 불가. 따라서 실제 GitHub Pages 배포, HTTP 경로, 브라우저 영구 저장 및 실제 외부 LLM API/CORS/비용은 검증하지 못함. 원래 HTTP 테스트를 보존함. 배포 후 직접 확인 필요.
- 과학적 범위: 교육용 모형과 합성 데이터의 내부 검산. 실증적인 신규 물리법칙 발견은 아님.
