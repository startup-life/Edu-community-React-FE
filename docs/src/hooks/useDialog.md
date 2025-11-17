# useDialog (`src/hooks/useDialog.js`)

## 이 훅은 무엇을 하나요?
- 한 문장 요약: 전역 다이얼로그를 열고 닫는 로직을 제공합니다.
- 왜 필요한가: 중복되는 모달 상태 관리를 제거합니다.

## 어떻게 동작하나요?
- `DialogContext`를 읽어 `alert`, `confirm` 함수를 반환합니다.
- Provider 밖에서 호출되면 명시적으로 에러를 던져 문제를 빠르게 드러냅니다.

## 공개 API
- `const { alert, confirm } = useDialog()`

## 사용 예시
```jsx
const { confirm } = useDialog();
const ok = await confirm({ title: '삭제', message: '정말 삭제하시겠어요?' });
if (ok) { /* 삭제 진행 */ }
```

## 변경 시 주의사항
- UI/애니메이션/접근성 정책이 바뀌면 스펙을 동기화하세요.

## 연관 파일
- `src/context/DialogContext.jsx`

## 연관 문서
- [DialogContext](../context/DialogContext.md)


