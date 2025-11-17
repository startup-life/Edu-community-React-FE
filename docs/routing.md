# 라우팅 구조

## 경로 상수 (`src/routes/routePath.js`)
```startLine:endLine:src/routes/routePath.js
// 정적 경로 관리
export const ROUTE_PATH = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  USER_INFO_EDIT: '/user-info-edit',
  USER_PASSWORD_EDIT: '/user-password-edit',
  BOARD_VIEW: '/board/:id', // 동적 파라미터 :id 추가
  BOARD_EDIT: '/board/:id/edit', // 동적 파라미터 :id 추가
  BOARD_WRITE: '/board/write',
};
```

## 라우트 테이블 (`src/routes/index.jsx`)
- 상위 레이아웃: `BodyLayout`
- 오류/로딩 관리: `ErrorBoundary`, `ErrorFallback`, `Suspense(LoadingFallback)`
- 보호 라우팅: `ProtectedRoute` (세션 쿠키가 없으면 로그인으로 이동)

| 경로 | 컴포넌트 | 보호 | 설명 |
|---|---|---|---|
| `/` | `HomePage` | 예 | 홈 대시보드 |
| `/login` | `LoginPageReducer` | 아니오 | 로그인 |
| `/signup` | `SignupPageReducer` | 아니오 | 회원가입 |
| `/board/:id` | `BoardViewPage` | 예 | 게시글 상세 |
| `/board/write` | `BoardWritePageReducer` | 예 | 게시글 작성 |
| `/board/:id/edit` | `BoardWritePageReducer` | 예 | 게시글 수정 |
| `/user-info-edit` | `UserModify` | 예 | 회원정보 수정 |
| `/user-password-edit` | `PasswordModify` | 예 | 비밀번호 수정 |
| `/_legacy/login` | `LoginPage` | 아니오 | 레거시 비교용 |
| `/_legacy/signup` | `SignupPage` | 아니오 | 레거시 비교용 |
| `/_legacy/board/write` | `BoardWritePage` | 예 | 레거시 비교용 |

## 인증 흐름(ProtectedRoute)
- `getCookie('session')` 값이 없으면 `Navigate`로 `ROUTE_PATH.LOGIN`으로 이동
- 값이 있으면 children(해당 페이지)을 그대로 렌더

## 변경 시 주의
- 경로 상수와 실제 라우터 설정의 싱크를 반드시 유지
- 보호 라우팅 정책 변경 시 세션 쿠키 명/검증 로직을 함께 수정


