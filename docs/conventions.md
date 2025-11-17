# 컨벤션 (주석/네이밍/코드 스타일)

## 주석 톤 & 형식
- 짧고 명료한 한국어 문장 사용, “왜→무엇→어떻게→주의→연관” 순서
- 파일/함수 상단: 역할 요약, 핵심 흐름과 의존성
- 블록/라인: 비자명한 이유, 예외/엣지, 부작용을 중심으로
- 예) “쿠키는 'name=value' 형식이므로 ';'로 구분해 key를 탐색한다.”

## 네이밍
- 컴포넌트: PascalCase (`HeaderBackButton`)
- 훅: `use` 접두사 + 동사구 (`useAuth`, `useDialog`)
- 유틸/상수: camelCase (`getCookie`) 또는 UPPER_SNAKE_CASE
- 라우트 상수: `ROUTE_PATH.HOME` 형태로 중앙집중 관리

## 코드 스타일
- React 19 + 함수형 컴포넌트, 필요 시 `useReducer`로 상태 그룹화
- 페이지는 “데이터 로딩 → 상태 업데이트 → 렌더” 흐름 유지
- 네트워크는 `src/utils/api.js` 래퍼를 통일적으로 사용
- 에러/로딩은 `ErrorBoundary` + `Suspense` + Fallback 컴포넌트 사용

## 폴더 구조 원칙
- 페이지 로직은 `src/pages`, 재사용 UI는 `src/components`
- 전역 상태/로직은 `src/context`, `src/hooks`로 분리
- 엔드포인트/요청 형식은 `src/api/*`에 모아 일관성 유지

## 스타일 가이드
- Tailwind 유틸리티 우선, 공통 값/레이아웃은 사용자 CSS로 보완
- 접근성: 의미 있는 레이블/대체 텍스트/키보드 포커스 고려

## 커밋/PR
- 변경 의도와 영향 범위를 명확히: “무엇을, 왜, 어디에”
- 문서 변경 포함 시 링크 추가(교차 참조 유지)


