# LoginPageReducer.jsx (`src/pages/LoginPageReducer.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: `useReducer` 기반 로그인 페이지입니다.
- 왜 필요한가: 입력/검증/요청 상태를 명확히 분리하고 테스트 용이성을 높입니다.

## 어떻게 동작하나요?
- 아이디/비밀번호 입력을 관리하고 제출 시 `api/login.js`를 호출합니다.
- 리듀서 액션: `CHANGE`, `VALIDATE_EMAIL`, `CLEAR_ERROR`, `SUBMIT`, `SUCCESS`, `FAIL`
- 성공 시 쿠키 `session`, `userId`를 14일로 설정하고 `auth.refreshUser()` 호출 후 홈으로 이동

## 공개 API
- 페이지 컴포넌트(라우터 대상)

## 사용 예시
```jsx
// routes에서 ROUTE_PATH.LOGIN에 매핑
```

## 변경 시 주의사항
- 세션 쿠키 설정/삭제 정책(`utils/api.js`)과 동기화하세요.

## 연관 파일
- `src/api/login.js`, `src/utils/api.js`

## 연관 문서
- [로그인 API](../api/login.md)


