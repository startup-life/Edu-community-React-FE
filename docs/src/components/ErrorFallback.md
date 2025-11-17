# ErrorFallback.jsx (`src/components/ErrorFallback.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 오류 발생 시 사용자에게 보여줄 대체 UI입니다.
- 왜 필요한가: 예기치 못한 예외에도 앱이 중단되지 않게 합니다.

## 공개 API
- 컴포넌트: `<ErrorFallback error={error} resetErrorBoundary={fn} />`
- Props: `error`, `resetErrorBoundary`

## 사용 예시
```jsx
<ErrorBoundary fallback={<ErrorFallback />}>
  {children}
</ErrorBoundary>
```

## 변경 시 주의사항
- 민감 정보가 노출되지 않도록 메시지를 제한하세요.

## 연관 파일
- `src/components/ErrorBoundary.jsx`


