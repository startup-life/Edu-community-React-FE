# BoardWritePageReducer.jsx (`src/pages/BoardWritePageReducer.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 게시글 작성/수정을 `useReducer`로 관리하는 페이지입니다.
- 왜 필요한가: 폼 상태와 단계별 유효성/에러를 명확히 분리합니다.

## 어떻게 동작하나요?
- 작성(`BOARD_WRITE`)과 수정(`BOARD_EDIT`) 경로에서 공통 폼을 사용합니다.
- 제출 시 `src/api/board.js`를 호출하고 성공 시 네비게이션합니다.
- 상태는 `useReducer`로 관리:  
  - 입력: `title`, `content`, `image`, `serverImage`  
  - 진행: `uploading`, `submitting`  
  - 에러: `errors.title/content/image`
- 액션:
  - `INIT_EDIT_DATA`, `CHANGE_FIELD`, `BLUR_VALIDATE`
  - `IMAGE_UPLOAD_START/SUCCESS/FAIL`, `IMAGE_REMOVE`
  - `SUBMIT`, `SUBMIT_SUCCESS`, `SUBMIT_FAIL`

## 공개 API
- 페이지 컴포넌트(라우터 대상)

## 사용 예시
```jsx
// routes에서 BOARD_WRITE/BOARD_EDIT 경로에 매핑
```

## 변경 시 주의사항
- 폼 필드/검증 정책 변경은 `validation.js`와 함께 수정하세요.
- 업로드(`fileUpload`) 실패 시 에러 메시지가 노출되도록 유지하세요.

## 연관 파일
- `src/api/board.js`, `src/utils/validation.js`


