# CommentItem.jsx (`src/components/CommentItem.jsx`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 댓글 내용을 렌더링하는 컴포넌트입니다.
- 왜 필요한가: 게시글 상세에서 댓글 리스트를 구성합니다.

## 공개 API
- Props: `{ comment, onDelete }` (구현 참고)

## 사용 예시
```jsx
<CommentItem comment={c} onDelete={() => ...} />
```

## 변경 시 주의사항
- 작성자/권한 체크 로직과 연결되는 경우 삭제/수정 버튼 노출을 주의하세요.

## 연관 파일
- `src/pages/BoardViewPage.jsx`


