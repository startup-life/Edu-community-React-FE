# Header.jsx (`src/components/Header.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 상단 헤더(타이틀/액션 버튼 등)를 렌더링합니다.
- 왜 필요한가: 페이지 간 일관된 내비게이션/브랜딩을 제공합니다.

## 공개 API
- Props: `{ title, left, right }` (구현 참고)

## 사용 예시
```jsx
<Header title="홈" left={<HeaderBackButton />} right={<HeaderButton />} />
```

## 변경 시 주의사항
- 반응형/접근성/포커스 이동을 고려하세요.

## 연관 파일
- `src/components/HeaderBackButton.jsx`, `src/components/HeaderButton.jsx`


