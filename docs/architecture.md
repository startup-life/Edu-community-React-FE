# 아키텍처 개요

## 기술 스택
- 빌드/번들: Vite (^7)
- UI: React (^19), React DOM
- 라우팅: react-router-dom (^7)
- 스타일: Tailwind CSS(@import) + 사용자 CSS (`src/index.css`)
- 코드 품질: ESLint + Prettier

## 디렉터리 레이어
- `src/pages`: 화면 단위(페이지). 라우팅의 실제 렌더 목표물
- `src/components`: 재사용 가능한 UI 컴포넌트 모음
- `src/routes`: 경로 상수(`routePath.js`)와 라우터 설정(`index.jsx`)
- `src/context`: 전역 상태(Context API)
- `src/hooks`: 재사용 로직(커스텀 훅)
- `src/utils`: 공통 유틸/검증/네트워크 래퍼
- `src/api`: 도메인별 API 호출 함수 집합
- `src/Layout`: 공통 레이아웃
- `src/App.jsx`, `src/main.jsx`: 앱 엔트리

## 데이터 흐름(상위 개요)
1) 사용자가 경로 진입 → `src/routes/index.jsx` 라우트 매칭  
2) 보호 페이지(ProtectedRoute)는 `getCookie('session')`로 인증 여부 확인  
3) 페이지는 필요 시 훅/컨텍스트/유틸을 통해 데이터 로딩  
4) `src/utils/api.js`와 `src/api/*`가 실제 네트워크 통신 수행  
5) 결과를 페이지/컴포넌트가 렌더

## 상태/권한
- 전역 인증 여부는 세션 쿠키(`session`) 존재 여부로 간단 검증
- 민감 페이지(게시판 상세/작성/수정, 사용자 정보/비밀번호 수정)는 보호 라우팅

## 성능/안정성
- 페이지 지연 로딩(lazy + Suspense)로 초기 번들 최소화
- ErrorBoundary + Fallback으로 개별 화면 오류 격리

## 스타일링
- Tailwind를 기본 유틸리티로 사용 (`src/index.css`에서 `@import "tailwindcss";`)
- 배경/폰트/기본 레이아웃은 사용자 CSS로 보완

## 변경 시 주의
- 경로/권한/세션 정책 수정 시 `routes/*`, `utils/api.js`, 관련 페이지 문서를 함께 확인
- 유틸/훅의 시그니처 변경은 연쇄 영향이 큼. 연관 문서를 cross-link로 추적


