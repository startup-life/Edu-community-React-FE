# BodyLayout.jsx (`src/Layout/BodyLayout.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 모든 페이지에 공통으로 적용되는 상위 레이아웃입니다.
- 왜 필요한가: 헤더, 여백, 배경 등 공통 UI를 일관되게 제공합니다.

## 어떻게 동작하나요?
- `react-router-dom`의 `<Outlet />` 위치에 자식 라우트를 렌더합니다.
- 레이아웃은 모바일 중심으로 `max-w-md`(약 768px)로 제한되어 중앙 정렬됩니다.

## 공개 API
- 컴포넌트: `BodyLayout({ children })`
- Props: `children`(ReactNode)

## 사용 예시
```jsx
// routes/index.jsx에서 루트 element로 사용됩니다.
```

## 변경 시 주의사항
- 레이아웃 구조 변경은 모든 페이지에 영향을 미칩니다.

## 연관 파일
- `src/routes/index.jsx`


