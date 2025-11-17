# AuthContext.jsx (`src/context/AuthContext.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 인증 관련 전역 상태와 액션을 제공하는 Context입니다.
- 왜 필요한가: 여러 페이지/컴포넌트에서 로그인 상태/사용자 정보를 일관되게 공유합니다.

## 어떻게 동작하나요?
- `useReducer`로 `user/loading/error` 상태를 관리합니다.  
  - 액션: `LOADING`, `SET_USER`, `ERROR`, `LOGOUT`
- `refreshUser()`가 `authCheck()`를 호출하여 세션을 확인하고 사용자 정보를 불러옵니다.
- `logout()`은 `session`, `userId` 쿠키를 삭제하고 `user`를 `null`로 만듭니다.

## 공개 API
- Provider: `AuthProvider`
- 컨텍스트 값:
  - `user: object | null`
  - `isAuthenticated: boolean`
  - `loading: boolean`
  - `error: string | null`
  - `refreshUser(): Promise<void>`
  - `logout(): void`
  - `setUser(user): void`

## 사용 예시
```jsx
// 진입부
<AuthProvider>
  <AppRouter />
</AuthProvider>

// 임의 컴포넌트
const { user, isAuthenticated, refreshUser, logout } = useAuth();
useEffect(() => { refreshUser(); }, []);
```

## 변경 시 주의사항
- 세션 쿠키 정책과 연계되어 있습니다.

## 연관 파일
- `src/utils/api.js`(쿠키), `src/hooks/useAuth.js`

## 연관 문서
- [useAuth 훅](../hooks/useAuth.md)


