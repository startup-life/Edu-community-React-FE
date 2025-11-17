# api/signup.js (`src/api/signup.js`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 회원가입 및 관련 확인(중복/유효성) API를 호출합니다.
- 왜 필요한가: 계정 생성 흐름을 서버와 연결합니다.

## 공개 API
- `userSignup(data)`  
  - POST `/users/signup`  
  - Headers: `Content-Type: application/json`  
  - Body: `{ email, password, nickname, profileImagePath }`
- `checkEmail(email)`  
  - GET `/users/email/check?email={email}`  
  - 200이면 사용 가능, 그 외는 중복으로 간주
- `checkNickname(nickname)`  
  - GET `/users/nickname/check?nickname={nickname}`  
  - 200이면 사용 가능, 그 외는 중복으로 간주
- `fileUpload(formData)`  
  - POST `/users/upload/profile-image`  
  - Body: `FormData`(`profileImage`)
- `userModify(userId, changeData)`  
  - PUT `/users/{userId}`  
  - Headers: `Content-Type: application/json`, `session`, `userId`
  - Body: `{ nickname, profileImagePath }`
- `userDelete(userId)`  
  - DELETE `/users/{userId}`  
  - Headers: `Content-Type: application/json`, `session`, `userId`
- `changePassword(userId, password)`  
  - PATCH `/users/{userId}/password`  
  - Headers: `Content-Type: application/json`, `session`, `userId`
  - Body: `{ password }`

## 사용 예시
```js
const res = await userSignup({ email, password, nickname, profileImagePath });
if (res.status === 201) navigate(ROUTE_PATH.LOGIN);
```

## 변경 시 주의사항
- 필수 필드/검증 규칙 변경 시 폼/검증 코드와 동기화하세요.

## 연관 파일
- `src/utils/validation.js`, `src/utils/api.js`


