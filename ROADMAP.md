# AI Spacetime Lab 개발 로드맵

## v2.0 — GENESIS-C (구현)
- 6종 회전형 3D 가상 실험, 규칙 탐색, 제한적 기호 회귀, 역할별 연구 프롬프트, 선택적 API, 연구 아카이브.
- 기존 v1.0 학습 모듈 및 기록 유지.

## v2.1 — 연구의 재현성
- 가설별 ID, 연구 스냅샷 가져오기, 연구 데이터 버전, 반복 실험과 신뢰구간.
- 다방향 등방성 평가, 격자 크기·연속 극한 비교, 관측 제약 검토.
- 사용자 API 게이트웨이와 인증, 요청 비용·토큰 예산, 실패·취소 관리.

## v2.2 — AI 연구 자동화
- 명시적으로 허용된 연구 환경에서 AI가 실험 계획을 구조화된 JSON으로 제안하고 수치 엔진이 실행.
- 독립 모델 검증, 반례 탐색, 결과·코드·시드·출처 고정. 자동 결과는 미검증 가설로 표시.

## v3.0 — 수치 상대론·우주론
- Schwarzschild/Kerr 광선 경로와 중력 렌즈, FLRW 시간 진화, 거리-적색편이 관측 데이터.
- 일반상대론 보존량과 오차 수렴, 모델별 가정 및 예측 비교.
- 필요 시 WebGL 3D 확장과 WASM/Python 외부 수치 서비스.

## v4.0 — 시공간 기원 연구
- 양자 다체계 유효 빛 원뿔, 인과집합 기하 재구성, 기호 회귀 탐색 공간 확장.
- 실제 관측 제약, 연구 논문 및 반증 가능성 검증. 가설 채택은 독립적 물리학 검토에 따름.

## GENESIS v2.1 and later

- v2.1 introduces the four-program hub, C01–C03 validation improvements, S01–S02, I01–I03, V01–V03, a shared AI workbench, and versioned local research records.
- C04, S03, I04 and V04 remain follow-up experiments. See the [research plan](docs/RESEARCH_PLAN.md) for their hypotheses and validation criteria.
- v2.2 proposes approval-gated execution of allowlisted JSON experiments, richer provenance and review history, additional scientific verification, and an optional API gateway.
