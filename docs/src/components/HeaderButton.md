# HeaderButton.jsx (`src/components/HeaderButton.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 헤더 영역의 액션 버튼(아이콘/텍스트)을 렌더링합니다.
- 왜 필요한가: 페이지별 특수 액션(작성/저장 등)을 배치합니다.

## 공개 API
- Props:
  - `imagePath?: string` 사용자 프로필 이미지 경로 (없으면 기본 이미지 사용)
- 드롭다운 메뉴:
  - 회원정보수정 → `ROUTE_PATH.USER_INFO_EDIT` 이동
  - 비밀번호수정 → `ROUTE_PATH.USER_PASSWORD_EDIT` 이동
  - 로그아웃 → `deleteCookie('session'|'userId')` 후 로그인 이동
- 구현 포인트:
  - 외부 클릭 감지로 드롭다운 자동 닫기
  - 이미지 경로는 `getServerUrl()+imagePath`로 절대경로 구성

## 사용 예시
```jsx
<HeaderButton imagePath={user.profileImagePath} />
```

## 변경 시 주의사항
- 터치 영역과 접근성 레이블을 확보하세요.

## 연관 파일
- `src/components/Header.jsx`


