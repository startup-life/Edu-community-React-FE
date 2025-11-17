# SignupPageReducer.jsx (`src/pages/SignupPageReducer.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: `useReducer` 기반 회원가입 페이지입니다.
- 왜 필요한가: 입력/검증/요청 상태를 구조적으로 관리합니다.

## 어떻게 동작하나요?
- 아이디/비밀번호/프로필 등 입력을 관리하고 제출 시 `api/signup.js`를 호출합니다.
- 성공 시 로그인 페이지 혹은 홈으로 이동합니다(정책에 따름).
- `useForm` 훅으로 값/에러/touched/제출을 일원화합니다.
- 동기 검증: 이메일/패스워드/확인/닉네임 형식 검사
- 비동기 검증: 이메일/닉네임 중복 확인(`checkEmail`, `checkNickname`)
- 파일 업로드: 성공 시 `form.setValue('profileImage', filePath)`로 경로 반영
- 버튼 비활성: 에러 존재/필수값 미입력/제출중/업로드중

## 공개 API
- 페이지 컴포넌트(라우터 대상)

## 사용 예시
```jsx
// routes에서 ROUTE_PATH.SIGNUP에 매핑
```

## 변경 시 주의사항
- 검증 규칙/중복 확인 정책 변경 시 유틸과 동기화하세요.
- 응답 코드(201 Created) 정책 변경 시 리다이렉트 조건을 수정하세요.

## 연관 파일
- `src/api/signup.js`, `src/utils/validation.js`

## 연관 문서
- [회원가입/프로필 API](../api/signup.md)


