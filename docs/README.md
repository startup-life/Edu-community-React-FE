# Edu-FE 문서 (KR)

## 한 장 요약
- 이 프로젝트는 Vite + React 기반의 SPA입니다. `src/pages`가 화면 단위를 정의하고, 공통 UI는 `src/components`, 상태/유틸은 `src/context`, `src/hooks`, `src/utils`에 위치합니다.
- 데이터 통신은 `src/utils/api.js`의 래퍼와 `src/api/*` 모듈을 통해 이루어지며, 라우팅은 `src/routes`에서 구성됩니다.
- 초보자는 아래 “학습 경로” 순서대로 문서를 읽으면 전체 구조와 동작 방식을 빠르게 이해할 수 있습니다.

## 빠른 시작
1) 의존성 설치
```bash
npm install
```
2) 개발 서버 실행
```bash
npm run dev
```
3) 프로덕션 빌드
```bash
npm run build
```

## 프로젝트 맵(역할별)
- `src/App.jsx`: 전역 레이아웃/프로바이더 진입점
- `src/main.jsx`: 애플리케이션 진입 파일(Vite mount)
- `src/routes/*`: 라우팅 테이블과 경로 상수
- `src/pages/*`: 실제 화면 단위(페이지 로직/렌더)
- `src/components/*`: 재사용 가능한 UI 컴포넌트
- `src/context/*`: 전역 상태(Context API)
- `src/hooks/*`: 재사용 가능한 로직(커스텀 훅)
- `src/utils/*`: 공통 유틸과 API 래퍼
- `src/api/*`: 도메인별 API 호출 함수
- `src/Layout/*`: 레이아웃 컴포넌트

## 학습 경로
1) [routing.md](./routing.md) — 라우트/페이지 흐름 파악  
2) [architecture.md](./architecture.md) — 기술 스택/레이어 구조 이해  
3) [conventions.md](./conventions.md) — 코드/주석/네이밍 규칙 확인  
4) 파일별 문서 — `docs/src` 하위에서 필요 파일 참조

## 파일별 문서 바로가기
- 앱 엔트리: `docs/src/App.md`, `docs/src/main.md`, `docs/src/index-css.md`, `docs/src/Layout/BodyLayout.md`
- 라우팅: `docs/src/routes/index.md`, `docs/src/routes/routePath.md`
- 컨텍스트: `docs/src/context/AuthContext.md`, `docs/src/context/DialogContext.md`
- 훅: `docs/src/hooks/useAuth.md`, `docs/src/hooks/useDialog.md`, `docs/src/hooks/useForm.md`
- 유틸: `docs/src/utils/api.md`, `docs/src/utils/utils.md`, `docs/src/utils/validation.md`
- API: `docs/src/api/board.md`, `docs/src/api/login.md`, `docs/src/api/signup.md`
- 컴포넌트: `docs/src/components/*`
- 페이지: `docs/src/pages/*`

## 변경 시 주의
- 라우팅/인증/데이터 통신은 서로 강하게 연결됩니다. 경로/권한/요청 형식 변경 시 관련 문서를 함께 확인하고 수정하세요.


