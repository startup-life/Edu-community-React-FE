# UserModify.jsx (`src/pages/UserModify.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 로그인한 사용자의 프로필/기본 정보를 수정하는 페이지입니다.
- 왜 필요한가: 사용자 계정 정보 관리 기능을 제공합니다.

## 어떻게 동작하나요?
- `authCheck()`로 현재 사용자 정보를 로드해 `email/nickname/profileImage` 초기화
- 닉네임/프로필 변경 후 `userModify(userId, { nickname, profileImagePath })` 호출
- 삭제는 `dialog.confirm()`으로 재확인 후 `userDelete(userId)` 호출
- 프로필 업로드는 `fetch(getServerUrl()+/users/upload/profile-image)`로 직접 POST 전송

## 공개 API
- 페이지 컴포넌트(라우터 대상)

## 사용 예시
```jsx
// routes에서 ROUTE_PATH.USER_INFO_EDIT에 매핑
```

## 변경 시 주의사항
- 서버 필드 스키마 변경 시 폼/검증/미리보기(프로필 이미지) 정책을 함께 변경하세요.
- 수정 성공 후 `auth.refreshUser()`로 전역 사용자 정보 동기화가 필요합니다.

## 연관 파일
- `src/utils/api.js`, `src/api/signup.js`(userModify, userDelete)


