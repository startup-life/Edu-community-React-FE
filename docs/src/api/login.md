# api/login.js (`src/api/login.js`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 로그인/로그아웃/세션 관련 API를 호출합니다.
- 왜 필요한가: 인증 흐름의 단일 진입점을 제공합니다.

## 공개 API
- `userLogin(email, password)`  
  - POST `/users/login`  
  - Headers: `Content-Type: application/json`  
  - Body: `{ email, password }`  
  - Response 예: `{ data: { sessionId, userId } }`

## 사용 예시
```js
const res = await userLogin(email, password);
const data = await res.json();
if (res.ok) {
  setCookie('session', data.data.sessionId, 14);
  setCookie('userId', data.data.userId, 14);
}
```

## 변경 시 주의사항
- 세션 쿠키 설정/삭제 정책(`src/utils/api.js`)과 동기화가 필요합니다.

## 연관 파일
- `src/utils/api.js`, `src/hooks/useAuth.js`


