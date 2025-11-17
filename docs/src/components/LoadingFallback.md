# LoadingFallback.jsx (`src/components/LoadingFallback.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 지연 로딩 중 사용자에게 보여줄 로딩 UI입니다.
- 왜 필요한가: 느린 네트워크/초기 로드시 비어있는 화면을 방지합니다.

## 공개 API
- 컴포넌트: `<LoadingFallback text="불러오는 중..." />`
- Props: `{ text }`

## 사용 예시
```jsx
<Suspense fallback={<LoadingFallback text="페이지 로딩..." />}>
  <MyPage />
</Suspense>
```

## 변경 시 주의사항
- 모션/애니메이션은 과하지 않게, 접근성을 고려하세요.

## 연관 파일
- `src/routes/index.jsx`


