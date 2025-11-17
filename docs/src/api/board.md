# api/board.js (`src/api/board.js`)

## 이 파일은 무엇을 하나요?
- 한 문장 요약: 게시판(글/댓글) 관련 서버 API를 호출합니다.
- 왜 필요한가: 도메인별 엔드포인트/요청/응답 형식을 모아둡니다.

## 공개 API
- `getPosts(offset, limit)`  
  - GET `/posts?offset={offset}&limit={limit}`  
  - Headers: `session`, `userId`
- `getPost(postId)`  
  - GET `/posts/{postId}`  
  - Headers: `session`, `userId`
- `deletePost(postId)`  
  - DELETE `/posts/{postId}`  
  - Headers: `session`, `userId`
- `writeComment(postId, comment)`  
  - POST `/posts/{postId}/comments`  
  - Headers: `Content-Type: application/json`, `session`, `userId`  
  - Body: `{ commentContent: string }`
- `getComments(postId)`  
  - GET `/posts/{postId}/comments`  
  - Headers: `session`, `userId`
- `deleteComment(postId, commentId)`  
  - DELETE `/posts/{postId}/comments/{commentId}`  
  - Headers: `session`, `userId`
- `updateComment(postId, commentId, payload)`  
  - PATCH `/posts/{postId}/comments/{commentId}`  
  - Headers: `Content-Type: application/json`, `session`, `userId`  
  - Body: `{ commentContent: string }`
- `createPost(boardData)`  
  - POST `/posts`  
  - Headers: `Content-Type: application/json`, `session`, `userId`  
  - Body: `{ postTitle, postContent, attachFilePath }`
- `updatePost(postId, boardData)`  
  - PATCH `/posts/{postId}`  
  - Headers: `Content-Type: application/json`, `session`, `userId`  
  - Body: `{ postTitle, postContent, attachFilePath }`
- `fileUpload(formData)`  
  - POST `/posts/upload/attach-file`  
  - Body: `FormData`(`postFile`)
- `getBoardItem(postId)`  
  - GET `/posts/{postId}`  
  - Headers: `session`, `userId`

## 사용 예시
```js
const res = await getPost(id);
const data = await res.json();
```

## 변경 시 주의사항
- 요청/응답 스키마 변경 시 관련 페이지/유틸을 함께 수정하세요.

## 연관 파일
- `src/utils/api.js`, `src/pages/*`


