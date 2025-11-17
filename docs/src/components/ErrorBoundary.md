# ErrorBoundary.jsx (`src/components/ErrorBoundary.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 하위 트리에서 발생한 렌더 오류를 포착합니다.
- 왜 필요한가: 페이지별 오류를 격리하고 사용자에게 안전한 fallback을 제공합니다.

## 공개 API
- 컴포넌트: `<ErrorBoundary fallback={...}>{children}</ErrorBoundary>`
- Props: `fallback`(컴포넌트 또는 렌더 함수)

## 사용 예시
```jsx
<ErrorBoundary fallback={<ErrorFallback />}>
  <MyPage />
!</ErrorBoundary>
```

## 변경 시 주의사항
- fallback UI는 문제 원인을 알 수 있게 간결하되 안전해야 합니다.

## 연관 파일
- `src/components/ErrorFallback.jsx`, `src/routes/index.jsx`


