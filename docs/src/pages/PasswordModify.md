# PasswordModify.jsx (`src/pages/PasswordModify.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 로그인한 사용자의 비밀번호를 변경하는 페이지입니다.
- 왜 필요한가: 보안 설정 변경을 위한 필수 기능입니다.

## 어떻게 동작하나요?
- `authCheck()`로 현재 로그인 사용자(`userId`)를 조회합니다.
- 비밀번호/확인 값 검증 후 `changePassword(userId, password)`를 호출합니다.
- 성공 시 안내 후 뒤로가기, 실패 시 오류 안내를 표시합니다.

## 공개 API
- 페이지 컴포넌트(라우터 대상)

## 사용 예시
```jsx
// routes에서 ROUTE_PATH.USER_PASSWORD_EDIT에 매핑
```

## 변경 시 주의사항
- 비밀번호 정책(길이/복잡도/재사용 금지)을 문서와 함께 업데이트하세요.
- `authCheck()` 응답 스키마가 바뀌면 `data.data.userId` 참조를 함께 수정하세요.

## 연관 파일
- `src/utils/validation.js`, `src/api/signup.js`(changePassword)


