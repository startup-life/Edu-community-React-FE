# routes/index.jsx (`src/routes/index.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 라우터를 생성하고 페이지별 경로/보호 정책/로딩/오류 처리를 정의합니다.
- 왜 필요한가: 앱의 내비게이션과 접근 제어의 중심입니다.

## 어떻게 동작하나요?
- `createBrowserRouter`로 라우트 트리를 구성합니다.
- `ProtectedRoute`가 세션 쿠키로 인증 여부를 판단해 보호 페이지를 가립니다.
- `ErrorBoundary`와 `Suspense`로 오류/로딩을 페이지별로 처리합니다.

## 공개 API
- 컴포넌트: `AppRouter()`
- 내부: `ProtectedRoute({ children })`

## 사용 예시
```jsx
// App.jsx에서 <AppRouter />를 렌더하여 라우팅을 활성화합니다.
```

## 에러/엣지 케이스
- 세션 쿠키 명 변경 시 보호 라우팅이 동작하지 않을 수 있습니다.
- 지연 로딩 경로가 잘못되면 런타임 에러가 발생합니다.

## 변경 시 주의사항
- 경로 상수(`routePath.js`)와 싱크를 유지하세요.
- ErrorBoundary/Suspense 래핑 정책을 통일하세요.

## 연관 파일
- `src/routes/routePath.js`, `src/utils/api.js`(getCookie), 각 `src/pages/*`


