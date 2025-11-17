# BoardViewPage.jsx (`src/pages/BoardViewPage.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 게시글 상세(본문/댓글)를 보여주고 댓글 작성/삭제를 처리합니다.
- 왜 필요한가: 사용자가 개별 게시글을 읽고 상호작용할 수 있게 합니다.

## 어떻게 동작하나요?
- 경로 파라미터 `:id`로 게시글을 조회합니다.
- 상세 정보: `getPost(id)` → 성공 시 `data.data`를 상태에 저장
- 댓글 목록: `getComments(id)` → 성공 시 `data.data`를 상태에 저장
- 본문/프로필/첨부 이미지는 `getServerUrl()` 기반 절대경로로 렌더
- 삭제: 소유자인 경우에만 버튼 노출 → `deletePost(post_id)` 성공 시 홈으로 이동
- 댓글 작성: 빈 문자열 금지 → `writeComment(post_id, content)` 성공 시 `navigate(0)`로 새로고침

## 공개 API
- 페이지 컴포넌트(라우터 대상)

## 사용 예시
```jsx
// routes/index.jsx에서 ROUTE_PATH.BOARD_VIEW에 매핑
```

## 변경 시 주의사항
- 권한/소유자 검증 로직과 삭제/작성 액션을 동기화하세요.
- 날짜 포맷팅(`padTo2Digits`) 정책 변경 시 표시 형식이 달라집니다.

## 연관 파일
- `src/api/board.js`(getPost, getComments, deletePost, writeComment)
- `src/components/CommentItem.jsx`, `src/utils/api.js`, `src/utils/utils.js`

## 연관 문서
- [게시판 API](../api/board.md)


