# DialogContext.jsx (`src/context/DialogContext.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 전역 다이얼로그/모달의 상태와 제어 함수를 제공하는 Context입니다.
- 왜 필요한가: 다양한 페이지에서 동일한 다이얼로그 UX를 재사용합니다.

## 어떻게 동작하나요?
- 내부 상태에 `{ open, type, title, message, okText, cancelText, resolve }`를 저장합니다.
- `alert({ title, message, okText })`는 Promise를 반환하고 OK 클릭 시 resolve합니다.
- `confirm({ title, message, okText, cancelText })`는 Promise<boolean>을 반환합니다.
- `modal-root` 엘리먼트를 보장하고, `createPortal`로 전역 모달을 렌더합니다.

## 공개 API
- Provider: `DialogProvider`
- 컨텍스트 값:
  - `alert(options): Promise<void>`
  - `confirm(options): Promise<boolean>`

## 사용 예시
```jsx
<DialogProvider>
  {children}
</DialogProvider>

const { alert, confirm } = useDialog();
await alert({ title: '안내', message: '완료되었습니다.' });
const ok = await confirm({ title: '삭제', message: '정말 삭제할까요?' });
if (ok) { /* 삭제 진행 */ }
```

## 변경 시 주의사항
- 포커스 트랩/ARIA 등 접근성 요소를 고려하세요.

## 연관 파일
- `src/hooks/useDialog.js`, 공통 모달 컴포넌트


