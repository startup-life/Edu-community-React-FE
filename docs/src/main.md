# main.jsx (`src/main.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 애플리케이션 진입점으로, `App`을 DOM에 마운트합니다.
- 왜 필요한가: 브라우저에 React 트리를 연결하는 시작 지점입니다.

## 어떻게 동작하나요?
- `createRoot(document.getElementById('root'))`로 루트 생성
- `<StrictMode>` 안에서 전역 Provider 계층을 구성:
  - `<AuthProvider>` → `<DialogProvider>` → `<App />`

## 공개 API
- 없음(부수효과: DOM 마운트)

## 사용 예시
```jsx
// index.html의 <div id="root"></div> 대상에 렌더
```

## 변경 시 주의사항
- StrictMode/프로바이더 주입 순서가 변경되면 하위 동작이 달라질 수 있습니다.

## 연관 파일
- `src/App.jsx`, `index.html`


