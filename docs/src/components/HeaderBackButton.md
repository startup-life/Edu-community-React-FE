# HeaderBackButton.jsx (`src/components/HeaderBackButton.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 뒤로가기 버튼을 렌더링합니다.
- 왜 필요한가: 브라우저 히스토리 기반 내비게이션을 제공합니다.

## 공개 API
- Props:
  - `targetPath?: string` 지정 시 해당 경로로 이동(replace: true)
  - 미지정 시 `navigate(-1)`로 브라우저 뒤로가기

## 사용 예시
```jsx
<HeaderBackButton />                    // 뒤로가기
<HeaderBackButton targetPath="/login" /> // 특정 경로 이동
```

## 변경 시 주의사항
- 접근성 레이블(aria-label)과 키보드 포커스를 유지하세요.

## 연관 파일
- `src/components/Header.jsx`


