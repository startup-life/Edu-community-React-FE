# useAuth (`src/hooks/useAuth.js`)

## 이 훅은 무엇을 하나요?
- 한 문장 요약: 인증과 관련된 편의 로직을 제공합니다.
- 왜 필요한가: 컨텍스트/쿠키/리다이렉트 등을 한 곳에서 다룹니다.

## 어떻게 동작하나요?
- `AuthContext`를 읽어 `{ user, isAuthenticated, loading, error, refreshUser, logout, setUser }`를 제공합니다.
- Provider 밖에서 호출되면 명시적으로 에러를 던져 문제를 빠르게 드러냅니다.

## 공개 API
- `const { user, isAuthenticated, loading, error, refreshUser, logout, setUser } = useAuth()`

## 사용 예시
```jsx
const { isAuthenticated } = useAuth();
```

## 변경 시 주의사항
- 세션/라우팅 정책 변경과 함께 점검하세요.

## 연관 파일
- `src/context/AuthContext.jsx`, `src/utils/api.js`

## 연관 문서
- [AuthContext](../context/AuthContext.md)


